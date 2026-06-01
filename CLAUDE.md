# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## SDK Version

This project runs on **Expo SDK 54** with **expo-router v6**. The physical test device runs Expo Go for SDK 54 only. Do NOT upgrade the SDK without confirming Expo Go compatibility first.

Read versioned docs before writing any Expo/React Native code:
- Expo SDK 54: https://docs.expo.dev/versions/v54.0.0/
- Expo Router v6: https://docs.expo.dev/router/introduction/

## Commands

```bash
# Start dev server — shows QR code for Expo Go and opens web
npx expo start --clear

# Web only
npx expo start --web

# Install a package at the SDK 54 compatible version
npx expo install <package-name>

# Auto-fix all package versions to be SDK 54 compatible
npx expo install --fix
```

**Windows PATH requirement** — `npx` is not on PATH by default:
```powershell
$env:PATH += ";C:\Program Files\nodejs"
```

When opening a dev server terminal on Windows, use:
```powershell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "`$env:PATH += ';C:\Program Files\nodejs'; Set-Location 'C:\Users\aseale.WW-JNZHKN3\Documents\CBA'; npx expo start --clear"
```

## Architecture

**Entry point:** `package.json` → `"main": "expo-router/entry"`. The root `index.ts` and `App.tsx` are unused.

**Routing:** File-based via expo-router. All routes live in `app/`.

```
app/
  _layout.tsx          # Root layout — wraps everything in AuthProvider, StatusBar
  index.tsx            # Redirects: user logged in → /(tabs)/, else → /(auth)/welcome
  (auth)/              # Unauthenticated stack
    welcome.tsx        # Splash screen — CBA shield logo, Get Started / Sign In
    role.tsx           # Role picker: student | professional | admin
    login.tsx          # Demo login (no real auth) — calls login() from context
  (tabs)/              # Authenticated tab navigator (role-aware — see below)
    _layout.tsx        # Tab bar config — hides/shows Profile vs Admin by role
    index.tsx          # Home dashboard — three distinct layouts by role
    learn.tsx          # Learning Hub — countdown, readiness score, courses, attendance
    build.tsx          # Beautypreneur Build — business plan, revenue, grants, tools
    community.tsx      # Community — inbox, leaderboard, forum, events
    profile.tsx        # Profile — badges, cert paths, settings, logout
    admin.tsx          # Admin only — KPIs, enrollment, attendance, grant tracker
    toolkit.tsx        # Redirects to /build (kept to avoid broken routes)
context/
  auth.tsx             # AuthProvider + useAuth hook — all auth state lives here
assets/
  logo.png             # CBA shield monogram — used on welcome screen and as app icon
```

## Tab Layout & Role System

The tab bar is **role-aware**. Configured in `app/(tabs)/_layout.tsx` using `href: null` to hide tabs:

| Tab | Student | Professional | Admin |
|-----|---------|-------------|-------|
| Home | ✓ | ✓ | ✓ |
| Learn | ✓ | ✓ | ✓ |
| Build | ✓ | ✓ | ✓ |
| Community | ✓ | ✓ | ✓ |
| Profile | ✓ | ✓ | hidden |
| Admin | hidden | hidden | ✓ |

Auth state lives entirely in `context/auth.tsx` — no backend, no persistence. `UserRole` is `'student' | 'professional' | 'admin'`. Every screen reads `user.role` from `useAuth()` to render role-specific content.

Flow: `welcome → role → login → /(tabs)/`  
Logout: clears `user` + `selectedRole`, navigates to `/(auth)/welcome`.

## Screen Content Summary

- **Home (student):** Streak badge, cert progress card (% + countdown to exam), Lesson of the Day, Continue Learning, mini cohort leaderboard
- **Home (professional):** Beautypreneur Score (72/100), revenue snapshot, business plan completion, quick tools, mentorship inbox
- **Home (admin):** KPI grid, recent activity feed
- **Learn:** State board countdown timer, Lesson of the Day, three tabs — Courses (with progress) / Readiness (per-topic %) / Attendance
- **Build:** Beautypreneur Score banner, four tabs — Business Plan (section checklist) / Revenue (log + tracker) / Grants (apply board) / Tools
- **Community:** Four tabs — Inbox (accountability partner card + messages with unread badges) / Leaderboard (cohort rankings, "you" row highlighted) / Forum / Events
- **Profile:** Cert path progress bars, badge grid (earned vs locked), settings, logout
- **Admin:** KPI cards, enrollment queue, attendance reports, grant tracker, report downloads

## Design System

Black and white only — no third-party UI library.

| Element | Value |
|---------|-------|
| Screen background | `#fff` |
| Primary cards / tab bar / welcome screen | `#000` |
| Secondary surface | `#F7F7F7`, `#F5F5F5` |
| Text — primary | `#000` |
| Text — secondary | `#666`, `#888` |
| Text — caption | `#aaa` |
| Progress track | `#E5E5E5` |
| Progress fill | `#000` |
| Primary button | black bg, white text, `borderRadius: 14` |
| Secondary button | white bg, `#E0E0E0` border |

All styles use `StyleSheet.create`. Dynamic values (e.g. `width: \`${pct}%\``) use inline style only for that one property. All icons are `Ionicons` from `@expo/vector-icons` (bundled with Expo — no install needed). `SafeAreaView` is always from `react-native-safe-area-context`.

## Key Constraints

- No backend — all mock data is hardcoded inside each screen file
- `gap` in StyleSheet works — React Native 0.81 supports it
- `react-native-web` is installed for web support (`npx expo start --web`)
- App icon is `assets/icon.png` (copy of the CBA shield logo)
- If port 8081 is occupied, kill it: `Get-NetTCPConnection -LocalPort 8081 | % { Stop-Process -Id $_.OwningProcess -Force }`
