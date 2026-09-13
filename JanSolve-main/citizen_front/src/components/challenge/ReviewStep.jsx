import {
  Edit3,
  MapPin,
  Users,
  Clock,
  AlertTriangle,
  Sparkles,
  Camera,
  Video,
  FileText,
} from "lucide-react";
import { CIVIC_DOMAINS } from "../../utils/jharkhandData";

export default function ReviewStep({
  formData,
  media = [],
  documents = [],
  onJumpToStep,
  consent,
  onConsentChange,
  isSubmitting,
  uploadStatus,
  error = "",
}) {
  const domainObj = CIVIC_DOMAINS.find((d) => d.id === formData.domain);
  const photoCount = media.filter((m) => m.type === "image").length;
  const videoCount = media.filter((m) => m.type === "video").length;

  const getUrgencyBadge = (urgency) => {
    switch (urgency) {
      case "urgent":
        return <span className="review-badge badge-urgent">Urgent / Immediate Attention</span>;
      case "attention":
        return <span className="review-badge badge-attention">Needs Attention Soon</span>;
      default:
        return <span className="review-badge badge-normal">Normal Assessment</span>;
    }
  };

  const getAffectedText = () => {
    if (formData.affectedPeople) {
      return `Approx. ${formData.affectedPeople} people (${formData.affectedRange || "community"})`;
    }
    const map = {
      just_me: "Just me (Individual)",
      few: "A few people (2–9)",
      "10_50": "10–50 people",
      "50_100": "50–100 people",
      "100_plus": "100+ people (Large community)",
      unknown: "Approximate / Unspecified",
    };
    return map[formData.affectedRange] || "Not specified";
  };

  const getDurationText = () => {
    const map = {
      today: "Started today",
      few_days: "A few days",
      "1_4_weeks": "1–4 weeks",
      more_than_month: "More than a month",
      unknown: "Duration not specified",
    };
    return map[formData.duration] || "Not specified";
  };

  return (
    <div className="challenge-step-section review-section">
      <div className="challenge-step-header">
        <span className="step-badge">Step 5 of 5</span>
        <h2 className="step-main-heading">Review Your Challenge / समीक्षा एवं पुष्टि</h2>
        <p className="step-sub-heading">
          Please review the details of your challenge before final submission to JANsolve.
        </p>
      </div>

      {error && (
        <div className="field-error-text review-error-alert">{error}</div>
      )}

      {/* Review Cards Grid */}
      <div className="review-cards-container">
        {/* Card 1: Problem Details */}
        <div className="review-summary-card">
          <div className="review-card-header">
            <span className="review-card-label">1. Problem Details / समस्या का विवरण</span>
            <button
              type="button"
              className="review-edit-btn"
              onClick={() => onJumpToStep(1)}
              disabled={isSubmitting}
            >
              <Edit3 size={15} />
              <span>Edit Problem</span>
            </button>
          </div>

          <div className="review-card-body">
            <h3 className="review-problem-title">{formData.title || "No title provided"}</h3>
            <p className="review-problem-desc">{formData.description || "No description provided"}</p>

            <div className="review-meta-row">
              <span className="review-meta-label">Domain:</span>
              <strong className="review-meta-val domain-badge">
                <Sparkles size={14} />
                {domainObj ? `${domainObj.name} (${domainObj.hindiName})` : formData.domain || "Not selected"}
              </strong>
            </div>
          </div>
        </div>

        {/* Card 2: Location Details */}
        <div className="review-summary-card">
          <div className="review-card-header">
            <span className="review-card-label">2. Location / स्थान का विवरण</span>
            <button
              type="button"
              className="review-edit-btn"
              onClick={() => onJumpToStep(2)}
              disabled={isSubmitting}
            >
              <Edit3 size={15} />
              <span>Edit Location</span>
            </button>
          </div>

          <div className="review-card-body">
            <div className="review-location-line">
              <MapPin size={18} className="review-icon-green" />
              <div>
                <strong>
                  {formData.location?.district || "District not specified"}, Jharkhand
                </strong>
                <p className="review-sub-text">
                  {[
                    formData.location?.village && `Village: ${formData.location.village}`,
                    formData.location?.ward && `Ward: ${formData.location.ward}`,
                    formData.location?.block && `Block: ${formData.location.block}`,
                    formData.location?.address && `Landmark: ${formData.location.address}`,
                  ]
                    .filter(Boolean)
                    .join(" • ") || "No specific village or landmark entered"}
                </p>
              </div>
            </div>

            {formData.location?.latitude && formData.location?.longitude && (
              <div className="review-coords-tag">
                GPS: {formData.location.latitude.toFixed(5)}° N, {formData.location.longitude.toFixed(5)}° E
              </div>
            )}
          </div>
        </div>

        {/* Card 3: Impact & Urgency */}
        <div className="review-summary-card">
          <div className="review-card-header">
            <span className="review-card-label">3. Impact & Urgency / प्रभाव एवं तात्कालिकता</span>
            <button
              type="button"
              className="review-edit-btn"
              onClick={() => onJumpToStep(3)}
              disabled={isSubmitting}
            >
              <Edit3 size={15} />
              <span>Edit Impact</span>
            </button>
          </div>

          <div className="review-card-body review-impact-grid">
            <div className="review-impact-item">
              <Users size={16} className="review-icon-accent" />
              <div>
                <small>People Affected</small>
                <strong>{getAffectedText()}</strong>
              </div>
            </div>

            <div className="review-impact-item">
              <Clock size={16} className="review-icon-accent" />
              <div>
                <small>Duration</small>
                <strong>{getDurationText()}</strong>
              </div>
            </div>

            <div className="review-impact-item full-width">
              <AlertTriangle size={16} className="review-icon-accent" />
              <div>
                <small>Urgency Assessment</small>
                <div>{getUrgencyBadge(formData.urgency)}</div>
              </div>
            </div>

            {Array.isArray(formData.impactAreas) && formData.impactAreas.length > 0 && (
              <div className="review-impact-item full-width">
                <small>Affected Areas:</small>
                <div className="review-chips">
                  {formData.impactAreas.map((area) => (
                    <span key={area} className="review-chip">{area}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Card 4: Evidence Summary */}
        <div className="review-summary-card">
          <div className="review-card-header">
            <span className="review-card-label">4. Evidence / साक्ष्य</span>
            <button
              type="button"
              className="review-edit-btn"
              onClick={() => onJumpToStep(4)}
              disabled={isSubmitting}
            >
              <Edit3 size={15} />
              <span>Edit Evidence</span>
            </button>
          </div>

          <div className="review-card-body">
            <div className="review-evidence-stats">
              <span className="evidence-stat-badge">
                <Camera size={14} />
                <strong>{photoCount}</strong> Photos
              </span>
              <span className="evidence-stat-badge">
                <Video size={14} />
                <strong>{videoCount}</strong> Videos
              </span>
              <span className="evidence-stat-badge">
                <FileText size={14} />
                <strong>{documents.length}</strong> Documents
              </span>
            </div>

            {media.length > 0 && (
              <div className="review-media-strip">
                {media.map((item) => (
                  <div key={item.id} className="review-thumb-wrap">
                    {item.type === "image" ? (
                      <img src={item.preview} alt="Evidence thumbnail" />
                    ) : (
                      <div className="video-placeholder">
                        <Video size={16} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Citizen Consent & Confirmation */}
      <div className="consent-container">
        <label className="consent-label" htmlFor="consent-checkbox">
          <input
            id="consent-checkbox"
            type="checkbox"
            className="consent-checkbox"
            checked={consent}
            onChange={(e) => onConsentChange(e.target.checked)}
            disabled={isSubmitting}
          />
          <div className="consent-text">
            <strong>Citizen Declaration / नागरिक घोषणा</strong>
            <p>
              I confirm that this problem report is truthful and accurately represents the situation in my community.
              I understand that submitting false or misleading information undermines civic trust.
            </p>
          </div>
        </label>
      </div>

      {/* Upload Progress Bar if submitting */}
      {uploadStatus && (
        <div className="submission-upload-progress">
          <div className="progress-text-row">
            <span>Uploading evidence {uploadStatus.current} of {uploadStatus.total}...</span>
            <span>{uploadStatus.progress ? `${uploadStatus.progress}%` : "In progress"}</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${
                  ((uploadStatus.current - 1 + (uploadStatus.progress || 0) / 100) /
                    uploadStatus.total) *
                  100
                }%`,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
