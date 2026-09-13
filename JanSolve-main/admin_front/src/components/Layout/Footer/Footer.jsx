import "./Footer.css";
import { ShieldCheck, Database, Server, Activity } from "lucide-react";

function Footer() {
  return (
    <footer className="admin-footer">
      <div className="admin-footer-inner">
        <div className="admin-footer-left">
          <div className="admin-footer-brand">
            <ShieldCheck size={16} className="admin-footer-shield" />
            <span>JanSolve Civic Technology Operations Center</span>
          </div>
          <span className="admin-footer-divider">•</span>
          <span className="admin-footer-tagline">
            Government of Maharashtra Civic Innovation Platform
          </span>
        </div>

        <div className="admin-footer-status">
          <div className="admin-footer-metric">
            <Server size={14} />
            <span>API: <strong>Healthy</strong></span>
          </div>
          <div className="admin-footer-metric">
            <Database size={14} />
            <span>Cluster: <strong>Connected</strong></span>
          </div>
          <div className="admin-footer-metric">
            <Activity size={14} />
            <span>Latency: <strong>24ms</strong></span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
