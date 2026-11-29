package com.resume.backend.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
<<<<<<< HEAD
=======
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.prompt.Prompt;
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f

import java.io.IOException;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
<<<<<<< HEAD

class ResumeServiceImplTest {

    private static final String BASE_URL = "https://generativelanguage.googleapis.com/v1beta";

    /** Same service, but "Gemini" is replaced by a fixed reply so no network or API key is needed. */
    private static ResumeServiceImpl serviceReplying(String reply) {
        return new ResumeServiceImpl("test-key", "gemini-2.5-flash", BASE_URL, false, 5) {
            @Override
            String callGemini(String promptContent) throws IOException {
                if (reply == null) throw new IOException("Gemini returned HTTP 503");
                return reply;
            }
        };
    }
=======
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ResumeServiceImplTest {


    @Mock
    private ChatClient.Builder chatClientBuilder;

    @Mock
    private ChatClient chatClient;
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f

    private ResumeServiceImpl resumeService;

    @BeforeEach
    void setUp() {
<<<<<<< HEAD
        resumeService = serviceReplying("");
=======
        when(chatClientBuilder.build()).thenReturn(chatClient);
        resumeService = new ResumeServiceImpl(chatClientBuilder);
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
    }

    @Test
    void testGenerateResumeResponseSuccess() throws IOException {
<<<<<<< HEAD
        String reply = "```json\n{\"personalInformation\": {\"fullName\": \"John Doe\"}, \"skills\": []}\n```";
        resumeService = serviceReplying(reply);

        Map<String, Object> result = resumeService.generateResumeResponse("I am John Doe, a Java developer");

        assertEquals("ai", result.get("source"));
        assertNotNull(result.get("data"));
        assertTrue(result.containsKey("think"));
    }

    @Test
    void testGeminiPlainJsonReplyIsAccepted() throws IOException {
        // Gemini is asked for JSON, so the reply usually has no ```json fence
        resumeService = serviceReplying("{\"summary\": \"Hello\", \"skills\": []}");

        Map<String, Object> result = resumeService.generateResumeResponse("I am Jane");

        assertEquals("ai", result.get("source"));
        assertNotNull(result.get("data"));
    }

    @Test
    void testFallbackWhenGeminiFails() throws IOException {
        resumeService = serviceReplying(null);

        Map<String, Object> result = resumeService.generateResumeResponse(
                "My name is John Doe, email john@example.com. Skills: Java, Spring");

        assertEquals("fallback", result.get("source"));
        assertNotNull(result.get("data"));
        assertNotNull(result.get("warning"));
    }

    @Test
    void testFallbackWhenReplyIsNotJson() throws IOException {
        resumeService = serviceReplying("Sorry, I cannot help with that.");

        Map<String, Object> result = resumeService.generateResumeResponse("My name is John Doe");

        assertEquals("fallback", result.get("source"));
        assertNotNull(result.get("data"));
    }

    @Test
    void testFallbackWhenApiKeyMissing() throws IOException {
        ResumeServiceImpl noKey = new ResumeServiceImpl("", "gemini-2.5-flash", BASE_URL, false, 5);

        Map<String, Object> result = noKey.generateResumeResponse("My name is John Doe");

        assertEquals("fallback", result.get("source"));
        assertNotNull(result.get("data"));
    }

    @Test
    void testExtractGeminiText() throws IOException {
        String body = "{\"candidates\":[{\"content\":{\"parts\":[{\"text\":\"{\\\"a\\\":1}\"}]}}]}";

        assertEquals("{\"a\":1}", ResumeServiceImpl.extractGeminiText(body));
    }

    @Test
    void testExtractGeminiTextBlockedPrompt() {
        String body = "{\"promptFeedback\":{\"blockReason\":\"SAFETY\"}}";

        assertThrows(IOException.class, () -> ResumeServiceImpl.extractGeminiText(body));
=======
        String userInput = "I am a Java developer with 5 years of experience";
        String mockResponse = "<think>Processing resume data</think>\n```json\n{\"name\": \"John Doe\", \"experience\": \"5 years\"}\n```";

        ChatClient.CallResponseSpec responseSpec = mock(ChatClient.CallResponseSpec.class);
        ChatClient.ChatClientRequestSpec requestSpec = mock(ChatClient.ChatClientRequestSpec.class);

        // Stub only what ResumeServiceImpl.generateResumeResponse() actually calls.
        // It executes: chatClient.prompt(prompt).call().content()
        when(chatClient.prompt(any(Prompt.class))).thenReturn(requestSpec);
        when(requestSpec.call()).thenReturn(responseSpec);
        when(responseSpec.content()).thenReturn(mockResponse);







        Map<String, Object> result = resumeService.generateResumeResponse(userInput);

        assertNotNull(result);
        assertTrue(result.containsKey("think"));
        assertTrue(result.containsKey("data"));
        assertNotNull(result.get("think"));
        assertEquals("Processing resume data", result.get("think"));
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
    }

    @Test
    void testParseMultipleResponsesWithValidData() {
        String response = "<think>Analysis complete</think>\n```json\n{\"skills\": [\"Java\", \"Spring\"], \"experience\": \"5 years\"}\n```";

        Map<String, Object> result = ResumeServiceImpl.parseMultipleResponses(response);

        assertNotNull(result);
        assertEquals("Analysis complete", result.get("think"));
        assertNotNull(result.get("data"));
        
        @SuppressWarnings("unchecked")
        Map<String, Object> data = (Map<String, Object>) result.get("data");
        assertTrue(data.containsKey("skills"));
        assertTrue(data.containsKey("experience"));
    }

    @Test
    void testParseMultipleResponsesWithMissingThinkTags() {
        String response = "```json\n{\"name\": \"Test\"}\n```";

        Map<String, Object> result = ResumeServiceImpl.parseMultipleResponses(response);

        assertNotNull(result);
        assertNull(result.get("think"));
        assertNotNull(result.get("data"));
    }

    @Test
    void testParseMultipleResponsesWithMissingJsonTags() {
        String response = "<think>Processing</think>";

        Map<String, Object> result = ResumeServiceImpl.parseMultipleResponses(response);

        assertNotNull(result);
        assertEquals("Processing", result.get("think"));
        assertNull(result.get("data"));
    }

    @Test
    void testParseMultipleResponsesWithInvalidJson() {
        String response = "<think>Processing</think>\n```json\n{invalid json}\n```";

        Map<String, Object> result = ResumeServiceImpl.parseMultipleResponses(response);

        assertNotNull(result);
        assertEquals("Processing", result.get("think"));
        assertNull(result.get("data"));
    }

    @Test
    void testPutValuesToTemplate() {
<<<<<<< HEAD
        resumeService = serviceReplying("");
=======
        resumeService = new ResumeServiceImpl(chatClientBuilder);
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
        String template = "Hello {{name}}, your experience is {{experience}} years";
        Map<String, String> values = Map.of(
                "name", "John Doe",
                "experience", "5"
        );

        String result = resumeService.putValuesToTemplate(template, values);

        assertEquals("Hello John Doe, your experience is 5 years", result);
    }

    @Test
    void testPutValuesToTemplateWithMultipleOccurrences() {
<<<<<<< HEAD
        resumeService = serviceReplying("");
=======
        resumeService = new ResumeServiceImpl(chatClientBuilder);
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
        String template = "{{skill}} is a {{skill}} technology";
        Map<String, String> values = Map.of("skill", "Java");

        String result = resumeService.putValuesToTemplate(template, values);

        assertEquals("Java is a Java technology", result);
    }

    @Test
    void testPutValuesToTemplateWithNoValues() {
<<<<<<< HEAD
        resumeService = serviceReplying("");
=======
        resumeService = new ResumeServiceImpl(chatClientBuilder);
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
        String template = "Hello {{name}}";
        Map<String, String> values = Map.of();

        String result = resumeService.putValuesToTemplate(template, values);

        assertEquals("Hello {{name}}", result);
    }

    @Test
    void testParseMultipleResponsesWithEmptyResponse() {
        String response = "";

        Map<String, Object> result = ResumeServiceImpl.parseMultipleResponses(response);

        assertNotNull(result);
        assertNull(result.get("think"));
        assertNull(result.get("data"));
    }

    @Test
    void testParseMultipleResponsesWithComplexJson() {
        String response = "<think>Deep analysis</think>\n```json\n{\"profile\": {\"name\": \"John\", \"skills\": [\"Java\", \"Spring\"]}, \"years\": 5}\n```";

        Map<String, Object> result = ResumeServiceImpl.parseMultipleResponses(response);

        assertNotNull(result);
        assertEquals("Deep analysis", result.get("think"));
        
        @SuppressWarnings("unchecked")
        Map<String, Object> data = (Map<String, Object>) result.get("data");
        assertNotNull(data.get("profile"));
        assertEquals(5, data.get("years"));
    }

}

