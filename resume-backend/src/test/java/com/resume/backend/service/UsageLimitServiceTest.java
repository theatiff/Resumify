package com.resume.backend.service;

import com.resume.backend.service.UsageLimitService.LimitExceededException;
import com.resume.backend.service.UsageLimitService.LimitType;
import org.junit.jupiter.api.Test;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZoneOffset;

import static org.junit.jupiter.api.Assertions.*;

class UsageLimitServiceTest {

    /** A clock the test can move forward. */
    private static class MutableClock extends Clock {
        private Instant now = Instant.parse("2026-11-29T10:00:00Z");
        private final ZoneId zone;

        MutableClock(ZoneId zone) {
            this.zone = zone;
        }

        void advanceHours(long h) {
            now = now.plusSeconds(h * 3600);
        }

        @Override
        public ZoneId getZone() {
            return zone;
        }

        @Override
        public Clock withZone(ZoneId z) {
            MutableClock c = new MutableClock(z);
            c.now = now;
            return c;
        }

        @Override
        public Instant instant() {
            return now;
        }
    }

    private UsageLimitService service(MutableClock clock) {
        return new UsageLimitService(3, 20, ZoneOffset.UTC, clock);
    }

    @Test
    void visitorCanGenerateThreeTimesThenIsBlocked() {
        UsageLimitService s = service(new MutableClock(ZoneOffset.UTC));

        s.reserve("visitor-aaaa");
        s.reserve("visitor-aaaa");
        s.reserve("visitor-aaaa");

        LimitExceededException e = assertThrows(LimitExceededException.class, () -> s.reserve("visitor-aaaa"));
        assertEquals(LimitType.VISITOR, e.getType());
        assertTrue(e.getRetryAfterSeconds() > 0);
    }

    @Test
    void otherVisitorsAreNotAffected() {
        UsageLimitService s = service(new MutableClock(ZoneOffset.UTC));
        for (int i = 0; i < 3; i++) s.reserve("visitor-aaaa");

        assertDoesNotThrow(() -> s.reserve("visitor-bbbb"));
    }

    @Test
    void wholeAppIsLimitedToTwentyPerDay() {
        UsageLimitService s = service(new MutableClock(ZoneOffset.UTC));
        for (int i = 0; i < 20; i++) s.reserve("visitor-" + i + "-xxxx");

        LimitExceededException e = assertThrows(LimitExceededException.class, () -> s.reserve("brand-new-visitor"));
        assertEquals(LimitType.GLOBAL, e.getType());
    }

    @Test
    void releasedSlotsDoNotCount() {
        UsageLimitService s = service(new MutableClock(ZoneOffset.UTC));

        for (int i = 0; i < 10; i++) {
            s.reserve("visitor-aaaa");
            s.release("visitor-aaaa"); // generation failed / fallback
        }

        assertEquals(3, s.remainingForVisitor("visitor-aaaa"));
        assertEquals(0, s.globalUsedToday());
    }

    @Test
    void countersResetAtMidnight() {
        MutableClock clock = new MutableClock(ZoneOffset.UTC);
        UsageLimitService s = service(clock);
        for (int i = 0; i < 3; i++) s.reserve("visitor-aaaa");
        assertThrows(LimitExceededException.class, () -> s.reserve("visitor-aaaa"));

        clock.advanceHours(24);

        assertDoesNotThrow(() -> s.reserve("visitor-aaaa"));
        assertEquals(1, s.globalUsedToday());
    }

    @Test
    void remainingIsTheSmallerOfVisitorAndGlobal() {
        UsageLimitService s = service(new MutableClock(ZoneOffset.UTC));
        s.reserve("visitor-aaaa");

        assertEquals(2, s.remainingForVisitor("visitor-aaaa"));
        assertEquals(3, s.remainingForVisitor("visitor-bbbb"));
    }
}
