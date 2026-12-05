import type { QuizResult } from "../scoring";

type Props = {
  result: QuizResult;
  onRestart: () => void;
};

function joinNames(names: string[]) {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

export default function Results({ result, onRestart }: Props) {
  const { ranked, leaders } = result;
  const isTie = leaders.length > 1;
  const top = leaders[0];

  return (
    <div className="fade-in">
      <p className="mb-2 text-center text-sm uppercase tracking-wider text-muted">
        Your coffee personality
      </p>

      {isTie ? (
        <div className="text-center">
          <h2 className="font-serif text-3xl font-semibold leading-tight">
            You&apos;re a mix of {joinNames(leaders.map((l) => l.name))}!
          </h2>
          <p className="mt-3 text-muted">
            Equal parts of each. Lucky you: that means more than one perfect cup.
          </p>
        </div>
      ) : (
        <div className="text-center">
          {/* Image slot: result photos will be added here later */}
          <div
            className="mx-auto mb-5 grid h-28 w-28 place-items-center rounded-full bg-latte text-5xl shadow-inner"
            aria-hidden
          >
            {top.emoji}
          </div>
          <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
            You&apos;re {top.percent}% {top.name}
          </h2>
          <p className="mt-1 font-serif text-lg italic text-coffee">
            &ldquo;{top.tagline}&rdquo;
          </p>
          <p className="mt-4 text-left leading-relaxed sm:text-center">{top.description}</p>
          <div className="mt-6 rounded-2xl bg-forest px-5 py-4 text-cream">
            <p className="text-xs uppercase tracking-wider opacity-80">Your coffee</p>
            <p className="font-serif text-xl font-semibold">{top.coffee}</p>
          </div>
        </div>
      )}

      <div className="mt-8">
        <h3 className="mb-4 font-serif text-lg font-semibold">Your full blend</h3>
        <ul className="flex flex-col gap-4">
          {ranked.map((p) => (
            <li key={p.id}>
              <div className="mb-1 flex items-baseline justify-between gap-3">
                <span className="font-semibold">
                  <span aria-hidden>{p.emoji}</span> {p.name}
                </span>
                <span className="font-serif text-lg font-semibold text-coffee">
                  {p.percent}%
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-sand">
                <div
                  className="grow-bar h-full rounded-full bg-linear-to-r from-coffee to-forest"
                  style={{ width: `${p.percent}%` }}
                />
              </div>
              <p className="mt-1 text-sm text-muted">☕ {p.coffee}</p>
              {isTie && leaders.some((l) => l.id === p.id) && (
                <p className="mt-1 text-sm leading-relaxed">{p.description}</p>
              )}
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={onRestart}
        className="mt-8 w-full rounded-2xl border-[1.5px] border-tan bg-latte px-6 py-4 font-semibold transition hover:border-coffee hover:bg-latte-dark"
      >
        Take the quiz again
      </button>
    </div>
  );
}
