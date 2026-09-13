import { useState, useEffect, useRef } from "react";
import {
  Form,
  useActionData,
  useNavigation,
  useSubmit,
  useLoaderData,
  Link,
} from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Send,
  AlertCircle,
} from "lucide-react";

import ChallengeProgress from "../../components/challenge/ChallengeProgress";
import ProblemStep from "../../components/challenge/ProblemStep";
import LocationStep from "../../components/challenge/LocationStep";
import ImpactStep from "../../components/challenge/ImpactStep";
import EvidenceStep from "../../components/challenge/EvidenceStep";
import ReviewStep from "../../components/challenge/ReviewStep";
import ChallengeSuccess from "../../components/challenge/ChallengeSuccess";
import CameraCapture from "./CameraCapture";

import { uploadMedia } from "../../utils/uploadMedia";
import "./ReportProblem.css";

const INITIAL_FORM_DATA = {
  title: "",
  description: "",
  domain: "",
  location: {
    latitude: null,
    longitude: null,
    state: "Jharkhand",
    district: "",
    block: "",
    village: "",
    ward: "",
    address: "",
    formattedAddress: "",
  },
  affectedPeople: null,
  affectedRange: "unknown",
  duration: "unknown",
  urgency: "normal",
  impactAreas: [],
  consent: false,
};

export default function ReportProblem() {
  const { currentUser } = useLoaderData() || {};
  const navigation = useNavigation();
  const actionData = useActionData();
  const submit = useSubmit();

  const [currentStep, setCurrentStep] = useState(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [media, setMedia] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [cameraMode, setCameraMode] = useState(null);
  const [stepErrors, setStepErrors] = useState({});
  const [uploadStatus, setUploadStatus] = useState(null);
  const [expectedSubmissionId, setExpectedSubmissionId] = useState(null);

  const mediaRef = useRef([]);
  useEffect(() => {
    mediaRef.current = media;
  }, [media]);

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      mediaRef.current.forEach((item) => {
        if (item.preview) {
          URL.revokeObjectURL(item.preview);
        }
      });
    };
  }, []);

  const isRouterSubmitting = navigation.state === "submitting";
  const isUploading = !!uploadStatus;
  const isSubmitting = isRouterSubmitting || isUploading;

  const showSuccess =
    actionData?.success &&
    actionData.submissionId === expectedSubmissionId;

  // Handle updates to problem details & impact
  const handleFormChange = (patch) => {
    setFormData((prev) => ({ ...prev, ...patch }));
    // Clear errors for modified keys
    if (Object.keys(patch).some((k) => stepErrors[k])) {
      setStepErrors((prev) => {
        const next = { ...prev };
        Object.keys(patch).forEach((k) => delete next[k]);
        return next;
      });
    }
  };

  // Handle updates to location
  const handleLocationChange = (locPatch) => {
    setFormData((prev) => ({
      ...prev,
      location: { ...prev.location, ...locPatch },
    }));
    setStepErrors((prev) => {
      const next = { ...prev };
      delete next.location;
      delete next.district;
      return next;
    });
  };

  // Step Validation logic
  const validateStep = (step) => {
    const errors = {};

    if (step === 1) {
      if (!formData.title || formData.title.trim().length < 3) {
        errors.title = "Please provide a clear title for this problem (at least 3 characters).";
      }
      if (!formData.description || formData.description.trim().length < 10) {
        errors.description = "Please describe the problem in a little more detail (at least 10 characters).";
      }
      if (formData.description && formData.description.trim().length > 500) {
        errors.description = "Please keep the description under 500 characters.";
      }
      if (!formData.domain) {
        errors.domain = "Please select the most relevant domain/category for this problem.";
      }
    } else if (step === 2) {
      if (
        typeof formData.location.latitude !== "number" ||
        typeof formData.location.longitude !== "number"
      ) {
        errors.location = "Please select where this problem is happening on the map or use GPS.";
      }
      if (!formData.location.district) {
        errors.district = "Please select the district where this problem is located.";
      }
    } else if (step === 3) {
      if (!formData.affectedRange) {
        errors.affectedRange = "Please choose an approximate number or range of affected people.";
      }
      if (!formData.duration) {
        errors.duration = "Please indicate approximately how long this has been happening.";
      }
      if (!formData.urgency) {
        errors.urgency = "Please indicate how urgently this issue needs attention.";
      }
    } else if (step === 5) {
      if (!formData.consent) {
        errors.consent = "Please confirm the citizen declaration checkbox before submitting.";
      }
    }

    setStepErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Advance to next step
  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      const next = currentStep + 1;
      setCurrentStep(next);
      setMaxVisitedStep((prev) => Math.max(prev, next));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Go back one step
  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Jump to specific step from review or stepper
  const handleJumpToStep = (stepNumber) => {
    setCurrentStep(stepNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Media additions / removals
  const handleMediaAdd = (item) => {
    setMedia((prev) => [...prev, item]);
  };

  const handleMediaRemove = (id) => {
    setMedia((prev) => {
      const target = prev.find((m) => m.id === id);
      if (target?.preview) {
        URL.revokeObjectURL(target.preview);
      }
      return prev.filter((m) => m.id !== id);
    });
  };

  // Document attachments
  const handleDocumentAdd = (doc) => {
    setDocuments((prev) => [...prev, doc]);
  };

  const handleDocumentRemove = (id) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  // Camera modal helpers
  const openCamera = (mode) => setCameraMode(mode);
  const closeCamera = () => setCameraMode(null);

  const handleCameraCapture = (captured) => {
    setMedia((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        file: captured.file,
        type: captured.type,
        preview: captured.preview,
      },
    ]);
  };

  // Final submission handler
  const handleSubmitChallenge = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validateStep(5)) {
      return;
    }

    try {
      // 1. Upload media files if any
      const uploadedMedia = [];
      if (media.length > 0) {
        for (let i = 0; i < media.length; i += 1) {
          setUploadStatus({
            current: i + 1,
            total: media.length,
            progress: 0,
          });

          const uploaded = await uploadMedia(media[i].file, (prog) => {
            setUploadStatus({
              current: i + 1,
              total: media.length,
              progress: prog,
            });
          });

          uploadedMedia.push(uploaded);
        }
      }

      setUploadStatus(null);

      // 2. Prepare structured report payload compatible with backend contract
      const fullAddress =
        formData.location.formattedAddress ||
        formData.location.address ||
        [
          formData.location.village && `Vill: ${formData.location.village}`,
          formData.location.block && `Block: ${formData.location.block}`,
          formData.location.district && `Dist: ${formData.location.district}`,
          "Jharkhand",
        ]
          .filter(Boolean)
          .join(", ");

      const reportPayload = {
        title: formData.title.trim(),
        domain: formData.domain,
        description: formData.description.trim(),
        location: {
          type: "Point",
          coordinates: [formData.location.longitude, formData.location.latitude],
          address: fullAddress,
        },
        media: uploadedMedia,
        impact: {
          affectedRange: formData.affectedRange || "unknown",
        },
        duration: formData.duration || "unknown",
        urgency: formData.urgency || "normal",
      };

      const actionFormData = new FormData();
      const submissionId = crypto.randomUUID();

      actionFormData.set("report", JSON.stringify(reportPayload));
      actionFormData.set("submissionId", submissionId);
      setExpectedSubmissionId(submissionId);

      submit(actionFormData, {
        method: "post",
        action: "/issues/new",
      });
    } catch (err) {
      console.error("Submission error:", err);
      setUploadStatus(null);
      setStepErrors({
        submit: "Failed to upload evidence files. Please check your network and try again.",
      });
    }
  };

  // Reset to submit another challenge
  const handleReportAnother = () => {
    mediaRef.current.forEach((m) => {
      if (m.preview) URL.revokeObjectURL(m.preview);
    });
    setFormData(INITIAL_FORM_DATA);
    setMedia([]);
    setDocuments([]);
    setCurrentStep(1);
    setMaxVisitedStep(1);
    setStepErrors({});
    setUploadStatus(null);
    setExpectedSubmissionId(null);
  };

  // Render Success Screen upon confirmed submission
  if (showSuccess && actionData?.success) {
    return (
      <main className="challenge-portal-page">
        <ChallengeSuccess
          reportId={actionData.reportId}
          onReportAnother={handleReportAnother}
        />
      </main>
    );
  }

  return (
    <main className="challenge-portal-page">
      {/* Editorial Civic Header */}
      <header className="challenge-header">
        <div className="header-top-row">
          <Link to="/" className="challenge-back-nav" aria-label="Go back">
            <ArrowLeft size={18} />
            <span>Portal Home</span>
          </Link>
          <span className="civic-header-tag">
            {currentUser?.name ? `Citizen: ${currentUser.name}` : "Jharkhand Civic Portal • जन समाधान"}
          </span>
        </div>

        <h1 className="challenge-page-title">Submit a Citizen Challenge</h1>
        <p className="challenge-page-desc">
          Report a real-world community problem in Jharkhand. Your submission connects directly to research institutions, technical solvers, and administrative departments.
        </p>
      </header>

      {/* Progress Stepper */}
      <ChallengeProgress
        currentStep={currentStep}
        onStepClick={handleJumpToStep}
        maxVisitedStep={maxVisitedStep}
      />

      {/* Action / Server Errors */}
      {actionData?.error && (
        <div className="challenge-alert challenge-alert-error" role="alert">
          <AlertCircle size={18} />
          <span>{actionData.error}</span>
        </div>
      )}

      {stepErrors.submit && (
        <div className="challenge-alert challenge-alert-error" role="alert">
          <AlertCircle size={18} />
          <span>{stepErrors.submit}</span>
        </div>
      )}

      {/* Main 5-Step Form */}
      <div className="challenge-form-wrapper">
        <Form
          method="post"
          className="challenge-main-form"
          onSubmit={handleSubmitChallenge}
        >
          {/* STEP 1: Problem Details */}
          {currentStep === 1 && (
            <ProblemStep
              formData={formData}
              onChange={handleFormChange}
              errors={stepErrors}
            />
          )}

          {/* STEP 2: Location */}
          {currentStep === 2 && (
            <LocationStep
              locationData={formData.location}
              onChange={handleLocationChange}
              errors={stepErrors}
            />
          )}

          {/* STEP 3: Impact */}
          {currentStep === 3 && (
            <ImpactStep
              formData={formData}
              onChange={handleFormChange}
              errors={stepErrors}
            />
          )}

          {/* STEP 4: Evidence */}
          {currentStep === 4 && (
            <EvidenceStep
              media={media}
              documents={documents}
              onMediaAdd={handleMediaAdd}
              onMediaRemove={handleMediaRemove}
              onDocumentAdd={handleDocumentAdd}
              onDocumentRemove={handleDocumentRemove}
              onOpenCamera={openCamera}
              isSubmitting={isSubmitting}
              error={stepErrors.media}
            />
          )}

          {/* STEP 5: Review & Consent */}
          {currentStep === 5 && (
            <ReviewStep
              formData={formData}
              media={media}
              documents={documents}
              onJumpToStep={handleJumpToStep}
              consent={formData.consent}
              onConsentChange={(val) => handleFormChange({ consent: val })}
              isSubmitting={isSubmitting}
              uploadStatus={uploadStatus}
              error={stepErrors.consent}
            />
          )}

          {/* Step Navigation Actions */}
          <div className="challenge-nav-bar">
            {currentStep > 1 && (
              <button
                type="button"
                className="step-btn-secondary"
                onClick={handlePrevStep}
                disabled={isSubmitting}
              >
                <ArrowLeft size={17} />
                <span>Back / पीछे</span>
              </button>
            )}

            <div className="nav-right-actions">
              {currentStep < 5 ? (
                <button
                  type="button"
                  className="step-btn-primary"
                  onClick={handleNextStep}
                  disabled={isSubmitting}
                >
                  <span>Continue / आगे बढ़ें</span>
                  <ArrowRight size={17} />
                </button>
              ) : (
                <button
                  type="submit"
                  className="step-btn-submit"
                  disabled={isSubmitting || !formData.consent}
                >
                  {isUploading ? (
                    <span>Uploading Evidence...</span>
                  ) : isRouterSubmitting ? (
                    <span>Submitting Challenge...</span>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Submit Challenge / चुनौती दर्ज करें</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </Form>
      </div>

      {/* Reusable Camera Modal (Photo & Video) */}
      {cameraMode && (
        <CameraCapture
          mode={cameraMode}
          onCapture={handleCameraCapture}
          onClose={closeCamera}
        />
      )}
    </main>
  );
}
