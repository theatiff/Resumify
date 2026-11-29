package com.resume.backend.service;

<<<<<<< HEAD
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
=======
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.prompt.Prompt;
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;
<<<<<<< HEAD
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.*;
=======
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f

@Service
public class ResumeServiceImpl implements ResumeService {

    private static final ObjectMapper MAPPER = new ObjectMapper();

<<<<<<< HEAD
    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .build();

    private final String apiKey;
    private final String model;
    private final String baseUrl;
    private final boolean aiMock;
    private final long timeoutSeconds;

    // The API key comes from the GEMINI_API_KEY environment variable (see application.properties).
    public ResumeServiceImpl(
            @Value("${gemini.api-key:}") String apiKey,
            @Value("${gemini.model:gemini-2.5-flash}") String model,
            @Value("${gemini.base-url:https://generativelanguage.googleapis.com/v1beta}") String baseUrl,
            @Value("${resumify.ai.mock:false}") boolean aiMock,
            @Value("${resumify.ai.timeout-seconds:60}") long timeoutSeconds) {
        this.apiKey = apiKey == null ? "" : apiKey.trim();
        this.model = model;
        this.baseUrl = baseUrl.endsWith("/") ? baseUrl.substring(0, baseUrl.length() - 1) : baseUrl;
        this.aiMock = aiMock;
        this.timeoutSeconds = timeoutSeconds;
=======
    private final ChatClient chatClient;

    @Value("${spring.ai.mock:false}")
    private boolean aiMock;

    @Value("${resumify.ai.timeout-seconds:240}")
    private long timeoutSeconds = 240;

    public ResumeServiceImpl(ChatClient.Builder builder) {
        this.chatClient = builder.build();
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
    }

    @Override
    public Map<String, Object> generateResumeResponse(String userResumeDescription) throws IOException {
        String description = userResumeDescription == null ? "" : userResumeDescription.trim();

        if (description.isEmpty()) {
            return result(null, PromptResumeFallback.build(""), "fallback", "Prompt was empty.");
        }

<<<<<<< HEAD
        // Sample mode (resumify.ai.mock=true) - still built from the user's own prompt
        if (aiMock) {
            return result(null, PromptResumeFallback.build(description), "fallback",
                    "Mock mode is ON (resumify.ai.mock=true). Resume was built from your prompt without AI.");
=======
        // Sample mode (spring.ai.mock=true) - still built from the user's own prompt
        if (aiMock) {
            return result(null, PromptResumeFallback.build(description), "fallback",
                    "Mock mode is ON (spring.ai.mock=true). Resume was built from your prompt without AI.");
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
        }

        String promptContent = putValuesToTemplate(
                loadPromptFromFile("resume_prompt.txt"),
                Map.of("userDescription", description));

<<<<<<< HEAD
        // No key configured -> the website still works through the fallback
        if (apiKey.isEmpty()) {
            System.err.println("GEMINI_API_KEY is not set - using the fallback resume builder.");
            return result(null, PromptResumeFallback.build(description), "fallback",
                    "The AI service is not configured on the server. Resume was built directly from your prompt instead.");
        }

        String response;
        try {
            response = callGemini(promptContent);
        } catch (Exception e) {
            if (e instanceof InterruptedException) {
                Thread.currentThread().interrupt();
            }
            // Log only the message - never anything that could contain the API key
            System.err.println("AI generation failed: " + e.getMessage());
            return result(null, PromptResumeFallback.build(description), "fallback",
                    "The AI service (Gemini) was not reachable or timed out. Resume was built directly from your prompt instead.");
=======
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
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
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

<<<<<<< HEAD
    /**
     * Calls Google Gemini (generateContent REST API) from the backend and returns the reply text.
     * The key is sent in the x-goog-api-key header, so it never appears in a URL or in logs.
     */
    String callGemini(String promptContent) throws IOException, InterruptedException {
        ObjectNode body = MAPPER.createObjectNode();
        ArrayNode contents = body.putArray("contents");
        ObjectNode content = contents.addObject();
        content.put("role", "user");
        content.putArray("parts").addObject().put("text", promptContent);

        ObjectNode config = body.putObject("generationConfig");
        config.put("temperature", 0.3);
        config.put("maxOutputTokens", 8192);
        config.put("responseMimeType", "application/json");
        // Resume writing does not need "thinking" - turning it off makes replies faster and cheaper
        config.putObject("thinkingConfig").put("thinkingBudget", 0);

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(baseUrl + "/models/" + model + ":generateContent"))
                .timeout(Duration.ofSeconds(timeoutSeconds))
                .header("Content-Type", "application/json")
                .header("x-goog-api-key", apiKey)
                .POST(HttpRequest.BodyPublishers.ofString(MAPPER.writeValueAsString(body), StandardCharsets.UTF_8))
                .build();

        HttpResponse<String> http = httpClient.send(request, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
        // Gemini sometimes answers 429/503 when busy - try once more after a short pause
        if (http.statusCode() == 503 || http.statusCode() == 429) {
            Thread.sleep(1500);
            http = httpClient.send(request, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
        }
        if (http.statusCode() != 200) {
            throw new IOException("Gemini returned HTTP " + http.statusCode());
        }
        return extractGeminiText(http.body());
    }

    /** Joins the text parts of the first candidate of a Gemini response. */
    static String extractGeminiText(String responseBody) throws IOException {
        JsonNode root = MAPPER.readTree(responseBody);
        JsonNode blocked = root.path("promptFeedback").path("blockReason");
        if (!blocked.isMissingNode() && !blocked.isNull()) {
            throw new IOException("Gemini blocked the prompt: " + blocked.asText());
        }
        JsonNode parts = root.path("candidates").path(0).path("content").path("parts");
        StringBuilder text = new StringBuilder();
        for (JsonNode part : parts) {
            if (part.hasNonNull("text") && !part.path("thought").asBoolean(false)) {
                text.append(part.get("text").asText());
            }
        }
        if (text.length() == 0) {
            throw new IOException("Gemini returned an empty reply");
        }
        return text.toString();
    }

=======
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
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
