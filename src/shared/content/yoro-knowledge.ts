import { achievements, titleRequirements } from "@/shared/domain/achievements";
import { glossary } from "./glossary";
import { progression, unitTitle } from "./progression";

/** Reviewed product facts, not user input. Update alongside changes to these features. */
export const yoroKnowledge = {
  ariadne: {
    purpose:
      "Ariadne teaches Python at the learner's pace. Built for Ryze Hacks 2026, with accessible education and AI in education in mind.",
    team: "Yona (YonaZakkart), Carlos (CarlosGranados-devs), Aristides and Evelin.",
    navigation: {
      home: "/home: continue the next lesson or choose a diagnostic or start from zero.",
      map: "/mapa: units, lesson states, recommended reviews and unit finals. Introduction and Concepts is Unit 0, before Unit 1. Its glossary appears before lesson 0.1.",
      glossary:
        "/glosario: searchable reference, always accessible from the map and lessons. No test and no progress requirement.",
      lessons:
        "/lecciones/[id]: numbered reading pages of variable length. Previously reached pages remain accessible and the reader resumes at the last page. The Yoro button opens contextual chat.",
      tests:
        "Lesson tests give feedback and ask how confident the learner feels. A score of 70% passes. Confidence affects the score: a correct sure answer earns 100%, somewhat 80%, guessing 60%; incorrect sure 0%, somewhat 20%, guessing 40%. Unit 0 has 2 or 3 questions per lesson and no final test. Units 1–4 have a 20-question final. Passing lessons plus the final unlocks the next unit; assigned reviews must also be completed.",
      diagnostic:
        "/diagnostico: choose a unit and 10, 15 or 20 questions. The initial diagnostic defines a learning route; Unit 0 is treated as already known and is never assessed. Later practice tests preserve the route; a new diagnostic is available after completing the route.",
      progress: "/progreso: next lesson, goal and outcomes.",
      profile:
        "/perfil: name, photo, cover, optional titles, manual lesson completion count, test statistics and weekly activity. Topics recognized by diagnosis do not count as manually completed lessons. The three basic titles are earned through their specific achievements: New to Python through the introduction or initial diagnostic; Python Enthusiast through three 100% tests; Learning Companion through two invitations. These basic titles display text without a profile theme. Ranked titles have visual themes and additional achievement requirements. /logros lists all achievements and dates; open it from the profile Achievements card.",
      settings:
        "Settings and the accessibility menu let learners select Spanish/English, dark/light/system theme, reading mode, plain language and read aloud. Settings also offer a personal Groq API key, AI quota information and data deletion.",
    },
    storage:
      "Profile, preferences, progress, reading position, achievements with dates, invitations and active test drafts are stored in this browser. The Yoro conversation is stored locally while the learner stays with the same lesson, including closing the panel or visiting Home. Entering another lesson clears that conversation; returning to an older lesson starts a new one. Reloading resumes an unfinished test. Confirming Leave discards that test; Continue keeps it. Data is not automatically synchronized across devices. An anonymous server session supports AI requests. Chat questions and code are sent to AI for replies/review; the application does not save their transcripts on the server. Shared AI calls are limited; lessons remain available if AI is unavailable. A personal Groq key can be supplied in Settings; never ask the learner to paste a key in chat.",
    limits:
      "Only Python lessons currently exist. Do not promise certificates, other-language courses, accounts, cloud progress sync or future release dates. Unknown product facts are unknown.",
  },
  achievements: achievements.map(({ id, name, description }) => ({
    id,
    name,
    description,
  })),
  titleRequirements,
  invitations:
    "After completing the Home checklist (name, photo, settings), a card invites friends with a personalized message. Native sharing or a chosen WhatsApp/Telegram/copy option counts one invitation; canceling does not count. The card disappears at five invitations. Counts represent share actions, not verified distinct people or registrations.",
  yoroCapabilities: {
    can: "Explain Python from previous, current or future lessons; clarify code and predicted output; offer one short coherent example; discuss other programming languages; answer questions about Ariadne using these facts; provide feedback on supported lesson code/output exercises.",
    cannot:
      "Chat cannot run code, browse websites, edit the learner's files, access private information, change progress, submit answers for the learner or create courses. Supported Unit 1 code correction exercises have a separate browser Python sandbox with a Run button; that execution is not chat execution. AI can make mistakes; use the lesson and examples to verify.",
    role: "Yoro accompanies the learner and answers doubts; Ariadne guides the route and diagnostic. Yoro stays beside the numbered pages.",
  },
  yoroOrigin: {
    creator:
      "Yoro was created by Yonathan Sánchez (YonaZakkart). This names Yoro's creator; it does not imply that the whole Ariadne team was created by one person.",
    background:
      "Yoro is a small robot from a browser game project where it learns to create video games. The original project includes minigames and is built with HTML, CSS and vanilla JavaScript. In Ariadne, the character accompanies people learning Python.",
    website: "https://yonazakkart.github.io/yoro/",
    repository: "https://github.com/YonaZakkart/yoro",
    unknown:
      "No verified explanation of the name, birth date, fictional biography or reason for its appearance is recorded. Do not invent one; explain its learning companion role instead.",
  },
  curriculum: progression.map((lesson) => ({
    id: lesson.id,
    unit: unitTitle("es", lesson.unit),
    title: lesson.title,
    prerequisites: lesson.prerequisites,
  })),
  glossary,
};
