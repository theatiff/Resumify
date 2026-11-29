package com.resume.backend;

import com.resume.backend.service.ResumeService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.io.IOException;
<<<<<<< HEAD
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertNotNull;

// Runs without a Gemini key: the service then answers with the built-in fallback, so no network is used.
@SpringBootTest(properties = {"gemini.api-key=", "resumify.ai.mock=true"})
=======

@SpringBootTest
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
class ResumeAiBackendApplicationTests {

	@Autowired
	private ResumeService resumeService;

	@Test
	void contextLoads() throws IOException {
<<<<<<< HEAD
		Map<String, Object> result =
				resumeService.generateResumeResponse("I am durgesh tiwari with 2 year of java exp .");
		assertNotNull(result.get("data"));
=======

		resumeService.generateResumeResponse("I am durgesh tiwari with 2 year of java exp .");
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
	}

}
