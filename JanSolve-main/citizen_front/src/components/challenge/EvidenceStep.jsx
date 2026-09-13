import { useRef, useState } from "react";
import {
  Camera,
  Video,
  Upload,
  FileText,
  X,
  Plus,
  Image as ImageIcon,
  AlertCircle,
  FileSpreadsheet,
} from "lucide-react";
import { validateMedia } from "../../utils/validateMedia";

const MAX_IMAGES = 5;
const MAX_VIDEOS = 2;
const MAX_DOCUMENTS = 3;

export default function EvidenceStep({
  media = [],
  documents = [],
  onMediaAdd,
  onMediaRemove,
  onDocumentAdd,
  onDocumentRemove,
  onOpenCamera,
  isSubmitting = false,
  error = "",
}) {
  const photoInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const docInputRef = useRef(null);
  const [localError, setLocalError] = useState("");

  const imageItems = media.filter((m) => m.type === "image");
  const videoItems = media.filter((m) => m.type === "video");

  // Handle file picker selection for photos
  const handlePhotoFiles = (e) => {
    setLocalError("");
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (imageItems.length + files.length > MAX_IMAGES) {
      setLocalError(`You can upload a maximum of ${MAX_IMAGES} photos.`);
      e.target.value = "";
      return;
    }

    files.forEach((file) => {
      const validation = validateMedia(file);
      if (!validation.valid) {
        setLocalError(validation.message);
        return;
      }

      onMediaAdd({
        id: crypto.randomUUID(),
        file,
        type: "image",
        preview: URL.createObjectURL(file),
      });
    });

    e.target.value = "";
  };

  // Handle file picker selection for videos
  const handleVideoFiles = (e) => {
    setLocalError("");
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (videoItems.length + files.length > MAX_VIDEOS) {
      setLocalError(`You can upload a maximum of ${MAX_VIDEOS} videos.`);
      e.target.value = "";
      return;
    }

    files.forEach((file) => {
      const validation = validateMedia(file);
      if (!validation.valid) {
        setLocalError(validation.message);
        return;
      }

      onMediaAdd({
        id: crypto.randomUUID(),
        file,
        type: "video",
        preview: URL.createObjectURL(file),
      });
    });

    e.target.value = "";
  };

  // Handle document attachments (PDF, DOCX, XLS)
  const handleDocFiles = (e) => {
    setLocalError("");
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (documents.length + files.length > MAX_DOCUMENTS) {
      setLocalError(`You can attach a maximum of ${MAX_DOCUMENTS} reference documents.`);
      e.target.value = "";
      return;
    }

    files.forEach((file) => {
      if (file.size > 15 * 1024 * 1024) {
        setLocalError("Document must be smaller than 15 MB.");
        return;
      }

      onDocumentAdd({
        id: crypto.randomUUID(),
        file,
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + " MB",
        type: file.type,
      });
    });

    e.target.value = "";
  };

  return (
    <div className="challenge-step-section">
      <div className="challenge-step-header">
        <span className="step-badge">Step 4 of 5</span>
        <h2 className="step-main-heading">Can you show us the problem? / साक्ष्य और तस्वीरें</h2>
        <p className="step-sub-heading">
          Photos and videos help researchers, engineers, and government departments understand the ground reality.
        </p>
      </div>

      {(localError || error) && (
        <div className="field-error-text evidence-error-banner">
          <AlertCircle size={16} />
          <span>{localError || error}</span>
        </div>
      )}

      {/* Main Evidence Action Cards */}
      <div className="evidence-action-grid">
        {/* 1. Take Photo via Camera */}
        <button
          type="button"
          className="evidence-trigger-card"
          onClick={() => onOpenCamera("photo")}
          disabled={isSubmitting || imageItems.length >= MAX_IMAGES}
        >
          <div className="trigger-icon-wrap icon-photo">
            <Camera size={26} />
          </div>
          <strong className="trigger-title">Take Photo / फोटो खींचें</strong>
          <span className="trigger-subtitle">Use your camera directly</span>
          <span className="trigger-limit">{imageItems.length} / {MAX_IMAGES} photos</span>
        </button>

        {/* 2. Record Video via Camera */}
        <button
          type="button"
          className="evidence-trigger-card"
          onClick={() => onOpenCamera("video")}
          disabled={isSubmitting || videoItems.length >= MAX_VIDEOS}
        >
          <div className="trigger-icon-wrap icon-video">
            <Video size={26} />
          </div>
          <strong className="trigger-title">Record Video / वीडियो बनाएं</strong>
          <span className="trigger-subtitle">Record a short clip</span>
          <span className="trigger-limit">{videoItems.length} / {MAX_VIDEOS} videos</span>
        </button>

        {/* 3. Upload from Device */}
        <button
          type="button"
          className="evidence-trigger-card"
          onClick={() => photoInputRef.current?.click()}
          disabled={isSubmitting || imageItems.length >= MAX_IMAGES}
        >
          <div className="trigger-icon-wrap icon-upload">
            <Upload size={26} />
          </div>
          <strong className="trigger-title">Upload Photos / फोटो अपलोड</strong>
          <span className="trigger-subtitle">From gallery or files</span>
          <span className="trigger-limit">JPG, PNG, WebP (Max 10MB)</span>
        </button>
      </div>

      {/* Hidden File Inputs */}
      <input
        ref={photoInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        hidden
        onChange={handlePhotoFiles}
        disabled={isSubmitting}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/mp4,video/webm,video/quicktime"
        multiple
        hidden
        onChange={handleVideoFiles}
        disabled={isSubmitting}
      />
      <input
        ref={docInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.xls,.xlsx"
        multiple
        hidden
        onChange={handleDocFiles}
        disabled={isSubmitting}
      />

      {/* Previews of Captured / Uploaded Media */}
      {media.length > 0 && (
        <div className="media-preview-section">
          <h3 className="preview-heading">Attached Evidence ({media.length} items)</h3>
          <div className="media-preview-grid">
            {media.map((item) => (
              <div key={item.id} className="media-preview-card">
                {item.type === "image" ? (
                  <img src={item.preview} alt="Problem evidence thumbnail" />
                ) : (
                  <video src={item.preview} controls />
                )}

                <button
                  type="button"
                  className="media-remove-btn"
                  onClick={() => onMediaRemove(item.id)}
                  disabled={isSubmitting}
                  aria-label="Remove item"
                >
                  <X size={15} />
                </button>

                <div className="media-type-tag">
                  {item.type === "image" ? (
                    <>
                      <ImageIcon size={12} />
                      <span>Photo</span>
                    </>
                  ) : (
                    <>
                      <Video size={12} />
                      <span>Video</span>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Optional Documents Section */}
      <div className="documents-section">
        <div className="documents-header">
          <div>
            <h3 className="doc-section-title">Supporting Documents / दस्तावेज (Optional)</h3>
            <p className="doc-section-subtitle">
              Attach survey reports, Gram Sabha resolutions, water test reports, or letters (PDF, DOCX, XLSX).
            </p>
          </div>
          <button
            type="button"
            className="add-doc-btn"
            onClick={() => docInputRef.current?.click()}
            disabled={isSubmitting || documents.length >= MAX_DOCUMENTS}
          >
            <Plus size={15} />
            <span>Attach Document</span>
          </button>
        </div>

        {documents.length > 0 ? (
          <div className="doc-list">
            {documents.map((doc) => (
              <div key={doc.id} className="doc-item">
                <div className="doc-info">
                  {doc.name.endsWith(".xls") || doc.name.endsWith(".xlsx") ? (
                    <FileSpreadsheet size={20} className="doc-icon" />
                  ) : (
                    <FileText size={20} className="doc-icon" />
                  )}
                  <div>
                    <strong className="doc-name">{doc.name}</strong>
                    <span className="doc-size">{doc.size}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="doc-remove-btn"
                  onClick={() => onDocumentRemove(doc.id)}
                  disabled={isSubmitting}
                >
                  <X size={15} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="doc-empty-hint">
            <span>No documents attached. Photos and videos are sufficient for most reports.</span>
          </div>
        )}
      </div>
    </div>
  );
}
