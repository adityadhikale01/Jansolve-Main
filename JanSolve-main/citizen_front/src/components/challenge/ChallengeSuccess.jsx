import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Cpu,
  GraduationCap,
  Sparkles,
  ArrowRight,
  PlusCircle,
  ShieldCheck,
} from "lucide-react";

export default function ChallengeSuccess({
  reportId,
  onReportAnother,
}) {
  // Format formatted challenge ID like JH-XXXXXX
  const formattedId = reportId
    ? `JH-${String(reportId).slice(-6).toUpperCase()}`
    : "JH-CONFIRMED";

  return (
    <div className="challenge-success-card">
      <div className="success-hero">
        <div className="success-icon-badge">
          <CheckCircle2 size={44} strokeWidth={2.4} />
        </div>
        <span className="success-kicker">Submitted to Government & Collaboration Network</span>
        <h1 className="success-title">Challenge Submitted Successfully!</h1>
        <p className="success-subtitle">
          Thank you for bringing this problem to our attention. Your voice contributes directly to solving real-world challenges across Jharkhand.
        </p>

        <div className="challenge-id-banner">
          <span className="challenge-id-label">Official Challenge Tracking ID</span>
          <strong className="challenge-id-code">{formattedId}</strong>
          <small className="challenge-id-sub">Save this ID for reference and follow-up</small>
        </div>
      </div>

      {/* 4-Step Processing Roadmap */}
      <div className="success-pipeline-section">
        <h2 className="pipeline-title">What happens next? / आगे की प्रक्रिया</h2>
        <div className="pipeline-grid">
          <div className="pipeline-step-card">
            <div className="pipeline-step-num">1</div>
            <div className="pipeline-step-icon">
              <ShieldCheck size={20} />
            </div>
            <strong>Validation & Review</strong>
            <p>Civic officers and local administration verify the challenge details and location legitimacy.</p>
          </div>

          <div className="pipeline-step-card">
            <div className="pipeline-step-num">2</div>
            <div className="pipeline-step-icon">
              <Cpu size={20} />
            </div>
            <strong>AI Matching & Duplicates</strong>
            <p>JANsolve AI identifies similar reports across the district to detect recurring community patterns.</p>
          </div>

          <div className="pipeline-step-card">
            <div className="pipeline-step-num">3</div>
            <div className="pipeline-step-icon">
              <GraduationCap size={20} />
            </div>
            <strong>HEI & Startup Matching</strong>
            <p>Engineers, universities, and innovation hubs are invited to design targeted technical solutions.</p>
          </div>

          <div className="pipeline-step-card">
            <div className="pipeline-step-num">4</div>
            <div className="pipeline-step-icon">
              <Sparkles size={20} />
            </div>
            <strong>Deployment & Tracking</strong>
            <p>You will receive live status updates in your citizen dashboard as actions are executed on the ground.</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="success-actions-bar">
        <Link
          to={reportId ? `/my-reports/${reportId}` : "/my-reports"}
          className="success-btn-primary"
        >
          <span>View My Challenge Status</span>
          <ArrowRight size={18} />
        </Link>

        <button
          type="button"
          className="success-btn-secondary"
          onClick={onReportAnother}
        >
          <PlusCircle size={18} />
          <span>Submit Another Challenge</span>
        </button>
      </div>
    </div>
  );
}
