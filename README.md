# dMAT Study Desk

Static site in dist. Run `node tests/verify.cjs` from the checkout. This exercises the four banks, numerical checks, timeouts, task navigation, plans and migration using simulated DOM objects. Visual and assistive-technology testing remain separate.

## Design and scope

Keep the existing buildless site and desk1 local storage so old sessions and scores can be read at the same URL. The new checklist is separate because days have different meanings. JSON export includes the legacy checklist. No server storage or tracking. Study times are budgets. Timers measure wall time, including time outside the tab. Date selection covers January, March and custom exams. The seven-day and 84-day tracks reuse the phases of the main plan. Weekly goals are personal benchmarks. No scaled score is inferred.

Use stable question IDs. The first 60 items per Core bank and first 180 academic items are kept for older sessions. Append new sets in sets.js. A passage provides six questions, each with one correct answer, three alternatives and an explanation. The five variants per domain reuse question structures. Add independent arithmetic checks in tests/bank-check.js and rerun the suite after editing. No external subject expert review has been performed. The full portal demo and exact screen controls remain unverified. Difficulty is a training label. Legacy short figure drills use four choices, new figure tests use three.

## Sources checked 17 December 2026

- https://www.d-mat.de/en/dmat-in-india/ (dates, payments, ID, tips and videos)
- https://www.d-mat.de/en/faq-graduate-students-india/ (photo, refund, certificate, portal demo and approximate academic question count)
- https://aps-india.de/dmat/ (eligibility)
- https://www.d-mat.de/wp-content/uploads/2026/09/260902_dMAT_General-Academic-Module_Preparatoy-Materials_EN.pdf (printed pages 5–7, 16, 22–23 and 32 for timing and formats)

## Video library

The Videos tab and #videos link use dist/videos.js. Each lesson contains a topic index, YouTube ID or official video index, display label, source or duration, and an original self-check. Numeric lesson links (#lesson-1, etc.) are one-based. Append lessons to preserve watch history and links. Linked publisher videos remain under their respective owners. Titles and channels were checked using publisher embeds and metadata on 17 December 2026. Availability and embedding may change. The direct player links are the fallback.

## Running the website and testing the player

Open dist/index.html for study content, or serve dist over HTTPS for embedded playback. For local development, run `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist` and visit http://127.0.0.1:8080. Direct YouTube links work independently of the in-page player. Selecting Play here contacts the standard YouTube iframe API. Browser settings, publisher restrictions and connectivity can affect it. Every lesson has a local worked explanation and a quick check. The three MIT additions include direct transcript links.

Run `node tests/verify.cjs` and `node tests/player.cjs`. The second test simulates API events, including delayed startup and rejected embeds. It does not establish live playback. Player behavior and short lesson notes live in dist/player.js. Lesson data and navigation live in dist/videos.js. The source archive excludes deployment metadata, account credentials and user progress. Rebuild it from the project root after changes using `python3 source.py`.
