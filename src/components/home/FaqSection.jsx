"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const CATEGORIES = ["General", "Study Materials", "Tutors & Mentors", "Billing & Access"];

const FAQ_DATA = {
  General: [
    {
      q: "What is StudyBzr?",
      a: "StudyBzr is an all-in-one academic marketplace and learning hub where students discover verified study notes, past papers, flashcards, and 1-on-1 peer tutoring.",
    },
    {
      q: "How does StudyBzr help students prepare for exams?",
      a: "Students can filter course-specific notes, practice with past exam papers, join live study rooms, and track their revision progress in one unified dashboard.",
    },
    {
      q: "Can I access StudyBzr on mobile, tablet, and desktop?",
      a: "Yes. Every page and study tool is built with responsive layouts so you can review notes, book tutors, and collaborate smoothly on any device.",
    },
    {
      q: "How are study materials verified for quality?",
      a: "Every uploaded resource goes through peer ratings, course-code tagging, and moderation checks so you get accurate, high-yield study content.",
    },
  ],
  "Study Materials": [
    {
      q: "What types of resources can I find on StudyBzr?",
      a: "You can access lecture summaries, solved past papers, formula sheets, lab guides, and interactive flashcard decks organized by university and subject.",
    },
    {
      q: "Can creators and top students upload their own notes?",
      a: "Yes. Verified students and educators can publish their study guides, set access tiers, and earn from downloads and subscriptions.",
    },
  ],
  "Tutors & Mentors": [
    {
      q: "How do I book a 1-on-1 tutoring session?",
      a: "Browse tutors by subject, availability, and student reviews, then book an instant or scheduled session directly from their profile.",
    },
    {
      q: "Are group study sessions supported?",
      a: "Yes. Students can join or host live peer study rooms with shared whiteboards, resource pinning, and topic Q&A.",
    },
  ],
  "Billing & Access": [
    {
      q: "What is included in the free vs. Pro student plans?",
      a: "The free plan gives you access to community previews and basic search, while Pro unlocks unlimited downloads, past paper solutions, and priority tutor matching.",
    },
    {
      q: "Can universities or study clubs get team access?",
      a: "Yes. We offer campus and organization plans with shared resource libraries, seat management, and usage analytics.",
    },
  ],
};

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState("General");
  const [openIndex, setOpenIndex] = useState(0);

  const items = FAQ_DATA[activeCategory] || [];

  return (
    <section id="faq" className="bg-[#f8f9fa] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-gray-200/70 p-6 sm:p-10 lg:p-12 shadow-xs">
          {/* Header */}
          <div className="text-center space-y-3 mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-500">
              ● Got Questions?
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setOpenIndex(0);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-gray-900 text-white shadow-xs"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Accordion List */}
          <div className="divide-y divide-gray-100">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-bold text-sm sm:text-base text-gray-900">{item.q}</span>
                    <span className="w-7 h-7 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center shrink-0">
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-gray-500 leading-relaxed pr-8">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
