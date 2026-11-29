package com.resume.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Clock;
import java.time.Duration;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Daily limits for AI resume generation (kept in memory, no database).
 *
 * - each visitor: resumify.limit.per-visitor-daily  (default 3) per day
 * - whole app:    resumify.limit.global-daily       (default 20) per day
 *
 * Counters reset automatically at midnight (zone: resumify.limit.zone) and also
 * whenever the server restarts (for example when Render restarts the service).
 *
 * How it is used: reserve() before calling the AI, then
 *   - confirm() is not needed: a reservation IS the count,
 *   - release() if the AI did not produce a real resume (error / fallback).
 * So only successful generations stay counted, and two requests arriving at the
 * same time can never both slip through the last free slot.
 */
@Service
public class UsageLimitService {

    public enum LimitType { VISITOR, GLOBAL }

    /** Thrown by reserve() when a limit is reached. */
    public static class LimitExceededException extends RuntimeException {
        private final LimitType type;
        private final long retryAfterSeconds;

        public LimitExceededException(LimitType type, String message, long retryAfterSeconds) {
            super(message);
            this.type = type;
            this.retryAfterSeconds = retryAfterSeconds;
        }

        public LimitType getType() {
            return type;
        }

        public long getRetryAfterSeconds() {
            return retryAfterSeconds;
        }
    }

    private final int perVisitorLimit;
    private final int globalLimit;
    private final ZoneId zone;
    private final Clock clock;

    private LocalDate currentDay;
    private int globalCount;
    private final Map<String, Integer> visitorCounts = new HashMap<>();

    @Autowired
    public UsageLimitService(
            @Value("${resumify.limit.per-visitor-daily:3}") int perVisitorLimit,
            @Value("${resumify.limit.global-daily:20}") int globalLimit,
            @Value("${resumify.limit.zone:UTC}") String zoneId) {
        this(perVisitorLimit, globalLimit, ZoneId.of(zoneId), Clock.systemUTC());
    }

    // Used by tests (fake clock)
    UsageLimitService(int perVisitorLimit, int globalLimit, ZoneId zone, Clock clock) {
        this.perVisitorLimit = perVisitorLimit;
        this.globalLimit = globalLimit;
        this.zone = zone;
        this.clock = clock;
        this.currentDay = LocalDate.now(clock.withZone(zone));
    }

    public int getPerVisitorLimit() {
        return perVisitorLimit;
    }

    public int getGlobalLimit() {
        return globalLimit;
    }

    /**
     * Takes one generation slot for this visitor, or throws LimitExceededException.
     * Call release() with the same visitor ID if the generation does not succeed.
     */
    public synchronized void reserve(String visitorId) {
        resetIfNewDay();

        if (globalCount >= globalLimit) {
            throw new LimitExceededException(LimitType.GLOBAL,
                    "Resumify has reached its free limit of " + globalLimit
                            + " AI resumes for today. Please come back tomorrow. "
                            + "You can still edit and download your existing resume.",
                    secondsUntilReset());
        }
        int used = visitorCounts.getOrDefault(visitorId, 0);
        if (used >= perVisitorLimit) {
            throw new LimitExceededException(LimitType.VISITOR,
                    "You have used all " + perVisitorLimit + " free AI resumes for today. "
                            + "Your limit resets tomorrow. You can still edit and download your existing resume.",
                    secondsUntilReset());
        }

        visitorCounts.put(visitorId, used + 1);
        globalCount++;
    }

    /** Gives a slot back (the generation failed or was only a fallback, so it must not count). */
    public synchronized void release(String visitorId) {
        resetIfNewDay();
        Integer used = visitorCounts.get(visitorId);
        if (used == null) {
            return;
        }
        if (used <= 1) {
            visitorCounts.remove(visitorId);
        } else {
            visitorCounts.put(visitorId, used - 1);
        }
        if (globalCount > 0) {
            globalCount--;
        }
    }

    public synchronized int remainingForVisitor(String visitorId) {
        resetIfNewDay();
        int visitorLeft = perVisitorLimit - visitorCounts.getOrDefault(visitorId, 0);
        int globalLeft = globalLimit - globalCount;
        return Math.max(0, Math.min(visitorLeft, globalLeft));
    }

    public synchronized int globalUsedToday() {
        resetIfNewDay();
        return globalCount;
    }

    // ---- helpers ----

    private void resetIfNewDay() {
        LocalDate today = LocalDate.now(clock.withZone(zone));
        if (!today.equals(currentDay)) {
            currentDay = today;
            globalCount = 0;
            visitorCounts.clear();
        }
    }

    private long secondsUntilReset() {
        ZonedDateTime now = ZonedDateTime.now(clock.withZone(zone));
        ZonedDateTime nextMidnight = now.toLocalDate().plusDays(1).atStartOfDay(zone);
        return Math.max(1, Duration.between(now, nextMidnight).getSeconds());
    }
}
