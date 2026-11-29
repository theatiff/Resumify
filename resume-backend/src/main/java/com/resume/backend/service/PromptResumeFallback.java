package com.resume.backend.service;

import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Builds a resume straight from the user's prompt (no AI) so the website still
<<<<<<< HEAD
 * works when the AI service (Gemini) is unavailable. It only uses what the user actually wrote.
=======
 * works when Ollama is offline. It only uses what the user actually wrote.
>>>>>>> 09d7174a9b5362cfd7c86e1fb3e5cc13f7c4d76f
 */
final class PromptResumeFallback {

    private static final Pattern EMAIL = Pattern.compile("[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+");
    private static final Pattern PHONE = Pattern.compile("(\\+?\\d[\\d\\s().-]{8,}\\d)");
    private static final Pattern LINKEDIN = Pattern.compile("(https?://)?(www\\.)?linkedin\\.com/[^\\s,;]+", Pattern.CASE_INSENSITIVE);
    private static final Pattern GITHUB = Pattern.compile("(https?://)?(www\\.)?github\\.com/[^\\s,;]+", Pattern.CASE_INSENSITIVE);
    private static final Pattern NAME = Pattern.compile(
            "(?i)(?:my name is|i am|i'm|name\\s*[:\\-])\\s+([A-Z][\\p{L}.'-]+(?:\\s+[A-Z][\\p{L}.'-]+){0,3})");
    private static final Pattern SKILLS = Pattern.compile(
            "(?i)(?:skills?|technologies|tech stack|expertise)\\s*(?:are|include|:|-)?\\s*([^.\\n]+)");
    private static final Pattern DEGREE = Pattern.compile(
            "(?i)(b\\.?\\s?tech|m\\.?\\s?tech|b\\.?\\s?sc|m\\.?\\s?sc|bca|mca|b\\.?\\s?e\\b|mba|bachelor[^,.\\n]*|master[^,.\\n]*|diploma[^,.\\n]*)");
    private static final Pattern LANGS = Pattern.compile(
            "(?i)(?:languages?|speak|speaks)\\s*(?:known|are|:|-)?\\s*([^.\\n]+)");
    private static final Pattern INTERESTS = Pattern.compile(
            "(?i)(?:interests?|hobbies)\\s*(?:are|include|:|-)?\\s*([^.\\n]+)");
    private static final Pattern YEARS = Pattern.compile("(?i)(\\d+(?:\\.\\d+)?)\\s*\\+?\\s*years?");

    private PromptResumeFallback() {}

    static Map<String, Object> build(String text) {
        Map<String, Object> data = new LinkedHashMap<>();

        Map<String, Object> pi = new LinkedHashMap<>();
        pi.put("fullName", first(NAME, text, 1, ""));
        pi.put("email", first(EMAIL, text, 0, ""));
        pi.put("phoneNumber", first(PHONE, text, 0, "").trim());
        pi.put("location", "");
        pi.put("linkedIn", nullIfEmpty(first(LINKEDIN, text, 0, "")));
        pi.put("gitHub", nullIfEmpty(first(GITHUB, text, 0, "")));
        pi.put("portfolio", null);
        pi.put("headline", "");
        data.put("personalInformation", pi);

        data.put("summary", text.length() > 400 ? text.substring(0, 400).trim() + "..." : text);

        List<Map<String, Object>> skills = new ArrayList<>();
        for (String s : splitList(first(SKILLS, text, 1, ""))) {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("title", s);
            m.put("category", "");
            m.put("level", "");
            skills.add(m);
        }
        data.put("skills", skills);

        List<Map<String, Object>> experience = new ArrayList<>();
        Matcher y = YEARS.matcher(text);
        if (y.find()) {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("jobTitle", "");
            m.put("company", "");
            m.put("location", "");
            m.put("duration", y.group(1) + " years");
            m.put("responsibility", "");
            experience.add(m);
        }
        data.put("experience", experience);

        List<Map<String, Object>> education = new ArrayList<>();
        String degree = first(DEGREE, text, 1, "");
        if (!degree.isEmpty()) {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("degree", degree.trim());
            m.put("university", "");
            m.put("location", "");
            m.put("graduationYear", "");
            education.add(m);
        }
        data.put("education", education);

        data.put("certifications", new ArrayList<>());
        data.put("projects", new ArrayList<>());
        data.put("achievements", new ArrayList<>());
        data.put("languages", numbered(splitList(first(LANGS, text, 1, ""))));
        data.put("interests", numbered(splitList(first(INTERESTS, text, 1, ""))));
        return data;
    }

    private static String first(Pattern p, String text, int group, String def) {
        Matcher m = p.matcher(text);
        return m.find() ? m.group(group) : def;
    }

    private static String nullIfEmpty(String s) {
        return s == null || s.isEmpty() ? null : s;
    }

    private static List<String> splitList(String s) {
        List<String> out = new ArrayList<>();
        if (s == null) return out;
        for (String part : s.split(",|;|/|\\band\\b|&")) {
            String t = part.trim().replaceAll("^[-•\\s]+|[.\\s]+$", "");
            if (!t.isEmpty() && t.length() < 40) out.add(t);
        }
        return out;
    }

    private static List<Map<String, Object>> numbered(List<String> items) {
        List<Map<String, Object>> out = new ArrayList<>();
        int i = 1;
        for (String s : items) {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("id", i++);
            m.put("name", s);
            out.add(m);
        }
        return out;
    }
}
