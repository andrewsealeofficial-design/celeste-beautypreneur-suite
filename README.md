# Celeste Beautypreneur Suite™

A mobile app for **Celeste Beauty Academy Inc. (CBA)** — guiding beauty students from raw beginner to licensed professional and successful entrepreneur.

Built with Expo (SDK 54) and React Native.

---

## What It Is

The CBA app is an all-in-one platform combining:

- **Learning Management System** — state board cosmetology prep, entrepreneurship curriculum, video lessons, quizzes, and progress tracking
- **Beautypreneur Toolkit** — business plan builder, pricing calculator, client CRM, revenue tracker, contract templates, and a sponsor/grant board
- **Community Network** — mentorship inbox, accountability partner matching, cohort leaderboard, discussion forums, and event announcements
- **Admin Dashboard** — enrollment tracking, KPI reporting, attendance records, and grant management

---

## User Roles

| Role | Access |
|------|--------|
| **Student** | Learning Hub, state board countdown, streak tracker, cohort leaderboard, community |
| **Beauty Professional** | Beautypreneur Score, revenue tracker, business plan, client tools, community |
| **Admin / Staff** | Full admin dashboard — enrollment, KPIs, attendance, grant tracking, reports |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Expo SDK 54 + React Native 0.81 |
| Navigation | Expo Router v6 (file-based) |
| Language | TypeScript |
| State | React Context (no Redux) |
| UI | Custom black & white design system — no UI library |
| Icons | `@expo/vector-icons` (Ionicons) |

---

## Getting Started

**Prerequisites:** Node.js, Expo Go app (SDK 54) on your phone

```bash
# Install dependencies
npm install

# Start the development server
npx expo start --clear
```

Scan the QR code with Expo Go, or press `w` to open in a browser.

> **Windows:** Node.js may not be on PATH. Run `$env:PATH += ";C:\Program Files\nodejs"` in PowerShell first.

---

## Project Structure

```
app/
  (auth)/          # Welcome, role selection, login
  (tabs)/          # Main app — Home, Learn, Build, Community, Profile/Admin
context/
  auth.tsx         # Auth state + useAuth hook
assets/            # App icon, logo, splash
```

The tab bar adapts per role — Admin users see an **Admin** tab instead of **Profile**.

---

## Current Status

This is a **demo / prototype** — all data is mocked locally with no backend. The next phase will wire up a real API, authentication, and database.

---

*Celeste Beauty Academy Inc. — Charlotte, NC*
