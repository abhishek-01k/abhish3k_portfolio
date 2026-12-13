# CourseIt example used on the site

Checked on 13 Dec 2026 without logging in. Everything below is from the public course page.

| Fact | Value |
|---|---|
| Course | The spelled-out intro to neural networks and backpropagation: building micrograd |
| Course URL | https://www.courseit.xyz/courses/the-spelled-out-intro-to-neural-networks-and-mck3 |
| Teacher | Andrej Karpathy |
| Source on YouTube | https://www.youtube.com/watch?v=VMj-3S1tku0 (the first video of "Neural Networks: Zero to Hero") |
| Size | 14 lessons, 2h 26m |
| Daily plan | 2 days at 90 min a day: Day 1 has 9 lessons (1h 46m), Day 2 has 5 lessons (40m) |
| First four lessons | 1. Course Introduction and Micrograd Overview (8m) · 2. Intuition for Derivatives and Gradients (11m) · 3. Building the Value Object and Expression Graph (13m) · 4. Manual Backpropagation: Simple Expression (19m) |

## What is different from the brief
- **It is one video, not a playlist.** CourseIt's public library has no course built from the whole "Zero to Hero" playlist. It has two Karpathy courses built from single videos of that playlist (micrograd and makemore); I used the first.
- **No lesson or quiz screenshot, and no quiz question.** Lesson pages and the placement test redirect to the login page, so they are not public. The quiz pane in the animation stays a skeleton.

## Screenshots (1440×900, public views only)
- `public/shots/courseit-karpathy.webp`: the course page with Day 1 of the plan.
- `public/shots/courseit-karpathy-day2.webp`: the same page on Day 2 of the plan.

## Where it is used
- `COURSEIT.example` in `src/config/constants.ts`.
- The story animation on `/work/courseit`: the pasted link, the four lesson rows and the daily plan.
- Two "What I built" blocks on `/work/courseit`.
