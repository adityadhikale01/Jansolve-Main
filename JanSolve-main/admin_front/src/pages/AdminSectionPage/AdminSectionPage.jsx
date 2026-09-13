import {
  Building2,
  GraduationCap,
  Users,
  Award,
  TrendingUp,
  BarChart3,
  PieChart,
  Activity,
  ClipboardList,
  CheckCircle2,
  Clock,
  FolderKanban,
  Sliders,
  Shield,
  Bell,
  Sparkles,
} from "lucide-react";
import "./AdminSectionPage.css";

const sectionData = {
  universities: {
    stats: [
      { label: "Partner Institutions", value: "34", icon: Building2, change: "+4 this quarter" },
      { label: "Active Student Teams", value: "128", icon: Users, change: "820+ engineers" },
      { label: "Solutions Delivered", value: "45", icon: Award, change: "92% implementation rate" },
    ],
    items: [
      {
        name: "COEP Technological University",
        location: "Pune, Maharashtra",
        tier: "Premier Research Partner",
        specialty: "Civil & Environmental Engineering",
        activeProjects: 6,
        solved: 18,
      },
      {
        name: "VJTI Mumbai",
        location: "Mumbai, Maharashtra",
        tier: "Urban Infrastructure Hub",
        specialty: "Smart Mobility & Transit Data",
        activeProjects: 5,
        solved: 14,
      },
      {
        name: "VNIT Nagpur",
        location: "Nagpur, Maharashtra",
        tier: "Regional Innovation Node",
        specialty: "Water Resource Management",
        activeProjects: 4,
        solved: 9,
      },
      {
        name: "Government College of Engineering, Aurangabad",
        location: "Chhatrapati Sambhajinagar",
        tier: "Civic Automation Lab",
        specialty: "Municipal Solid Waste Analytics",
        activeProjects: 3,
        solved: 4,
      },
    ],
  },
  analytics: {
    stats: [
      { label: "Monthly Resolution Velocity", value: "4.2 days", icon: TrendingUp, change: "-18% response time" },
      { label: "Civic Participation Rate", value: "94.8%", icon: Activity, change: "+12.4% MoM" },
      { label: "AI Classification Accuracy", value: "98.2%", icon: Sparkles, change: "NLP cluster model v2.4" },
    ],
    items: [
      {
        name: "Nashik Municipal Corporation",
        metric: "88% Problem Resolution",
        desc: "Pothole remediation and drainage clearing turnaround reduced from 7 days to 48 hours.",
      },
      {
        name: "Pune Urban Agglomeration",
        metric: "92% Accuracy in Duplicate Detection",
        desc: "Automated geofence deduplication saved 340+ administrative review hours.",
      },
      {
        name: "Chhatrapati Sambhajinagar MIDC",
        metric: "100% Water Pipeline Leak Detection",
        desc: "Citizen acoustic sensor reports successfully dispatched to emergency response teams.",
      },
    ],
  },
  assignments: {
    stats: [
      { label: "Open Dispatches", value: "23", icon: ClipboardList, change: "8 high urgency" },
      { label: "Assigned To Universities", value: "14", icon: GraduationCap, change: "Capstone challenges" },
      { label: "Resolved This Week", value: "31", icon: CheckCircle2, change: "Ahead of SLA" },
    ],
    items: [
      {
        name: "Task #AS-4091: Rajiv Gandhi Bhavan Drainage Overflow",
        assignedTo: "COEP Hydrology Lab",
        status: "Field Investigation",
        sla: "Remaining: 34h",
      },
      {
        name: "Task #AS-4088: College Road Traffic Signal Desynchronization",
        assignedTo: "VJTI Transit Intelligence Group",
        status: "Simulation Pending",
        sla: "Remaining: 18h",
      },
      {
        name: "Task #AS-4082: Panchavati Karanja Waste Segregation Audit",
        assignedTo: "Nashik Civic Engineering Cell",
        status: "In Progress",
        sla: "Remaining: 48h",
      },
    ],
  },
  projects: {
    stats: [
      { label: "Active Prototypes", value: "19", icon: FolderKanban, change: "Across 6 districts" },
      { label: "Pilot Implementations", value: "8", icon: Award, change: "3 moving to state rollout" },
      { label: "Municipal Sponsorships", value: "₹42.5 L", icon: TrendingUp, change: "Government funded" },
    ],
    items: [
      {
        name: "Project Jal-Drishti: Nashik Real-time Drainage Telemetry",
        lead: "Prof. S. Kulkarni & Team",
        progress: "82% Complete",
        status: "Field Pilot",
      },
      {
        name: "Project Marg-Darshak: Automated AI Pothole Scanner",
        lead: "Dr. R. Sharma & Team",
        progress: "64% Complete",
        status: "Prototype v2",
      },
      {
        name: "Project Swachh-Net: Autonomous Bin Capacity Alerting",
        lead: "Prof. P. Deshmukh & Team",
        progress: "95% Complete",
        status: "Deployment Ready",
      },
    ],
  },
  settings: {
    stats: [
      { label: "Security Level", value: "Govt Tier-3", icon: Shield, change: "Encrypted at rest" },
      { label: "Notification Channels", value: "SMS + Email", icon: Bell, change: "Active alerts" },
      { label: "Configuration State", value: "Synced", icon: Sliders, change: "Last backup 1h ago" },
    ],
    items: [
      {
        name: "Platform Geofence & Boundary Limits",
        desc: "Municipal boundary shapefiles for Nashik, Pune, Mumbai, and Nagpur divisions.",
      },
      {
        name: "AI Auto-Triage & Clustering Thresholds",
        desc: "Confidence score limit set to 0.85 for automatic master problem clustering.",
      },
      {
        name: "Data Retention & Compliance Logs",
        desc: "Digital Personal Data Protection Act (DPDPA 2023) compliant retention logs.",
      },
    ],
  },
};

const pageCopy = {
  dashboard: {
    title: "Dashboard",
    eyebrow: "Overview",
    description: "Monitor reports, assignments, and platform activity from one place.",
  },
  reports: {
    title: "Reports",
    eyebrow: "Problem Management",
    description: "Review citizen reports and track their current resolution status.",
  },
  "master-problems": {
    title: "Master Problems",
    eyebrow: "Problem Management",
    description: "Group related reports into larger master problems for coordinated work.",
  },
  universities: {
    title: "Universities",
    eyebrow: "Innovation Network",
    description: "Manage university research partners and engineering teams connected to JanSolve.",
  },
  assignments: {
    title: "Assignments",
    eyebrow: "Innovation Network",
    description: "Dispatch validated master problems to university squads and municipal departments.",
  },
  projects: {
    title: "Projects",
    eyebrow: "Innovation Network",
    description: "Track engineering prototypes, pilot tests, and deployed civic innovations.",
  },
  analytics: {
    title: "Analytics",
    eyebrow: "Insights",
    description: "Explore civic resolution velocity, geographic hot spots, and AI model performance.",
  },
  settings: {
    title: "Settings",
    eyebrow: "Admin",
    description: "Configure administrative controls, clustering thresholds, and security parameters.",
  },
};

export default function AdminSectionPage({ section }) {
  const content = pageCopy[section] ?? pageCopy.dashboard;
  const details = sectionData[section];

  return (
    <div className="admin-section-page">
      <div className="admin-section-header">
        <span className="admin-section-eyebrow">{content.eyebrow}</span>
        <h1>{content.title}</h1>
        <p>{content.description}</p>
      </div>

      {details?.stats && (
        <div className="admin-section-stats">
          {details.stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div className="admin-section-stat-card" key={i}>
                <div className="admin-section-stat-top">
                  <span className="admin-section-stat-label">{stat.label}</span>
                  <div className="admin-section-stat-icon">
                    <Icon size={18} />
                  </div>
                </div>
                <div className="admin-section-stat-value">{stat.value}</div>
                <div className="admin-section-stat-change">{stat.change}</div>
              </div>
            );
          })}
        </div>
      )}

      {details?.items && (
        <div className="admin-section-content-grid">
          {details.items.map((item, index) => (
            <div className="admin-section-card" key={index}>
              <div className="admin-section-card-header">
                <h3>{item.name}</h3>
                {item.tier && <span className="admin-section-tag">{item.tier}</span>}
                {item.status && <span className="admin-section-badge">{item.status}</span>}
                {item.metric && <span className="admin-section-metric-badge">{item.metric}</span>}
              </div>

              {item.location && (
                <p className="admin-section-subtext">📍 {item.location}</p>
              )}
              {item.specialty && (
                <p className="admin-section-body">Focus: <strong>{item.specialty}</strong></p>
              )}
              {item.desc && (
                <p className="admin-section-body">{item.desc}</p>
              )}
              {item.lead && (
                <p className="admin-section-subtext">Lead: {item.lead}</p>
              )}

              <div className="admin-section-card-footer">
                {item.activeProjects !== undefined && (
                  <span className="admin-section-footer-pill">
                    {item.activeProjects} active projects • {item.solved} solved
                  </span>
                )}
                {item.sla && (
                  <span className="admin-section-sla">{item.sla}</span>
                )}
                {item.progress && (
                  <span className="admin-section-progress">{item.progress}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
