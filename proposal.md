# Philippine Rights Learning App

**AIdeathon project proposal | For coach feedback | November 8, 2026**

> Learn your rights, one everyday situation at a time.

## 1. Project overview

We propose a web app that helps everyday Filipinos understand their rights and public benefits through short learning paths and an AI assistant. Users can learn a topic, apply it through a quiz, or ask about a situation they encounter in daily life. We have selected this as our AIdeathon topic and are seeking feedback on its scope, feasibility, and validation approach. The product name is still to be decided.

## 2. Problem and intended users

Finding a law is only one step. A person may still struggle to understand its wording, identify whether it applies to their situation, or know where to seek assistance. We want to investigate this gap between access to legal information and practical understanding, particularly when users are more comfortable with Filipino or Taglish.

The app is intended for the common Filipino, including workers, senior citizens, students, parents, and consumers. Our first release will introduce three learning paths:

| Initial path | Example learning focus |
| --- | --- |
| Workers | Understanding common pay and workplace rights questions and preparing to seek assistance. |
| Senior citizens | Understanding benefits, eligibility conditions, and information to check when using them. |
| Students | Understanding selected school-related rights, responsibilities, and channels for raising concerns. |

Specific topics will depend on available authoritative sources and legal review. Users can explore any path; these categories do not restrict who can use the app.

## 3. Proposed user experience

**Learn my rights.** A user takes a short lesson, answers a basic understanding check, then applies the concept to a fictional situation. Feedback explains the answer and points back to the lesson. The user can review and retry before continuing.

**Ask about my situation.** A user describes a real-life question in Filipino, English, or Taglish. The assistant asks for relevant missing details, explains what the verified sources support, and offers possible next steps. A related lesson is optional; users can ask directly without completing a course.

For example, someone at a drugstore may ask whether a discount applies to their circumstances. The assistant would clarify the relevant details, explain the applicable information with sources, and offer a related lesson for later. It should explain when the available information is insufficient to establish an answer.

<!-- pagebreak -->

## 4. Learning design and AI integration

Our learning approach is inspired by the short lessons and progression found in apps such as Duolingo. Lessons will focus on understanding and applying everyday concepts, with progress tracking and opportunities to revisit difficult material.

**Learning sequence:** Short lesson → basic check → situational exercise → explanation → retry or continue.

Quizzes will use prepared multiple-choice questions, situational questions with predefined choices, and fill-in-the-blank questions with reviewed accepted answers. There will be **no open-ended quizzes or free-text quiz grading** in the first version. Prepared answer keys determine correctness.

AI will have two focused roles:

- **Situational assistant:** understand conversational questions, identify missing facts, retrieve relevant material, and explain it in accessible language with supporting sources.
- **Learning support:** explain a reviewed lesson differently, answer follow-up questions, and clarify feedback using the approved answer guide. AI will not independently change quiz keys or publish entire generated courses.

The planned approach is retrieval-augmented generation: the assistant retrieves relevant passages from a curated source library before composing an answer. Lessons and explanations will use the same reviewed knowledge base. Model and technology choices will follow a small feasibility comparison of answer quality, response time, and cost.

## 5. Initial prototype and differentiation

The initial planning target is three paths with approximately three short lessons each, subject to review capacity and development time. The prototype will include lesson navigation, prepared quizzes, answer explanations, progress tracking, and a source-grounded assistant for the covered topics. We will demonstrate one complete journey in each path.

The value we aim to demonstrate is the connection between a practical question, a structured lesson, and an application exercise. Someone can receive help understanding an immediate situation, then build knowledge they can use again. The guided learning structure and reviewed practice content give the product a purpose beyond answering isolated questions.

Additional languages, voice input, document uploads, and broader legal coverage can follow after the core experience is validated.

## 6. Content quality and user protection

The Constitution will be a foundation, supplemented by relevant laws, amendments, implementing rules, and official procedural guidance. Sources will record the authority, section, link, version or effective date where known, and last review date. We will check whether a cited passage supports the actual explanation.

We will seek review by a qualified Philippine lawyer before presenting content as verified. Coverage limits will be visible, and questions beyond the available sources will receive a clear limitation and an appropriate referral where possible. The app will provide education and general information; questions requiring professional judgment will be referred for human assistance.

<!-- pagebreak -->

## 7. Accessibility, validation, and expected impact

The interface will use short sentences, readable text, clear buttons, and Filipino, English, or Taglish explanations. Translated explanations will need review to preserve meaning. General learning and questions should not require names, IDs, or document uploads. We will minimize personal information requests and clearly explain any conversation storage.

Our expected value is better understanding of everyday rights and benefits, greater ability to recognize what information matters, and clearer preparation for seeking assistance. These are intended outcomes, not results we have already established.

We plan to validate the concept by:

- Interviewing people across the three initial audiences about confusing situations, existing information sources, and willingness to use short lessons.
- Observing whether users understand an explanation and apply it to a new prepared scenario, rather than relying on lesson completion alone.
- Evaluating source support, missing-fact handling, questions outside coverage, and consistency across supported languages.
- Tracking voluntary return visits, useful topics, response time, and AI cost per question or learning session.

## 8. Delivery and sustainability

We will first secure feedback on the scope and seek access to a legal reviewer and potential users. We will then curate a small source library, prepare lesson and quiz content, and build the connected learning and assistant flow. Initial user feedback and reliability checks will guide revisions before the final demonstration.

The core learning and general question experience is intended to be accessible without a paid subscription in the prototype. Possible longer-term support could include institutional pilots with schools, community organizations, or local government units. These are options to explore; no partnership, funding, or revenue model is confirmed. Ongoing operation will require an owner for source updates, content review, and AI costs.

## 9. Feedback requested from our coach

We would appreciate your assessment of the following:

1. Is the combination of structured rights education and a situational assistant clear and useful enough for the competition?
2. Are three introductory paths realistic for our team, or should we reduce the lesson count while keeping the broad audience?
3. Can you help us identify a qualified legal reviewer and people we can interview or invite to try the prototype?

We have selected the topic, while the lesson topics, technology choices, and delivery details remain open to refinement. Implementation, legal review, and user validation are still pending.

## Reference starting points

- [1987 Constitution, Supreme Court E-Library](https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/3/353).
- [Republic Act No. 9994, Lawphil](https://lawphil.net/statutes/repacts/ra2010/ra_9994_2010.html), an example of topic-specific legislation. Amendments and implementing rules must also be checked.
- Local planning reference: AIdeathon competition guidelines supplied to the team.
