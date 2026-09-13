import { useState } from "react";
import {
  Sprout,
  HeartPulse,
  GraduationCap,
  Droplets,
  Trees,
  Zap,
  Building2,
  Accessibility,
  Landmark,
  Briefcase,
  Sparkles,
  Check,
} from "lucide-react";
import { CIVIC_DOMAINS, suggestDomainFromText } from "../../utils/jharkhandData";

const DOMAIN_ICONS = {
  Sprout: Sprout,
  HeartPulse: HeartPulse,
  GraduationCap: GraduationCap,
  Droplets: Droplets,
  Trees: Trees,
  Zap: Zap,
  Building2: Building2,
  Accessibility: Accessibility,
  Landmark: Landmark,
  Briefcase: Briefcase,
};

export default function DomainSelector({
  value,
  onChange,
  problemText = "",
  error = "",
}) {
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [aiFeedback, setAiFeedback] = useState("");

  const handleAiSuggest = () => {
    if (!problemText || problemText.trim().length < 5) {
      setAiFeedback("Please enter a title or description first so AI can suggest a domain.");
      setAiSuggestion(null);
      return;
    }

    const suggestion = suggestDomainFromText(problemText);
    if (suggestion) {
      setAiSuggestion(suggestion);
      setAiFeedback(
        `AI suggests "${suggestion.domainName}" based on your problem details. You can click "Apply Suggestion" or choose any category.`
      );
    } else {
      setAiSuggestion(null);
      setAiFeedback(
        "AI could not determine a specific category from the current details. Please select the most relevant domain from the list below."
      );
    }
  };

  const applyAiSuggestion = () => {
    if (aiSuggestion) {
      onChange(aiSuggestion.domainId);
      setAiFeedback(`Selected "${aiSuggestion.domainName}".`);
    }
  };

  return (
    <div className="domain-selector-wrapper">
      <div className="domain-selector-header">
        <div>
          <label className="domain-main-label">
            Problem Domain / समस्या का क्षेत्र <span className="required-star">*</span>
          </label>
          <p className="domain-sub-label">
            Select the primary civic sector most relevant to this challenge.
          </p>
        </div>

        {/* AI Suggestion Button */}
        <button
          type="button"
          className="ai-suggest-btn"
          onClick={handleAiSuggest}
          title="Analyze title and description to suggest the best category"
        >
          <Sparkles size={16} />
          <span>Let AI suggest</span>
        </button>
      </div>

      {/* AI Suggestion Banner if triggered */}
      {aiFeedback && (
        <div className={`domain-ai-banner ${aiSuggestion ? "is-suggested" : "is-neutral"}`}>
          <Sparkles size={18} className="ai-banner-icon" />
          <div className="domain-ai-text">
            <span>{aiFeedback}</span>
            {aiSuggestion && value !== aiSuggestion.domainId && (
              <button
                type="button"
                className="ai-apply-action-btn"
                onClick={applyAiSuggestion}
              >
                Apply: {aiSuggestion.domainName}
              </button>
            )}
          </div>
        </div>
      )}

      {/* 10 Domains Grid */}
      <div className="domains-grid" role="radiogroup" aria-label="Problem Domain">
        {CIVIC_DOMAINS.map((domain) => {
          const IconComp = DOMAIN_ICONS[domain.iconName] || Sprout;
          const isSelected = value === domain.id;
          const isSuggested = aiSuggestion?.domainId === domain.id;

          return (
            <button
              key={domain.id}
              type="button"
              className={`domain-card ${isSelected ? "is-selected" : ""} ${
                isSuggested ? "is-ai-highlighted" : ""
              }`}
              onClick={() => onChange(domain.id)}
              role="radio"
              aria-checked={isSelected}
            >
              <div className="domain-card-icon-wrap">
                <IconComp size={22} strokeWidth={2.2} />
              </div>

              <div className="domain-card-info">
                <div className="domain-card-names">
                  <strong className="domain-card-title">{domain.name}</strong>
                  <span className="domain-card-hindi">{domain.hindiName}</span>
                </div>
                <p className="domain-card-desc">{domain.description}</p>
              </div>

              {isSelected && (
                <div className="domain-selected-badge" aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </div>
              )}

              {isSuggested && !isSelected && (
                <span className="domain-ai-tag">AI Pick</span>
              )}
            </button>
          );
        })}
      </div>

      {error && <span className="field-error-text">{error}</span>}
    </div>
  );
}
