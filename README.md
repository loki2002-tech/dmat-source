# dMAT Study Desk and German practice

Open **START.html** after extracting the entire ZIP. This is a buildless, independent study website. No installation or API key is needed to learn.

## Guided study

Open Practice tests (#tutor) and try Equation basics. Choose Check answer to see a diagram, the calculation and a common mistake. Timed sessions keep solutions hidden until review. New exercises are independent practice questions. The new material is in dist/exam/clinic.js and explanations are in dist/exam/tutor.js.

Open Learn German (#basics) for six beginner lessons and checks. Select a word, repeat it, then play Word by word. In the main course, use Slow & clear before Listen. English sound cues are approximate. Word meanings give the role in a phrase or a common meaning. Use the full sentence translation for idioms. Audio uses the same synthetic speaker at two speaking rates. Mastery checks are for practice.

## Project map

| Location | Purpose |
| --- | --- |
| `dist/index.html` | Entry point and load order for local scripts |
| `dist/ui/` | Navigation, exam screens, schedule and English/German interface |
| `dist/exam/` | Task banks, extended cases, timed mocks, adaptive practice and scoring |
| `dist/german/` | Course text, exercise engine, conversations, illustration and MP3 files |
| `dist/video/` | Lesson catalogue, self-checks, direct links and optional player |
| `dist/styles/`, `dist/assets/` | Shared styles, photograph, font files and font licence |
| `tests/` | Numerical, interaction, German, scoring and player checks |
| `revision.py`, `source.py` | Recreate the revision sheets and local archive |

## Local development and GitHub

For a stable local address on Windows with Python 3 installed, run the command below from the extracted folder. Keep that terminal open and visit http://127.0.0.1:8080 in your browser.

```powershell
py -m http.server 8080 --bind 127.0.0.1 --directory dist
```

For a new private GitHub repository, install Git and GitHub CLI. Open a terminal in the extracted folder. Make sure Git has your desired name and email configured. Confirm that `gh auth status` lists the correct account before creating the repository. These commands create a new project and will not overwrite an existing remote.

```powershell
gh auth login
gh auth status
git init -b main
git add .
git status --short
git commit -m "Add dMAT Study Desk and German practice"
gh repo create dmat-study-desk --private --source=. --remote=origin --push
```

If that repository already exists, clone it separately and review the differences before merging. The generated ZIP is intentionally ignored by Git. Use `py source.py` to rebuild it. The local archive contains no original Git history, tokens, study records or site ownership configuration.

## Testing

Run `npm ci` and `npm test` with Node.js 20 or newer for the full suite. jsdom runs interaction tests without depending on a specific browser. Live YouTube playback, voice quality, visual layout and screen readers require separate testing.

## Language course

The course is supplementary practice, not a CEFR assessment. Complete a lesson with at least 80% accuracy. Wrong responses add review prompts. Practise 12 correct answers per day. Use the Goethe-Institut and DW resources for longer texts, spontaneous conversation and external level checks. The exam questions stay in English. The German interface switch changes navigation and guidance. English translations in the language course remain visible to support beginners.

The recorded phrases use the German Piper Thorsten medium synthetic voice (CC0 dataset, https://huggingface.co/rhasspy/piper-voices/tree/main/de/de_DE/thorsten/medium). The audio and careful folders use the 180 zero-based phrase IDs in course.js. The words folder uses the 424 IDs in foundations.js. Audio files are included. The voice model and third-party runtime are not required for playback. The library photograph is from https://images.unsplash.com/photo-1523240795612-9a054b0db644 and the Arimo font licence is in dist/assets. The original Berlin illustration is a local SVG.

## Open the downloaded study desk

Extract the complete archive, leave the files together and open START.html. If redirection is disabled, open dist/index.html directly. Read dist/revision.pdf for a four-page recap. The practice bank, timers, feedback and short lessons run locally. YouTube, official videos and external references need internet. Browser storage for local files varies. Use Setup to export JSON before moving the folder, switching browsers or replacing a previous copy. Restore on the destination to transfer progress. No automatic cloud synchronisation.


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

The Videos tab and #videos link use dist/video/videos.js. Each lesson contains a topic index, YouTube ID or official video index, display label, source or duration, and an original self-check. Numeric lesson links (#lesson-1, etc.) are one-based. Append lessons to preserve watch history and links. Linked publisher videos remain under their respective owners. Titles and channels were checked using publisher embeds and metadata on 17 December 2026. Availability and embedding may change. The direct player links are the primary way to watch.

## Running the website and testing the player

Open dist/index.html for study content, or serve dist over HTTPS for embedded playback. For local development, run `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist` and visit http://127.0.0.1:8080. Direct YouTube links work independently of the in-page player. Selecting Play here contacts the standard YouTube iframe API. Browser settings, publisher restrictions and connectivity can affect it. Every lesson has a local worked explanation and a quick check. The three MIT additions include direct transcript links.

Run `node tests/verify.cjs` and `node tests/player.cjs`. The second test simulates API events, including delayed startup and rejected embeds. It does not establish live playback. Player behavior and short lesson notes live in dist/video/player.js. Lesson data and navigation live in dist/video/videos.js. The source archive excludes deployment metadata, account credentials and user progress. Rebuild it from the project root after changes using `python3 source.py`.

## Extended practice
Mocks A–J have separate task IDs. A–C preserve their previous assignments. D–J combine new Core tasks with seven variants for each extended academic topic. Section tests reuse their matching mock. Cases and generated tasks can share rules, wording and solution methods. Recent Core performance influences the suggested level. Timed and untimed answers can both contribute to the progress estimates. These figures are personal training indicators.

Use dist/exam/extended.js for the new cases, adaptive sets and feedback. dist/exam/sets.js and dist/exam/bank.js contain the initial banks. Keep the question IDs stable. tests/upgrades.js checks the ten forms, rechecks numerical answers, verifies bookmarks and exercises review intervals. The optional script revision.py rebuilds the supplied revision PDF using ReportLab and DejaVu Sans on Linux. Neither Python nor Node is needed to study.
