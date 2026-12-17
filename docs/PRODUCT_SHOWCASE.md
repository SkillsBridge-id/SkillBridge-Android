<div align="center">

# SkillBridge

### Learn by doing. Build evidence. See what comes next.

**A mobile-first career-readiness experience for Indonesian vocational students.**

SkillBridge turns workplace scenarios into guided learning missions, then brings discovery,
practice, progress, and learner identity together in one friendly Android experience.

</div>

---

## Product at a glance

| Discover | Practise | Progress | Grow |
| :---: | :---: | :---: | :---: |
| Find missions aligned with learner goals | Follow a visual chapter-by-chapter journey | Track XP, streaks, achievements, and activity | Build a visible record of applied learning |

<table>
  <tr>
    <td align="center" width="25%"><img src="assets/screenshots/home-dashboard.png" alt="SkillBridge Home dashboard showing the learner level, daily challenge, and recommended mission" width="220"></td>
    <td align="center" width="25%"><img src="assets/screenshots/explore-missions.png" alt="SkillBridge Explore screen showing mission search, filters, and recommended missions" width="220"></td>
    <td align="center" width="25%"><img src="assets/screenshots/practice-learning-journey.png" alt="SkillBridge Practice screen showing a visual learning journey with completed and locked chapters" width="220"></td>
    <td align="center" width="25%"><img src="assets/screenshots/profile-progress.png" alt="SkillBridge Profile screen showing learner identity, streak, badges, XP, and shortcuts" width="220"></td>
  </tr>
  <tr>
    <td align="center"><strong>Home</strong><br><sub>A clear next step</sub></td>
    <td align="center"><strong>Explore</strong><br><sub>Relevant workplace missions</sub></td>
    <td align="center"><strong>Practice</strong><br><sub>Progress as a journey</sub></td>
    <td align="center"><strong>Profile</strong><br><sub>Learning identity at a glance</sub></td>
  </tr>
</table>

> The screenshots use authored demo data for a Grade XII vocational student. They show the
> current four-tab experience at 1080 × 2400 px; original files and source mapping are in the
> [screenshot inventory](assets/screenshots/README.md).

---

## The experience

### 1. Home — make the next action obvious

<table>
  <tr>
    <td width="36%"><img src="assets/screenshots/home-dashboard.png" alt="Home dashboard with personalized greeting and learning progress" width="320"></td>
    <td>
      <h4>Momentum without clutter</h4>
      <p>The dashboard answers the learner's most useful daily questions: <em>Where am I?</em>, <em>What should I do today?</em>, and <em>What should I continue?</em></p>
      <ul>
        <li>Personalized greeting and current level</li>
        <li>XP progress toward the next level</li>
        <li>Daily challenge with a visible target</li>
        <li>Recommended mission with a direct continue action</li>
        <li>Pull-to-refresh plus loading, retry, and empty states</li>
      </ul>
    </td>
  </tr>
</table>

### 2. Explore — connect learning to real tasks

<table>
  <tr>
    <td>
      <h4>A mission catalog built for relevance</h4>
      <p>Learners can search the catalog, narrow it to recommended or published missions, and move directly into a workplace scenario.</p>
      <ul>
        <li>Search across mission titles and descriptions</li>
        <li>All, Recommended, and Published filters</li>
        <li>Recommendation labels tied to learner goals</li>
        <li>Illustrated, scannable mission cards</li>
        <li>Direct navigation into instructions, rubric, and submission</li>
      </ul>
    </td>
    <td width="36%"><img src="assets/screenshots/explore-missions.png" alt="Explore catalog with search and mission filters" width="320"></td>
  </tr>
</table>

### 3. Practice — turn progression into a journey

<table>
  <tr>
    <td width="36%"><img src="assets/screenshots/practice-learning-journey.png" alt="Learning Journey with a winding path and chapter states" width="320"></td>
    <td>
      <h4>A map that communicates progress before a word is read</h4>
      <p>The long, scrollable learning map makes the active chapter visible and gives every mission a clear state.</p>
      <ul>
        <li>Completed, current, available, and locked chapter states</li>
        <li>Automatic focus on the active chapter</li>
        <li>Start or review action based on progress</li>
        <li>Friendly vector scenery and the SkillBridge mascot</li>
        <li>Access to prior learning activity</li>
      </ul>
    </td>
  </tr>
</table>

### 4. Profile — make effort visible

<table>
  <tr>
    <td>
      <h4>A learning identity, not just an account page</h4>
      <p>The profile brings the learner's context, momentum, and next destinations into one overview.</p>
      <ul>
        <li>School, study area, grade, and career direction</li>
        <li>Day streak, unlocked badges, and total XP</li>
        <li>Achievement preview with locked and unlocked states</li>
        <li>Shortcuts to progress, rewards, history, and settings</li>
        <li>Editable profile, career goals, daily target, and timezone</li>
      </ul>
    </td>
    <td width="36%"><img src="assets/screenshots/profile-progress.png" alt="Learner profile with stats, achievements, and account shortcuts" width="320"></td>
  </tr>
</table>

---

## One connected learning loop

```mermaid
flowchart LR
    A[Discover a relevant mission] --> B[Review context, instructions, and rubric]
    B --> C[Submit applied work]
    C --> D[Follow assessment status]
    D --> E[See progress, history, and achievements]
    E --> A
```

The four primary tabs support the loop rather than behaving as isolated destinations:

1. **Home** recommends the next useful action.
2. **Explore** opens the wider mission catalog.
3. **Practice** makes sequence and completion visible.
4. **Profile** connects effort to progress, rewards, history, and learner goals.

Mission detail exposes the scenario, instructions, and versioned rubric before submission.
Submission detail preserves the learner response and exposes the assessment request/status
lifecycle. Automated scores and feedback are **not** presented as available unless an assessment
processor is configured and the result has been reviewed.

---

## Implemented product surface

| Route | Experience | What it contributes |
| --- | --- | --- |
| `/` | Welcome | Brand introduction, illustration, and entry into authentication |
| `/sign-in` | Sign in | Keyboard-aware email/password access and confirmation handling |
| `/register` | Registration | Account creation, validation, and confirmation-email feedback |
| `/home` | Home | Personalized dashboard, daily challenge, and next mission |
| `/explore` | Explore | Searchable and filterable mission catalog |
| `/practice` | Learning Journey | Scrollable chapter map with completion and lock states |
| `/profile` | Profile | Identity, progress summary, achievements, and shortcuts |
| `/mission/[id]` | Mission detail | Scenario, instructions, rubric, response, and submission history |
| `/submission/[id]` | Submission detail | Submitted evidence and assessment lifecycle |
| `/history` | Learning history | Daily activity and past submissions |
| `/progress` | Skill progress | XP, streaks, mission totals, and recent activity |
| `/rewards` | Rewards | Level summary and locked/unlocked achievement catalog |
| `/settings` | Settings | Profile, career goals, daily target, timezone, account, and sign-out |
| `/quiz` | Quiz concept | Static UI concept; not connected to the current learning flow |
| `/journey` | Alternate journey | Legacy compact map; the Practice tab is the active experience |

Authenticated routes are protected. In live mode, signed-out learners are sent to Sign In, while
authenticated learners visiting the guest routes are returned to Home.

---

## Product and technical foundation

| Foundation | Current implementation |
| --- | --- |
| Mobile experience | Expo and React Native with Expo Router navigation |
| Visual system | Deep teal typography, SkillBridge green actions, soft mint surfaces, rounded cards, and vector artwork |
| Authentication | Supabase-backed sessions in live mode; confirmation deep-link handling included |
| Data access | One `skillBridgeApi` surface shared by every screen |
| API contract | Generated schema types keep request, response, and fixture shapes aligned |
| Demo reliability | In-memory fixtures reproduce the learner journey without a backend |
| UX resilience | Loading, error, retry, empty, locked, and signed-out states across the experience |
| Accessibility | Labels and roles on principal navigation and actions; keyboard-aware auth forms |

### Demo mode and live mode

The presentation screenshots use **demo mode**, which starts with a signed-in fixture learner and
keeps mutations in memory. Data resets when the app reloads or restarts.

For the live service, set `EXPO_PUBLIC_MOCK_MODE=false` and provide the public API and Supabase
environment variables described in [`.env.example`](../.env.example). Live mode restores Supabase
authentication and the configured SkillBridge API. Demo recommendations are fixture-driven; this
showcase does not claim a live AI scoring engine, offline support, push notifications, or a
production deployment.

---

## Next validation steps

- Validate mission language and rubrics with vocational schools and industry partners.
- Connect a reviewed assessment processor before exposing scores or automated feedback.
- Test accessibility, device coverage, and performance on representative Android hardware.
- Measure mission starts, submissions, completion, and return engagement before expanding scope.

---

<div align="center">

### SkillBridge

**Discover → Practise → Build evidence → Improve**

</div>
