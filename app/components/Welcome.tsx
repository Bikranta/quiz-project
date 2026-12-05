type Props = {
  questionCount: number;
  onStart: () => void;
};

export default function Welcome({ questionCount, onStart }: Props) {
  return (
    <div className="fade-in text-center">
      <p className="mb-6 text-5xl" aria-hidden>
        ☕
      </p>
      <h1 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
        What&apos;s Your Coffee Personality?
      </h1>
      <p className="mx-auto mt-4 max-w-sm text-lg text-muted">
        Answer {questionCount} quick questions and we&apos;ll find the cup that&apos;s
        truly yours.
      </p>
      <button
        onClick={onStart}
        className="mt-8 w-full rounded-2xl bg-forest px-6 py-4 text-lg font-semibold text-cream shadow-md transition hover:-translate-y-0.5 hover:bg-forest-dark hover:shadow-lg sm:w-auto sm:px-10"
      >
        Start the quiz
      </button>
      <p className="mt-4 text-sm text-muted">Takes about a minute</p>
    </div>
  );
}
