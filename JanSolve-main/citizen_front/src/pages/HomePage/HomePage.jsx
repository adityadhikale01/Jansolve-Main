import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldAlert,
  ArrowRight,
  Plus,
  Sparkles,
  MapPin,
  Users,
  CheckCircle2,
  Building2,
  Clock3,
  Calendar,
  AlertTriangle,
  ChevronRight,
  TrendingUp,
  FileCheck2,
  Layers,
  ArrowUpRight,
  Eye,
} from "lucide-react";
import "./HomePage.css";

/* Featured civic issues data for the landing showcase */
const FEATURED_ISSUES = [
  {
    id: "mp-001",
    title: "Severe Potholes & Surface Cracks on Dwarka Service Road",
    category: "Road Infrastructure",
    location: "Dwarka Circle, Nashik",
    status: "in_progress",
    statusLabel: "In Progress",
    urgency: "Urgent",
    reportsCount: 18,
    date: "Sep 3, 2026",
    image:
      "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80",
    description:
      "Multiple hazardous potholes affecting commercial bus movement and creating monsoon water accumulation risks.",
  },
  {
    id: "mp-002",
    title: "Monsoon Waterlogging & Silt Accumulation near Bus Stand",
    category: "Water & Drainage",
    location: "Nimani Bus Stand, Panchavati",
    status: "under_review",
    statusLabel: "Under Review",
    urgency: "Needs Attention",
    reportsCount: 14,
    date: "Sep 2, 2026",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
    description:
      "Stagnant rainwater backlog blocking pedestrian access to municipal bus platforms and shops.",
  },
  {
    id: "mp-005",
    title: "Unsegregated Waste Accumulation in Market Perimeter",
    category: "Sanitation & Waste",
    location: "Panchavati Market, Nashik",
    status: "submitted",
    statusLabel: "Submitted",
    urgency: "Needs Attention",
    reportsCount: 21,
    date: "Sep 2, 2026",
    image:
      "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=800&q=80",
    description:
      "Frequent solid waste spillover requiring automated route scheduling and additional bin placement.",
  },
];

const PLATFORM_STATS = [
  {
    icon: FileCheck2,
    value: "1,248+",
    label: "Problems Reported",
    detail: "Citizens actively participating across Maharashtra",
  },
  {
    icon: CheckCircle2,
    value: "891",
    label: "Problems Validated",
    detail: "71.4% verified by automated AI & civic engineers",
  },
  {
    icon: Building2,
    value: "32",
    label: "Partner Universities",
    detail: "Academic engineering teams prototyping solutions",
  },
  {
    icon: Users,
    value: "42,800+",
    label: "Citizens Impacted",
    detail: "Safer roads, cleaner water, and improved localities",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Report a Problem",
    description:
      "Citizens quickly pin the exact location, upload photo/video evidence, and describe the community challenge in seconds.",
    icon: Plus,
    badge: "Community Voice",
  },
  {
    step: "02",
    title: "AI Analyzes & Clusters",
    description:
      "Intelligent algorithms assess severity, eliminate duplicates, and consolidate related reports into actionable Master Problems.",
    icon: Sparkles,
    badge: "Civic Intelligence",
  },
  {
    step: "03",
    title: "Matched with Solution Network",
    description:
      "Challenges are assigned to municipal authorities, university engineering labs, and civic research teams for targeted intervention.",
    icon: Layers,
    badge: "Collaborative Action",
  },
  {
    step: "04",
    title: "Track Progress & Real Impact",
    description:
      "Transparent lifecycle updates keep citizens informed from initial review through verified resolution and community deployment.",
    icon: TrendingUp,
    badge: "Verified Resolution",
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="home-page">
      {/* ====================================================================
          HERO SECTION
          ==================================================================== */}
      <section className="home-hero">
        <div className="home-hero-bg-shapes">
          <div className="home-shape home-shape--1" />
          <div className="home-shape home-shape--2" />
        </div>

        <div className="home-hero-container">
          <div className="home-hero-content">
            <div className="home-hero-pill">
              <span className="home-hero-pill-badge">Next-Gen Civic Tech</span>
              <span className="home-hero-pill-text">
                Government & University Collaborative Platform
              </span>
            </div>

            <h1 className="home-hero-title">
              Empowering Citizens, <br />
              <span className="home-hero-title-accent">
                Solving Community Challenges
              </span>{" "}
              Together.
            </h1>

            <p className="home-hero-description">
              JanSolve bridges citizens, municipal administration, and academic
              innovation teams. Report local infrastructure, water, sanitation, and
              public safety issues with real-time AI tracking from report to resolution.
            </p>

            <div className="home-hero-actions">
              <Link to="/issues/new" className="home-btn home-btn--primary">
                <Plus size={19} strokeWidth={2.6} />
                <span>Report a Problem</span>
              </Link>

              <Link to="/nearby-issues" className="home-btn home-btn--secondary">
                <MapPin size={18} />
                <span>Explore Nearby Map</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Micro Trust Indicators */}
            <div className="home-hero-trust">
              <div className="home-trust-item">
                <CheckCircle2 size={16} className="text-success" />
                <span>100% Transparent Tracking</span>
              </div>
              <div className="home-trust-divider" />
              <div className="home-trust-item">
                <Sparkles size={16} className="text-accent" />
                <span>AI-Assisted Classification</span>
              </div>
              <div className="home-trust-divider" />
              <div className="home-trust-item">
                <Building2 size={16} className="text-primary" />
                <span>Academic Solution Network</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card / Mockup */}
          <div className="home-hero-visual">
            <div className="home-visual-card">
              <div className="home-visual-card-header">
                <div className="home-visual-badge">
                  <span className="home-pulse-dot" />
                  Live Civic Action Stream
                </div>
                <span className="home-visual-location">Nashik / Pune Region</span>
              </div>

              {/* Sample Issue Snapshot */}
              <div className="home-visual-item">
                <img
                  src="https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=600&q=80"
                  alt="Dwarka Road Potholes"
                  className="home-visual-img"
                />
                <div className="home-visual-item-info">
                  <div className="home-visual-item-tag">Road Infrastructure</div>
                  <h4>Dwarka Service Road Potholes</h4>
                  <div className="home-visual-meta">
                    <span>
                      <MapPin size={13} /> Dwarka Circle
                    </span>
                    <span className="home-visual-reports-count">
                      <Users size={13} /> 18 Citizen Reports
                    </span>
                  </div>
                </div>
              </div>

              {/* AI Pipeline Card Inside Visual */}
              <div className="home-visual-pipeline">
                <div className="home-pipeline-status">
                  <div className="home-pipeline-icon">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <strong>AI Analysis Complete</strong>
                    <p>Clustered with 3 related neighborhood reports</p>
                  </div>
                </div>
                <div className="home-pipeline-progress">
                  <div className="home-progress-bar">
                    <div className="home-progress-fill" style={{ width: "70%" }} />
                  </div>
                  <span className="home-progress-label">Action: Engineering Assigned</span>
                </div>
              </div>

              {/* Floating Stat Pill */}
              <div className="home-floating-badge">
                <TrendingUp size={16} />
                <div>
                  <strong>71.4%</strong>
                  <span>Resolution Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          PLATFORM IMPACT STATS SECTION
          ==================================================================== */}
      <section className="home-impact-section">
        <div className="home-container">
          <div className="home-section-header home-section-header--center">
            <span className="home-section-eyebrow">Real-World Scale</span>
            <h2 className="home-section-title">Measurable Community Impact</h2>
            <p className="home-section-desc">
              Every citizen submission drives civic awareness, priority allocation,
              and coordinated problem-solving across municipal authorities and colleges.
            </p>
          </div>

          <div className="home-impact-grid">
            {PLATFORM_STATS.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div className="home-impact-card" key={index}>
                  <div className="home-impact-icon-box">
                    <Icon size={24} />
                  </div>
                  <div className="home-impact-value">{stat.value}</div>
                  <h3 className="home-impact-label">{stat.label}</h3>
                  <p className="home-impact-detail">{stat.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          HOW IT WORKS SECTION
          ==================================================================== */}
      <section className="home-works-section">
        <div className="home-container">
          <div className="home-section-header home-section-header--center">
            <span className="home-section-eyebrow">System Architecture</span>
            <h2 className="home-section-title">How JanSolve Works</h2>
            <p className="home-section-desc">
              A seamless, transparent pipeline turning individual civic reports
              into verified, collaboratively engineered community solutions.
            </p>
          </div>

          <div className="home-works-grid">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div className="home-step-card" key={item.step}>
                  <div className="home-step-top">
                    <span className="home-step-num">{item.step}</span>
                    <span className="home-step-badge">{item.badge}</span>
                  </div>
                  <div className="home-step-icon-wrap">
                    <Icon size={26} />
                  </div>
                  <h3 className="home-step-title">{item.title}</h3>
                  <p className="home-step-desc">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          FEATURED CIVIC ISSUES SECTION
          ==================================================================== */}
      <section className="home-issues-section">
        <div className="home-container">
          <div className="home-issues-header-row">
            <div>
              <span className="home-section-eyebrow">Public Visibility</span>
              <h2 className="home-section-title">Active Community Issues</h2>
              <p className="home-section-desc">
                Real problems reported by verified citizens currently receiving
                attention from municipal bodies and academic research cells.
              </p>
            </div>
            <Link to="/nearby-issues" className="home-view-all-link">
              <span>View All on Map</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="home-issues-grid">
            {FEATURED_ISSUES.map((issue) => (
              <article className="home-issue-card" key={issue.id}>
                <div className="home-issue-media">
                  <img src={issue.image} alt={issue.title} />
                  <span className={`home-status-tag home-status-tag--${issue.status}`}>
                    {issue.statusLabel}
                  </span>
                </div>

                <div className="home-issue-body">
                  <div className="home-issue-top-row">
                    <span className="home-issue-category">{issue.category}</span>
                    <span className="home-issue-date">
                      <Calendar size={13} /> {issue.date}
                    </span>
                  </div>

                  <h3 className="home-issue-title">{issue.title}</h3>
                  <p className="home-issue-desc">{issue.description}</p>

                  <div className="home-issue-location">
                    <MapPin size={15} />
                    <span>{issue.location}</span>
                  </div>

                  <div className="home-issue-footer">
                    <div className="home-issue-reports-tag">
                      <Users size={14} />
                      <strong>{issue.reportsCount}</strong>
                      <span>citizen reports</span>
                    </div>

                    <Link
                      to="/nearby-issues"
                      className="home-issue-action-btn"
                      title="Inspect Issue"
                    >
                      <span>View</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          FINAL CALL TO ACTION
          ==================================================================== */}
      <section className="home-cta-section">
        <div className="home-container">
          <div className="home-cta-box">
            <div className="home-cta-content">
              <span className="home-cta-tag">Take Civic Action</span>
              <h2 className="home-cta-title">
                Notice an Unaddressed Issue in Your Neighborhood?
              </h2>
              <p className="home-cta-desc">
                Don't let potholes, broken drainage, waste piles, or streetlight
                hazards stay unnoticed. Submit a geolocated report in under 60 seconds
                and help your city improve.
              </p>
              <div className="home-cta-buttons">
                <Link to="/issues/new" className="home-btn home-btn--white">
                  <Plus size={19} strokeWidth={2.8} />
                  <span>Report an Issue Now</span>
                </Link>
                <Link to="/nearby-issues" className="home-btn home-btn--outline-white">
                  <MapPin size={18} />
                  <span>Check Nearby Reports</span>
                </Link>
              </div>
            </div>

            <div className="home-cta-decoration">
              <ShieldAlert size={140} strokeWidth={1} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
