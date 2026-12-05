import type { PersonalityId, Question as QuestionType } from "../quiz-data";

type Props = {
  question: QuestionType;
  index: number;
  total: number;
  onAnswer: (personality: PersonalityId) => void;
};

export default function Question({ question, index, total, onAnswer }: Props) {
  const progress = ((index + 1) / total) * 100;

  return (
    <div key={index} className="fade-in">
      <p className="mb-2 text-sm text-muted">
        Question {index + 1} of {total}
      </p>
      <div
        className="mb-7 h-1.5 overflow-hidden rounded-full bg-sand"
        role="progressbar"
        aria-valuenow={index + 1}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-coffee to-forest transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2 className="mb-7 font-serif text-2xl font-semibold leading-snug sm:text-3xl">
        {question.question}
      </h2>

      <div className="flex flex-col gap-3">
        {question.answers.map((answer) => (
          <button
            key={answer.text}
            onClick={() => onAnswer(answer.personality)}
            className="w-full rounded-2xl border-[1.5px] border-tan bg-latte px-5 py-4 text-left text-base font-semibold transition hover:border-coffee hover:bg-latte-dark hover:shadow-[0_4px_14px_rgba(160,100,58,0.15)] active:scale-[0.99]"
          >
            {answer.text}
          </button>
        ))}
      </div>
    </div>
  );
}
