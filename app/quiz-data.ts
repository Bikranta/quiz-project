export type PersonalityId = "artisan" | "pragmatist" | "cozy";

export type Personality = {
  id: PersonalityId;
  name: string;
  emoji: string;
  coffee: string;
  tagline: string;
  description: string;
};

export type Answer = {
  text: string;
  personality: PersonalityId;
};

export type Question = {
  question: string;
  answers: Answer[];
};

export const personalities: Record<PersonalityId, Personality> = {
  artisan: {
    id: "artisan",
    name: "Artisan Snob",
    emoji: "🎩",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
    description:
      "You're the friend who always knows the best new spot. You care about where things come from and how they're made, and you'll happily wait a few extra minutes for something done right. A slow, careful pour-over lets every note of a single-origin bean shine — just like you.",
  },
  pragmatist: {
    id: "pragmatist",
    name: "Practical Pragmatist",
    emoji: "🔧",
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    description:
      "You've got places to be and you get things done. No fuss, no fifteen-step orders — just a reliably good cup that keeps up with you. A big drip of whatever's freshest is ready when you are, and it never lets you down.",
  },
  cozy: {
    id: "cozy",
    name: "Cozy Classic",
    emoji: "🛋️",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    description:
      "For you, coffee is a ritual, not a race. You love the familiar — your favorite mug, your favorite seat, the barista who knows your name. A smooth, balanced medium roast feels like coming home.",
  },
};

export const questions: Question[] = [
  {
    question: "It's Saturday morning. What's the plan?",
    answers: [
      { text: "Farmers market, then a new café across town", personality: "artisan" },
      { text: "Errands done by 10am. Efficiency!", personality: "pragmatist" },
      { text: "Blanket, book, and no plans at all", personality: "cozy" },
    ],
  },
  {
    question: "How do you pack for a trip?",
    answers: [
      { text: "Carry-on only. Same outfits, rolled, done in 15 minutes", personality: "pragmatist" },
      { text: "My favorite sweater and slippers come everywhere", personality: "cozy" },
      { text: "I've already researched the neighborhood's best local spots", personality: "artisan" },
    ],
  },
  {
    question: "You're picking a restaurant for dinner. You go with...",
    answers: [
      { text: "That old place where they know your order", personality: "cozy" },
      { text: "The new chef's tasting menu everyone's talking about", personality: "artisan" },
      { text: "Whatever's close, quick, and has good reviews", personality: "pragmatist" },
    ],
  },
  {
    question: "Your ideal evening at home looks like...",
    answers: [
      { text: "Trying a new recipe with ingredients from a specialty shop", personality: "artisan" },
      { text: "A rewatch of a favorite show with comfort food", personality: "cozy" },
      { text: "Getting tomorrow sorted so the morning runs smoothly", personality: "pragmatist" },
    ],
  },
  {
    question: "A friend asks for a book recommendation. You suggest...",
    answers: [
      { text: "Whatever's quick and useful, maybe a good how-to", personality: "pragmatist" },
      { text: "An obscure gem they've definitely never heard of", personality: "artisan" },
      { text: "The one you've reread five times", personality: "cozy" },
    ],
  },
  {
    question: "Pick your perfect weekend getaway:",
    answers: [
      { text: "A cabin with a fireplace and nowhere to be", personality: "cozy" },
      { text: "An easy-to-reach spot with everything you need nearby", personality: "pragmatist" },
      { text: "A wine region tour with tastings and small producers", personality: "artisan" },
    ],
  },
];
