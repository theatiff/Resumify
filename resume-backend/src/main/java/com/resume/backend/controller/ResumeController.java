package com.resume.backend.controller;

import com.resume.backend.ResumeRequest;
import com.resume.backend.service.ResumeService;
<<<<<<< HEAD
import com.resume.backend.service.UsageLimitService;
import com.resume.backend.service.UsageLimitService.LimitExceededException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
=======
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
<<<<<<< HEAD
import java.util.HashMap;
import java.util.Map;
import java.util.regex.Pattern;

@RestController
@RequestMapping("/api/v1/resume")
public class ResumeController {

    // The frontend creates this ID and keeps it in localStorage (letters, digits and dashes only)
    private static final Pattern VISITOR_ID = Pattern.compile("^[A-Za-z0-9_-]{8,64}$");

    private final ResumeService resumeService;
    private final UsageLimitService usageLimitService;
    private final int maxInputChars;

    public ResumeController(ResumeService resumeService,
                            UsageLimitService usageLimitService,
                            @Value("${resumify.ai.max-input-chars:8000}") int maxInputChars) {
        this.resumeService = resumeService;
        this.usageLimitService = usageLimitService;
        this.maxInputChars = maxInputChars;
    }

    @PostMapping("/generate")
    public ResponseEntity<Map<String, Object>> getResumeData(
            @RequestBody ResumeRequest resumeRequest,
            @RequestHeader(value = "X-Visitor-Id", required = false) String visitorId)
            throws IOException {

=======
import java.util.Map;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/v1/resume")
public class ResumeController {

    private final ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @PostMapping("/generate")
    public ResponseEntity<Map<String, Object>> getResumeData(@RequestBody ResumeRequest resumeRequest)
            throws IOException {
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
        if (resumeRequest == null || resumeRequest.userDescription() == null
                || resumeRequest.userDescription().isBlank()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", "Please write a description about yourself."));
        }
<<<<<<< HEAD
        if (resumeRequest.userDescription().length() > maxInputChars) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", "Your description is too long. Please keep it under "
                            + maxInputChars + " characters."));
        }
        if (visitorId == null || !VISITOR_ID.matcher(visitorId).matches()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", "Missing visitor ID. Please refresh the page and try again."));
        }

        // 1) take a slot (HTTP 429 if the visitor or the whole app is out of free resumes today)
        try {
            usageLimitService.reserve(visitorId);
        } catch (LimitExceededException e) {
            Map<String, Object> body = new HashMap<>();
            body.put("error", e.getMessage());
            body.put("code", e.getType() == UsageLimitService.LimitType.GLOBAL
                    ? "GLOBAL_LIMIT_REACHED" : "VISITOR_LIMIT_REACHED");
            body.put("retryAfterSeconds", e.getRetryAfterSeconds());
            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                    .header(HttpHeaders.RETRY_AFTER, String.valueOf(e.getRetryAfterSeconds()))
                    .body(body);
        }

        // 2) generate. Only a real AI resume stays counted; errors and fallbacks give the slot back.
        boolean success = false;
        try {
            Map<String, Object> result = new HashMap<>(
                    resumeService.generateResumeResponse(resumeRequest.userDescription()));
            success = "ai".equals(result.get("source"));
            if (success) {
                result.put("remainingToday", usageLimitService.remainingForVisitor(visitorId));
            }
            return ResponseEntity.ok(result);
        } finally {
            if (!success) {
                usageLimitService.release(visitorId);
            }
        }
=======
        return ResponseEntity.ok(resumeService.generateResumeResponse(resumeRequest.userDescription()));
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
    }
}
