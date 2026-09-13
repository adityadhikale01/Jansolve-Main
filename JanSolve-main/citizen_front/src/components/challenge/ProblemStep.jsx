import VoiceInput from "./VoiceInput";
import DomainSelector from "./DomainSelector";

export default function ProblemStep({
  formData,
  onChange,
  errors = {},
}) {
  const handleTitleChange = (e) => {
    onChange({ title: e.target.value });
  };

  const handleDescriptionChange = (e) => {
    onChange({ description: e.target.value });
  };

  const handleVoiceTranscript = (newText) => {
    // Keep within 500 chars constraint if needed
    const trimmed = newText.slice(0, 500);
    onChange({ description: trimmed });
  };

  const handleDomainChange = (domainId) => {
    onChange({ domain: domainId });
  };

  const combinedTextForAi = `${formData.title || ""} ${formData.description || ""}`.trim();

  return (
    <div className="challenge-step-section">
      <div className="challenge-step-header">
        <span className="step-badge">Step 1 of 5</span>
        <h2 className="step-main-heading">What is happening? / क्या समस्या है?</h2>
        <p className="step-sub-heading">
          Tell us about a real problem affecting you or your community in Jharkhand.
        </p>
      </div>

      {/* 1. Problem Title */}
      <div className="form-group">
        <label htmlFor="challenge-title" className="form-label">
          Problem Title / समस्या का शीर्षक <span className="required-star">*</span>
        </label>
        <p className="form-hint">
          Give a simple, clear title in your own words.
        </p>
        <input
          id="challenge-title"
          name="title"
          type="text"
          className={`form-input ${errors.title ? "is-invalid" : ""}`}
          placeholder="e.g. Tomato crops are being affected by a spreading disease in our village"
          value={formData.title || ""}
          onChange={handleTitleChange}
          maxLength={150}
          required
        />
        <div className="field-meta">
          {errors.title ? (
            <span className="field-error-text">{errors.title}</span>
          ) : (
            <span className="field-tip">Clear title helps identify similar challenges.</span>
          )}
          <span className="char-counter">{(formData.title || "").length} / 150</span>
        </div>
      </div>

      {/* 2. Problem Description with Voice Input */}
      <div className="form-group">
        <label htmlFor="challenge-description" className="form-label">
          Describe the problem in your own words / समस्या का विवरण <span className="required-star">*</span>
        </label>
        <p className="form-hint">
          Tell us what is happening, where it is occurring, and how it is affecting local people.
        </p>

        {/* Voice Input Widget */}
        <VoiceInput
          onTranscriptReady={handleVoiceTranscript}
          currentDescription={formData.description || ""}
        />

        <textarea
          id="challenge-description"
          name="description"
          className={`form-textarea problem-textarea ${errors.description ? "is-invalid" : ""}`}
          rows={6}
          placeholder="Describe the problem in your own words. You can type here or use the microphone button above to speak in Hindi or English..."
          value={formData.description || ""}
          onChange={handleDescriptionChange}
          maxLength={500}
          required
        />
        <div className="field-meta">
          {errors.description ? (
            <span className="field-error-text">{errors.description}</span>
          ) : (
            <span className="field-tip">Minimum 10 characters. Speech-to-text appears here and can be edited.</span>
          )}
          <span className="char-counter">{(formData.description || "").length} / 500</span>
        </div>
      </div>

      {/* 3. Problem Domain Selection */}
      <div className="form-group">
        <DomainSelector
          value={formData.domain || ""}
          onChange={handleDomainChange}
          problemText={combinedTextForAi}
          error={errors.domain}
        />
      </div>
    </div>
  );
}
