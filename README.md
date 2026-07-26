# English Vocabulary Trainer

A premium full-stack web application designed to help users memorize English vocabulary words by repeatedly guessing Indonesian meanings. Featuring a gorgeous Duolingo-style UI aesthetic, multiple practice modes (Typing meanings, Multiple Choice options, Flashcards), statistics dashboards, favorite bookmarking, and local SQLite data persistence powered by Prisma ORM.

## Tech Stack
- **Frontend:** Vue 3 (Composition API), Vite, Vue Router, Pinia, Tailwind CSS, Chart.js, Heroicons
- **Backend:** Node.js, Express.js, Multer
- **Database / ORM:** SQLite, Prisma ORM

---

## Installation & Running

Follow these simple steps to run the application locally.

### 1. Fast Setup (All In One)
From the root workspace folder, install all frontend/backend dependencies, apply database migrations, and seed the database using:
```bash
npm run setup
```

### 2. Run the Servers
Launch both the Express backend API and the Vite frontend client simultaneously:
```bash
npm run dev
```

The application is now accessible at:
- **Frontend Client:** http://localhost:3000
- **Backend APIs:** http://localhost:5000/api

---

## CSV Formatting Guide

For the **Admin page bulk import**, upload a CSV file with the following column headers:
```csv
word,meaning,partOfSpeech,v1,v2,v3,pronunciation,sentence,sentenceTranslation,difficulty,category
"Go","Pergi","Verb","Go","Went","Gone","/ɡoʊ/","I went to school.","Saya pergi ke sekolah.","Easy","Daily Conversation"
"Beautiful","Cantik","Adjective","","","","/ˈbjuːtɪfl/","She is beautiful.","Dia cantik.","Easy","Daily Conversation"
```
