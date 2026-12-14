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
- "How it works" on `/projects/courseit` (round 7): the thumbnail and pasted link, the placement test question, the daily plan and the lesson quiz question, all from "Logged-in data" below.
- Two "What I built" blocks on `/projects/courseit` (the public course page).

## Logged-in data (read by Claude on 14 Dec 2026 from Abhishek's own account; nothing answered or submitted)
- **YouTube thumbnail:** https://i.ytimg.com/vi/VMj-3S1tku0/maxresdefault.jpg (download it into `public/shots/`, do not hotlink).
- **Placement test** (`/build/<slug>/test`): header "Placement test", "Step 2 of 2 · Question 1 of 10", tag "Covers: Lesson 2 · Intuition for Derivatives and Gradients". Question: "What is the numerical derivative of the function f(x) = 3x² - 4x + 5 at x = 3, approximated using h = 0.001?" Options: A 22.0 · B 14.0 · C 18.0 · "Skip this question". Footer: "No score to beat, and no going back."
- **Daily plan:** "Your plan · 0 / 14 lessons done", tabs Day 1 (today) / Day 2. Day 1: 13 lessons · 2h 14m. Lessons 1–4: Course Introduction and Micrograd Overview (8m) · Intuition for Derivatives and Gradients (11m) · Building the Value Object and Expression Graph (13m) · Manual Backpropagation: Simple Expression (19m). Each lesson row says "Notes and quiz".
- **Lesson quiz** (lesson 2, "Quiz · 5 questions", "Get one wrong and we'll replay the exact moment that explains it."): Question 3: "In the multivariable function d=a·b+c with a=2, b=−3, c=10, what is ∂d/∂a?" Options −3 · 1 · 2 · 10. Correct: −3. Show it as picked and marked correct.
- **All Day 1 lessons (signed-in plan):** 1 Course Introduction and Micrograd Overview 8m · 2 Intuition for Derivatives and Gradients 11m · 3 Building the Value Object and Expression Graph 13m · 4 Manual Backpropagation: Simple Expression 19m · 5 Manual Backpropagation: Neuron Example 18m · 6 Automating Backpropagation with _backward Functions 9m · 7 Topological Sort and the backward() Method 10m · 8 Fixing Gradient Accumulation Bug 7m · 9 Implementing tanh and Additional Operations 12m · 10 Comparison with PyTorch Autograd API 8m · 11 Building a Neural Network Library (Neuron, Layer, MLP) 7m · 12 Creating a Dataset and Loss Function 7m · 13 Collecting Parameters and Manual Gradient Descent 6m.
