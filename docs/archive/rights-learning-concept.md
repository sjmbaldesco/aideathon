# Philippine Rights Learning App — Agreed Direction

> Historical November 8 concept. The current [PRD v1.1](../../PRD.md) governs delivery: Filipino students are primary learners in the Education Track, with one complete topic P0. The intervening senior/family-first scope was superseded by [ADR 0004](../adr/0004-student-civic-literacy.md). Original concept text below is preserved as history.

Updated: 2026-11-08. Status: selected AIdeathon topic, locked by the team; implementation and validation pending. Product name undecided; Hakbang is a working suggestion.

## Purpose and audience

Help everyday Filipinos understand their rights and public benefits through short learning paths and an AI assistant for everyday situations. The audience includes workers, senior citizens, students, parents, and consumers. Initial content coverage is limited and published explicitly; the long-term audience remains broad.

The Constitution is a foundation. The source library also needs the relevant laws, amendments, implementing rules, and official procedural guidance for each supported topic. Uploading the Constitution alone does not establish comprehensive coverage.

## Two connected experiences

- **Learn my rights:** short lesson → basic understanding check → situational exercise → explanation → retry or continue.
- **Ask about my situation:** describe a question in Filipino, English, or Taglish → clarify material missing facts → receive a short explanation with supporting sources and possible next steps → optionally open a related lesson.

Users can ask a practical question directly without completing a lesson. They can explore multiple learning paths without being assigned to a single demographic category.

## Agreed decisions

| Area | Decision |
| --- | --- |
| Initial coverage | Start with introductory worker, student, and senior citizen paths. Use a small number of everyday topics in each; three lessons per path is an initial planning target, subject to content review and time. |
| Legal review | Prepare lessons, quiz keys, explanations, and referral guidance from authoritative sources, then seek review by a qualified Philippine lawyer. Reviewer access is still pending. |
| Source traceability | Record the authority, section, URL, version/effective date where known, and last review date. Check that a source supports the specific explanation; a real citation alone is insufficient. |
| Assistant boundaries | Use the verified source library. Ask relevant follow-up questions, distinguish reported facts from assumptions, and explain when coverage or evidence is insufficient. Provide appropriate human referral options where needed. |
| Quiz formats | Use prepared multiple-choice questions, situational questions with predefined choices, and fill-in-the-blank questions with reviewed accepted answers. No open-ended quizzes or free-text quiz grading in this version. |
| AI in learning | Explain reviewed content more simply, answer lesson questions, and clarify feedback using the reviewed answer guide. The prepared answer key determines correctness; AI does not change the key. Entire courses and assessment keys are not generated automatically for publication. |
| Motivation | Give each lesson a recognizable everyday purpose, useful takeaway, and short practice exercise. Track progress and offer review of concepts the learner struggled with. Return usage remains an assumption to validate. |
| Accessibility | Use short sentences, readable text, clear buttons, and Filipino, English, or Taglish explanations. Review translated legal meaning. Additional languages and voice input can follow after the initial experience works. |
| Privacy | Allow general learning and questions without names, IDs, or document uploads. Minimize personal information requests and clearly explain any conversation storage. Document upload features are deferred until their need and privacy handling are established. |
| Maintenance and costs | Assign ownership for source updates and affected lessons. Track AI cost per learning session and question. Sustainable operation remains to be validated; no revenue model or institutional partner is confirmed. |

Free-form conversation remains available in the assistant; the restriction on open-ended responses applies to quizzes.

## First demonstration

Show one complete journey in each initial path: a reviewed lesson, a basic check, a situational exercise, feedback, and a related sourced assistant answer. Keep situations fictional and avoid private information in the demonstration.

The distinguishing experience is the connection between practical questions, structured learning, and application. The assistant helps users with an immediate question; the learning path helps them build understanding over time.

## Validation work still required

- Ask the coach about access to a qualified legal reviewer and potential users. Do not describe either as secured.
- Speak with workers, students, and senior citizens about confusing everyday situations and willingness to use short lessons.
- Observe whether users understand an explanation and apply it to a new prepared scenario; lesson completion alone does not demonstrate understanding.
- Check whether users return voluntarily and which paths they find useful.
- Evaluate source support, missing-fact handling, questions outside coverage, and language consistency before making reliability claims.
- Confirm the feasible lesson count, content maintenance owner, and operating costs before expanding.

## Project references

- Competition requirements: [AIdeathon guidelines](../../aideathon_guidelines.md).
- Existing PitStop AI material is an earlier idea and is not the specification for this concept.

This document records product decisions and outstanding validation work. The coach proposal is maintained in [proposal.md](proposal.md), with its sendable version at [output/pdf/philippine-rights-learning-proposal.pdf](output/pdf/philippine-rights-learning-proposal.pdf). This is not a competition pitch deck.
