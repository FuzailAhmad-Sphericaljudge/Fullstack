# Assignment 10 - GitHub-ready Student API

A clean Express + MongoDB student API ready to push to GitHub. Secrets are excluded with `.gitignore`; use `.env.example` as the configuration template.

## Run locally

```bash
npm install
Copy-Item .env.example .env
npm start
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Add student REST API"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```
