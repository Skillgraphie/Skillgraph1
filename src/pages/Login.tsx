import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./Login.module.css";
import buttons from "../components/Buttons.module.css";
import { LinkedInIcon } from "../components/LinkedInIcon";
import { GoogleIcon } from "../components/GoogleIcon";
import { useAuth } from "../auth/AuthContext";
import logo from "../assets/logo.png";

const PERSONAL_EMAIL_DOMAINS = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "aol.com"];

export function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [workEmail, setWorkEmail] = useState("");
  const [workEmailError, setWorkEmailError] = useState("");

  const [demoEmail, setDemoEmail] = useState("");
  const [demoPassword, setDemoPassword] = useState("");
  const [demoError, setDemoError] = useState("");

  const handleWorkEmailSubmit = (e: FormEvent) => {
    const domain = workEmail.split("@")[1]?.toLowerCase();
    if (!domain || PERSONAL_EMAIL_DOMAINS.includes(domain)) {
      e.preventDefault();
      setWorkEmailError("Please use your business email address, not a personal one.");
    } else {
      setWorkEmailError("");
    }
  };

  const handleDemoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ok = login(demoEmail, demoPassword);
    if (ok) {
      navigate("/profile");
    } else {
      setDemoError("That email/password combination isn't recognized.");
    }
  };

  return (
    <div className={styles.page}>
      <Link to="/">
        <img src={logo} alt="SkillGraph" className={styles.logo} />
      </Link>

      <div className={styles.card}>
        <h1 className={styles.heading}>Log in to SkillGraph</h1>
        <p className={styles.sub}>Verified profiles only — we use LinkedIn to keep the map real.</p>

        <div className={styles.providerCol}>
          <a href="/auth/linkedin" className={`${buttons.btn} ${buttons.primary} ${styles.providerBtn}`}>
            <LinkedInIcon />
            Continue with LinkedIn
          </a>
          <a href="/auth/google" className={`${buttons.btn} ${buttons.ghost} ${styles.providerBtn}`}>
            <GoogleIcon />
            Continue with Google
          </a>
        </div>

        <div className={styles.divider}>or use a work email</div>

        <form action="/auth/email" method="get" onSubmit={handleWorkEmailSubmit}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="work-email">
              Business email
            </label>
            <input
              id="work-email"
              name="email"
              type="email"
              placeholder="you@company.com"
              className={styles.input}
              value={workEmail}
              onChange={(e) => setWorkEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className={`${buttons.btn} ${buttons.ghost} ${styles.submitBtn}`}>
            Send sign-in link
          </button>
          {workEmailError && <p className={styles.error}>{workEmailError}</p>}
        </form>

        <div className={styles.divider}>team demo access</div>

        <form onSubmit={handleDemoSubmit}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="demo-email">
              Email
            </label>
            <input
              id="demo-email"
              type="text"
              className={styles.input}
              value={demoEmail}
              onChange={(e) => setDemoEmail(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="demo-password">
              Password
            </label>
            <input
              id="demo-password"
              type="password"
              className={styles.input}
              value={demoPassword}
              onChange={(e) => setDemoPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className={`${buttons.btn} ${buttons.primary} ${styles.submitBtn}`}>
            Log in
          </button>
          {demoError && <p className={styles.error}>{demoError}</p>}
        </form>

        <div className={styles.demoHint}>
          Internal review only — <strong>team@skillgraph.dev</strong> / <strong>SkillGraph2026!</strong>
        </div>

        <Link to="/" className={styles.backLink}>
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
