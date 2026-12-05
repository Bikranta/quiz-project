# Coffee Personality Quiz: Requirements

A Basecamp Coffee web app. Visitors answer 6 lifestyle questions and get a coffee personality breakdown with drink recommendations.

**Purpose:** Give the loyalty program personality by giving *members* personality. It answers the question customers ask baristas every day: *"What should I try?"*

---

## 1. Personality → Coffee Pairings (3)

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| 🎩 **Artisan Snob** | Pour-Over, Single Origin | "You know what you like" |
| 🔧 **Practical Pragmatist** | Large Drip, Whatever's Fresh | "Just make it work" |
| 🛋️ **Cozy Classic** | Medium Roast Drip | "Comfort in every cup" |

Each result should also include a short, warm description (2–3 sentences) of the personality, written in Basecamp's brand voice (see `../company-context/BRAND-VOICE.md`).

## 2. Quiz Logic

- 6 questions, each with 3 answers.
- **Each answer maps to exactly one personality.**
- Answer order is shuffled per question in the spec (see below) so there's no obvious pattern.
- One question per screen. Selecting an answer moves to the next question.
- A progress indicator shows "Question X of 6" plus a progress bar.
- At the end, count how many answers went to each personality.

## 3. Result Display: Show All Percentages (Option B)

- Show **all three personalities** with percentages, sorted highest first.
  - Example: 3 Artisan, 2 Cozy, 1 Pragmatist → **50% Artisan Snob · 33% Cozy Classic · 17% Practical Pragmatist**
- The **top personality is featured** with its name, tagline, coffee and description.
- The other personalities are shown below with their percentages and coffee recommendations, so people can explore all three.
- Percentages are rounded to whole numbers and should add up to 100%.
- **Ties:** if two or more personalities share the top score, show them as co-leaders (e.g. "You're a mix of Artisan Snob and Cozy Classic!"). This can be revisited during iteration.
- A **"Take the quiz again"** button restarts the quiz.

## 4. Visual Style: Warm & Cozy (Preview #4)

Reference: `style-preview-4.html`

- **Background:** soft cream-to-tan gradient (`#f6ead8 → #ecd6b8 → #d9b892`)
- **Card:** warm off-white (`#fffaf2`), rounded corners (~20px), soft brown shadow
- **Accent colors:** Basecamp forest green (`#2f5d46`) and warm coffee brown (`#a0643a`)
- **Text:** dark espresso brown (`#3b2a1f`)
- **Fonts:** *Fraunces* (serif) for headings, *Nunito Sans* for body and answers
- **Answer buttons:** cream fill, thin tan border, warm brown highlight and gentle shadow on hover
- **Progress bar:** thin, rounded, with a brown-to-green gradient
- **Branding:** small "☕ BASECAMP COFFEE" label at the top of the card
- The overall feel should be inviting, warm and calm: "the local shop that knows your name"
- Must work well on **mobile** (people may take it in line on their phones)

## 5. Images & Icons

- **Icons:** none. Answers are text-only.
- **Images:** **planned for later.** Each result will get a coffee photo (e.g. a pour-over setup for Artisan Snob, a steaming mug for Cozy Classic). Skip them for the first build and add them during iteration. Leave room in the result layout for an image.

## 6. Quiz Questions

Key: 🎩 = Artisan Snob · 🔧 = Practical Pragmatist · 🛋️ = Cozy Classic

**Q1. It's Saturday morning. What's the plan?**
- Farmers market, then a new café across town → 🎩
- Errands done by 10am. Efficiency! → 🔧
- Blanket, book, and no plans at all → 🛋️

**Q2. How do you pack for a trip?**
- Carry-on only. Same outfits, rolled, done in 15 minutes → 🔧
- My favorite sweater and slippers come everywhere → 🛋️
- I've already researched the neighborhood's best local spots → 🎩

**Q3. You're picking a restaurant for dinner. You go with...**
- That old place where they know your order → 🛋️
- The new chef's tasting menu everyone's talking about → 🎩
- Whatever's close, quick, and has good reviews → 🔧

**Q4. Your ideal evening at home looks like...**
- Trying a new recipe with ingredients from a specialty shop → 🎩
- A rewatch of a favorite show with comfort food → 🛋️
- Getting tomorrow sorted so the morning runs smoothly → 🔧

**Q5. A friend asks for a book recommendation. You suggest...**
- Whatever's quick and useful, maybe a good how-to → 🔧
- An obscure gem they've definitely never heard of → 🎩
- The one you've reread five times → 🛋️

**Q6. Pick your perfect weekend getaway:**
- A cabin with a fireplace and nowhere to be → 🛋️
- An easy-to-reach spot with everything you need nearby → 🔧
- A wine region tour with tastings and small producers → 🎩

## 7. Screens

1. **Welcome:** title ("What's Your Coffee Personality?"), a one-line intro, and a "Start the quiz" button
2. **Question screens (×6):** progress, question, and 3 answer buttons
3. **Results:** percentage breakdown, featured top personality, all three coffee recommendations, and "Take the quiz again"

## 8. Tech

- JavaScript with **Next.js**
- Lives in the `quiz-project/` folder
- Will be saved to GitHub and deployed to a public URL (lessons 2.4–2.5)

## Future Ideas (not for the first build)

- Result images (planned)
- Share button ("I'm 50% Artisan Snob!")
- A weekly "try this" drink suggestion per personality
- A way for baristas to see a member's personality at the counter
