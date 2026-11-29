package com.resume.backend.controller;

import com.resume.backend.ContactRequest;
import com.resume.backend.service.ContactService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
<<<<<<< HEAD
=======
@CrossOrigin("*")
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
@RequestMapping("/api/v1/contact")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> send(@RequestBody ContactRequest req) {
        if (req == null || isBlank(req.name()) || isBlank(req.email()) || isBlank(req.message())
                || !req.email().contains("@")) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", "Please fill in your name, a valid email and a message."));
        }
        if (req.message().length() > 5000) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", "Message is too long."));
        }
        contactService.handle(req);
        return ResponseEntity.ok(Map.of("status", "sent"));
    }

    private boolean isBlank(String s) {
        return s == null || s.isBlank();
    }
}
