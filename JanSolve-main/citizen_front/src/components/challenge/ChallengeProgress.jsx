import { Check } from "lucide-react";

const STEPS = [
  { step: 1, label: "Problem", title: "What is happening?" },
  { step: 2, label: "Location", title: "Where is it happening?" },
  { step: 3, label: "Impact", title: "Who is affected?" },
  { step: 4, label: "Evidence", title: "Can you show us?" },
  { step: 5, label: "Review", title: "Confirm & submit" },
];

export default function ChallengeProgress({ currentStep, onStepClick, maxVisitedStep = 1 }) {
  return (
    <nav className="challenge-progress-container" aria-label="Challenge submission progress">
      {/* Desktop Step Bar */}
      <ol className="challenge-progress-list">
        {STEPS.map((s, idx) => {
          const isCompleted = s.step < currentStep;
          const isCurrent = s.step === currentStep;
          const isClickable = s.step <= maxVisitedStep;

          return (
            <li
              key={s.step}
              className={`challenge-progress-item ${
                isCompleted ? "is-completed" : ""
              } ${isCurrent ? "is-current" : ""}`}
            >
              <button
                type="button"
                className="challenge-progress-button"
                onClick={() => isClickable && onStepClick(s.step)}
                disabled={!isClickable}
                aria-current={isCurrent ? "step" : undefined}
              >
                <span className="challenge-step-circle">
                  {isCompleted ? (
                    <Check size={16} strokeWidth={3} />
                  ) : (
                    <span>{s.step}</span>
                  )}
                </span>
                <span className="challenge-step-text">
                  <span className="challenge-step-num">Step {s.step}</span>
                  <strong className="challenge-step-name">{s.label}</strong>
                </span>
              </button>

              {idx < STEPS.length - 1 && (
                <div
                  className={`challenge-step-connector ${
                    s.step < currentStep ? "connector-filled" : ""
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>

      {/* Mobile Compact Progress */}
      <div className="challenge-progress-mobile">
        <div className="challenge-mobile-header">
          <span className="challenge-mobile-step-tag">
            Step {currentStep} of {STEPS.length}
          </span>
          <strong className="challenge-mobile-step-title">
            {STEPS[currentStep - 1]?.label}: {STEPS[currentStep - 1]?.title}
          </strong>
        </div>
        <div className="challenge-mobile-bar-track">
          <div
            className="challenge-mobile-bar-fill"
            style={{ width: `${((currentStep) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>
    </nav>
  );
}
