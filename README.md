# CodeQuest – Gamified Programming Learning Platform

A frontend-only game where beginners learn C++, Python and JavaScript through quizzes, output prediction and debugging challenges. Built with AI as a Prompt Engineering project.

## Features
- Landing page, username prompt (saved in LocalStorage), dashboard, profile with username editing
- Quiz Arena (timer, progress bar, explanations, completion bonus), Predict the Output, Debugging Challenge
- XP, levels (100 / 250 / 450 / 700 / ...), level-up popup, 7 auto-unlocking badges; first-solve XP is awarded once per challenge, and the quiz completion bonus once per language
- Daily challenge that changes by date, streak tracking, recent activity
- Local leaderboard (demo players + you; weekly/monthly XP for you comes from real history)
- Reset progress with confirmation, responsive layout (sidebar on desktop, bottom nav on mobile)

## Technologies
HTML5, CSS3, Vanilla JavaScript, LocalStorage. No frameworks, no backend, no API keys.

## Run it
Open `index.html` in a browser. For GitHub Pages: push the folder, then Settings → Pages → deploy from the main branch root.

## Customise
- XP values and quiz timer: `CFG` at the top of `script.js`
- Add questions: push an array `[question, code, [options], explanation]` into `D.quiz|output|debug[language]`. The first option must be the correct one (options are shuffled on screen).

## Account sign-up and login
- New users can create an account with a username, email address and password.
- Returning users can log in with their email and password.
- Account credentials and progress are stored locally in the same browser; progress is separated by account.
- This is a frontend-only demo, not a production authentication system. Accounts do not sync across devices or browsers. A real public website needs a backend authentication service and secure database.
- Use HTTPS or a local development server (for example, VS Code Live Server) for the browser's secure password-hashing API.
