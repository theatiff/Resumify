package com.resume.backend.service;

import com.resume.backend.ContactRequest;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.time.LocalDateTime;

/**
 * Every message is saved to contact-messages.txt (next to where the backend runs).
 * If spring.mail.* is configured, it is also emailed to resumify.contact.to.
 */
@Service
public class ContactService {

    private final ObjectProvider<JavaMailSender> mailSender;

    @Value("${resumify.contact.to:}")
    private String to;

    @Value("${resumify.contact.file:contact-messages.txt}")
    private String file;

    public ContactService(ObjectProvider<JavaMailSender> mailSender) {
        this.mailSender = mailSender;
    }

    public void handle(ContactRequest req) {
        String entry = "[" + LocalDateTime.now() + "]\nName: " + req.name() + "\nEmail: " + req.email()
                + "\nMessage: " + req.message() + "\n----------------------------------------\n";
        try {
            Files.writeString(Path.of(file), entry, StandardCharsets.UTF_8,
                    StandardOpenOption.CREATE, StandardOpenOption.APPEND);
        } catch (IOException e) {
            System.err.println("Could not save contact message: " + e.getMessage());
        }

        JavaMailSender sender = mailSender.getIfAvailable();
        if (sender != null && to != null && !to.isBlank()) {
            try {
                SimpleMailMessage mail = new SimpleMailMessage();
                mail.setTo(to);
                mail.setReplyTo(req.email());
                mail.setSubject("Resumify enquiry from " + req.name());
                mail.setText(req.message() + "\n\nFrom: " + req.name() + " <" + req.email() + ">");
                sender.send(mail);
            } catch (Exception e) {
                System.err.println("Could not send contact email: " + e.getMessage());
            }
        }
    }
}
