export const BLOG_POSTS = [
  {
    slug: "how-verified-study-packs-cut-exam-prep-time",
    title: "How Verified Study Packs & Past Papers Cut Exam Prep Time by 40%",
    category: "Study Tips",
    date: "December 8, 2026",
    readTime: "4 min read",
    author: "StudyBzr Editorial Team",
    excerpt:
      "Combining concise lecture summaries with solved past papers helps students focus on high-yield topics instead of sifting through scattered PDFs.",
    content: [
      "During finals week, spending hours hunting for reliable notes across group chats and drives can drain valuable revision time.",
      "With StudyBzr, every study pack is tagged by university, course code, and semester—pairing verified lecture summaries with solved past papers and formula sheets.",
      "Students can track their revision progress module by module and jump straight into practice questions that mirror real exam formats.",
    ],
  },
  {
    slug: "peer-tutoring-and-live-study-rooms-guide",
    title: "Peer Tutoring & Live Study Rooms: Learning Better Together",
    category: "Collaboration",
    date: "December 3, 2026",
    readTime: "5 min read",
    author: "StudyBzr Product Team",
    excerpt:
      "Book 1-on-1 sessions with top-performing peers or join live topic-focused study rooms to solve tough problem sets faster.",
    content: [
      "Studying alone works for memorization, but complex problem sets in engineering, sciences, and finance often click much faster with peer discussion.",
      "StudyBzr connects learners with verified peer tutors for scheduled or instant 1-on-1 sessions, alongside shared study rooms with pinned resources.",
      "Transparent student ratings and course-specific profiles make it easy to find the right mentor before your next deadline.",
    ],
  },
  {
    slug: "active-recall-and-flashcards-for-long-term-retention",
    title: "Active Recall & Flashcards: Retaining More in Less Time",
    category: "Exam Prep",
    date: "November 25, 2026",
    readTime: "3 min read",
    author: "StudyBzr Editorial Team",
    excerpt:
      "Use spaced repetition and structured flashcard decks to turn passive reading into active exam readiness.",
    content: [
      "Re-reading highlighted textbooks feels productive, but active recall is proven to build stronger memory pathways for exams.",
      "In StudyBzr, students can pair course notes with ready-made flashcard decks to test themselves on definitions, formulas, and case studies.",
      "Combining short daily review sessions with past-paper practice keeps stress low and confidence high on exam day.",
    ],
  },
];

export function getBlogBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug) || null;
}
