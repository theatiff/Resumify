package com.resume.backend.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class ResumeServiceImpl implements ResumeService {

    private static final ObjectMapper MAPPER = new ObjectMapper();

    private final ChatClient chatClient;

    @Value("${spring.ai.mock:false}")
    private boolean aiMock;

    @Value("${resumify.ai.timeout-seconds:240}")
    private long timeoutSeconds = 240;

    public ResumeServiceImpl(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    @Override
    public Map<String, Object> generateResumeResponse(String userResumeDescription) throws IOException {
        String description = userResumeDescription == null ? "" : userResumeDescription.trim();

        if (description.isEmpty()) {
            return result(null, PromptResumeFallback.build(""), "fallback", "Prompt was empty.");
        }

        // Sample mode (spring.ai.mock=true) - still built from the user's own prompt
        if (aiMock) {
            return result(null, PromptResumeFallback.build(description), "fallback",
                    "Mock mode is ON (spring.ai.mock=true). Resume was built from your prompt without AI.");
        }

        String promptContent = putValuesToTemplate(
                loadPromptFromFile("resume_prompt.txt"),
                Map.of("userDescription", description));

        String response;
        try {
            Prompt prompt = new Prompt(promptContent);
            response = CompletableFuture
                    .supplyAsync(() -> chatClient.prompt(prompt).call().content())
                    .get(timeoutSeconds, TimeUnit.SECONDS);
        } catch (Exception e) {
            System.err.println("AI generation failed: " + e);
            return result(null, PromptResumeFallback.build(description), "fallback",
                    "AI model (Ollama) was not reachable or timed out. Resume was built directly from your prompt instead.");
        }

        Map<String, Object> parsed = parseMultipleResponses(response == null ? "" : response);
        if (parsed.get("data") == null) {
            // AI answered but not with valid JSON -> still give the user a usable resume
            parsed.put("data", PromptResumeFallback.build(description));
            parsed.put("source", "fallback");
            parsed.put("warning", "AI reply was not valid JSON. Resume was built directly from your prompt instead.");
        } else {
            parsed.put("source", "ai");
        }
        return parsed;
    }

    private Map<String, Object> result(String think, Map<String, Object> data, String source, String warning) {
        Map<String, Object> m = new HashMap<>();
        m.put("think", think);
        m.put("data", data);
        m.put("source", source);
        if (warning != null) m.put("warning", warning);
        return m;
    }

    // Works both from IDE and from inside a packaged .jar
    String loadPromptFromFile(String filename) throws IOException {
        try (InputStream in = new ClassPathResource(filename).getInputStream()) {
            return new String(in.readAllBytes(), StandardCharsets.UTF_8);
        }
    }

    String putValuesToTemplate(String template, Map<String, String> values) {
        for (Map.Entry<String, String> entry : values.entrySet()) {
            template = template.replace("{{" + entry.getKey() + "}}", entry.getValue());
        }
        return template;
    }

    /** Splits an AI reply into the optional &lt;think&gt; block and the JSON resume data. */
    public static Map<String, Object> parseMultipleResponses(String response) {
        Map<String, Object> out = new HashMap<>();
        out.put("think", null);
        out.put("data", null);
        if (response == null || response.isBlank()) return out;

        // <think> ... </think>  (previous code mis-read this when the tag was missing)
        int ts = response.indexOf("<think>");
        int te = response.indexOf("</think>");
        String rest = response;
        if (ts != -1 && te != -1 && ts < te) {
            out.put("think", response.substring(ts + 7, te).trim());
            rest = response.substring(te + 8);
        }

        String json = extractJson(rest);
        if (json != null) {
            try {
                Map<String, Object> data = MAPPER.readValue(json, Map.class);
                out.put("data", data);
            } catch (Exception e) {
                System.err.println("Invalid JSON format in the response: " + e.getMessage());
            }
        }
        return out;
    }

    private static String extractJson(String text) {
        int fence = text.indexOf("```json");
        if (fence != -1) {
            int start = fence + 7;
            int end = text.indexOf("```", start);
            if (end == -1) end = text.length();
            return text.substring(start, end).trim();
        }
        int fence2 = text.indexOf("```");
        if (fence2 != -1) {
            int start = fence2 + 3;
            int end = text.indexOf("```", start);
            if (end != -1) {
                String inner = text.substring(start, end).trim();
                if (inner.startsWith("{")) return inner;
            }
        }
        int a = text.indexOf('{');
        int b = text.lastIndexOf('}');
        if (a != -1 && b > a) return text.substring(a, b + 1);
        return null;
    }
}
