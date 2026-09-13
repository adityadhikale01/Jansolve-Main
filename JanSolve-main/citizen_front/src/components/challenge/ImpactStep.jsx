import {
  Users,
  Clock,
  Check,
} from "lucide-react";

const AFFECTED_RANGES = [
  { value: "just_me", label: "Just me", hindi: "सिर्फ मैं", approx: "1 person" },
  { value: "few", label: "A few people", hindi: "कुछ लोग", approx: "2–9 people" },
  { value: "10_50", label: "10–50", hindi: "10 से 50 लोग", approx: "Small neighborhood" },
  { value: "50_100", label: "50–100", hindi: "50 से 100 लोग", approx: "A full tola / lane" },
  { value: "100_plus", label: "100+", hindi: "100 से अधिक", approx: "Entire village / ward" },
  { value: "unknown", label: "I don't know", hindi: "पता नहीं", approx: "Approximate" },
];

const DURATION_OPTIONS = [
  { value: "today", label: "Today", hindi: "आज शुरू हुआ" },
  { value: "few_days", label: "A few days", hindi: "कुछ दिन से" },
  { value: "1_4_weeks", label: "1–4 weeks", hindi: "1 से 4 हफ़्ते" },
  { value: "more_than_month", label: "More than a month", hindi: "एक महीने से ज़्यादा" },
  { value: "unknown", label: "I don't know", hindi: "निश्चित नहीं" },
];

const SEVERITY_LEVELS = [
  {
    value: "normal",
    label: "Normal / सामान्य",
    description: "This problem can wait for some time without immediate damage.",
    badge: "Low Priority",
    variant: "severity-normal",
  },
  {
    value: "attention",
    label: "Attention / ध्यानाकर्षण",
    description: "This problem needs attention soon before it becomes worse.",
    badge: "Medium Priority",
    variant: "severity-attention",
  },
  {
    value: "urgent",
    label: "Urgent / अति आवश्यक",
    description: "This problem needs immediate attention due to safety, health, or livelihood threat.",
    badge: "High Priority",
    variant: "severity-urgent",
  },
];

const IMPACT_AREAS_LIST = [
  "Health",
  "Income",
  "Education",
  "Safety",
  "Environment",
  "Agriculture",
  "Access to services",
  "Infrastructure",
  "Daily life",
];

export default function ImpactStep({
  formData,
  onChange,
  errors = {},
}) {
  const handleRangeSelect = (rangeVal) => {
    onChange({ affectedRange: rangeVal });
  };

  const handleNumericAffectedChange = (e) => {
    const val = e.target.value;
    const num = val === "" ? null : parseInt(val, 10);
    onChange({ affectedPeople: Number.isNaN(num) ? null : num });
  };

  const handleDurationSelect = (durationVal) => {
    onChange({ duration: durationVal });
  };

  const handleUrgencySelect = (urgencyVal) => {
    onChange({ urgency: urgencyVal });
  };

  const toggleImpactArea = (area) => {
    const currentAreas = Array.isArray(formData.impactAreas)
      ? formData.impactAreas
      : [];
    const nextAreas = currentAreas.includes(area)
      ? currentAreas.filter((a) => a !== area)
      : [...currentAreas, area];
    onChange({ impactAreas: nextAreas });
  };

  return (
    <div className="challenge-step-section">
      <div className="challenge-step-header">
        <span className="step-badge">Step 3 of 5</span>
        <h2 className="step-main-heading">Community Impact / समस्या का प्रभाव</h2>
        <p className="step-sub-heading">
          Help us evaluate the scope and urgency of this challenge to allocate the right resources.
        </p>
      </div>

      {/* 1. Affected People */}
      <div className="form-group">
        <label className="form-label">
          How many people are affected? / कितने लोग प्रभावित हैं? <span className="required-star">*</span>
        </label>
        <p className="form-hint">
          An approximate estimate is okay. Select a range or enter an estimated number.
        </p>

        {/* Range Selection Pills */}
        <div className="impact-range-grid" role="radiogroup" aria-label="Affected range">
          {AFFECTED_RANGES.map((range) => {
            const isSelected = formData.affectedRange === range.value;
            return (
              <button
                key={range.value}
                type="button"
                className={`impact-range-card ${isSelected ? "is-selected" : ""}`}
                onClick={() => handleRangeSelect(range.value)}
                role="radio"
                aria-checked={isSelected}
              >
                <div className="range-card-header">
                  <strong>{range.label}</strong>
                  {isSelected && <Check size={14} className="check-icon" />}
                </div>
                <span className="range-hindi-text">{range.hindi}</span>
                <small className="range-approx-text">{range.approx}</small>
              </button>
            );
          })}
        </div>

        {/* Optional Numeric Count Input */}
        <div className="numeric-impact-wrapper">
          <label htmlFor="exact-count" className="numeric-label">
            <Users size={16} />
            <span>Or enter estimated number of people (optional):</span>
          </label>
          <input
            id="exact-count"
            type="number"
            min="1"
            max="1000000"
            className="form-input numeric-count-input"
            placeholder="e.g. 250"
            value={formData.affectedPeople || ""}
            onChange={handleNumericAffectedChange}
          />
        </div>

        {errors.affectedRange && (
          <span className="field-error-text">{errors.affectedRange}</span>
        )}
      </div>

      {/* 2. Duration */}
      <div className="form-group">
        <label className="form-label">
          How long has this problem been happening? / यह समस्या कब से है? <span className="required-star">*</span>
        </label>
        <p className="form-hint">
          Knowing the duration helps distinguish sudden emergencies from chronic issues.
        </p>

        <div className="duration-grid" role="radiogroup" aria-label="Duration of problem">
          {DURATION_OPTIONS.map((dur) => {
            const isSelected = formData.duration === dur.value;
            return (
              <button
                key={dur.value}
                type="button"
                className={`duration-card ${isSelected ? "is-selected" : ""}`}
                onClick={() => handleDurationSelect(dur.value)}
                role="radio"
                aria-checked={isSelected}
              >
                <Clock size={16} className="duration-icon" />
                <div className="duration-text-wrap">
                  <strong>{dur.label}</strong>
                  <span>{dur.hindi}</span>
                </div>
                {isSelected && <Check size={14} className="check-icon" />}
              </button>
            );
          })}
        </div>

        {errors.duration && (
          <span className="field-error-text">{errors.duration}</span>
        )}
      </div>

      {/* 3. Urgency / Severity */}
      <div className="form-group">
        <div className="urgency-header-row">
          <div>
            <label className="form-label">
              How urgent is this problem? / तात्कालिकता का स्तर <span className="required-star">*</span>
            </label>
            <p className="form-hint">
              This is your assessment as a citizen. The system validates priority using verified criteria.
            </p>
          </div>
        </div>

        <div className="severity-cards-grid" role="radiogroup" aria-label="Urgency level">
          {SEVERITY_LEVELS.map((sev) => {
            const isSelected = formData.urgency === sev.value;
            return (
              <button
                key={sev.value}
                type="button"
                className={`severity-card ${sev.variant} ${isSelected ? "is-selected" : ""}`}
                onClick={() => handleUrgencySelect(sev.value)}
                role="radio"
                aria-checked={isSelected}
              >
                <div className="severity-card-top">
                  <span className="severity-badge">{sev.badge}</span>
                  {isSelected && <Check size={16} strokeWidth={2.8} />}
                </div>
                <strong className="severity-title">{sev.label}</strong>
                <p className="severity-desc">{sev.description}</p>
              </button>
            );
          })}
        </div>

        {errors.urgency && (
          <span className="field-error-text">{errors.urgency}</span>
        )}
      </div>

      {/* 4. Optional Impact Areas */}
      <div className="form-group optional-impact-box">
        <label className="form-label">
          How is this problem affecting people? / प्रभावित क्षेत्र (Optional)
        </label>
        <p className="form-hint">
          Select any specific areas of daily life or livelihood affected:
        </p>

        <div className="impact-chips-wrap">
          {IMPACT_AREAS_LIST.map((area) => {
            const isChecked = (formData.impactAreas || []).includes(area);
            return (
              <button
                key={area}
                type="button"
                className={`impact-chip ${isChecked ? "is-checked" : ""}`}
                onClick={() => toggleImpactArea(area)}
              >
                {isChecked && <Check size={13} className="chip-check" />}
                <span>{area}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
