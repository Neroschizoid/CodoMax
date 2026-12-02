import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { QRCodeCanvas } from "qrcode.react";
import "./styles.css";

// Demo-only directory. Add or edit certificate records in this array.
const CERTIFICATE_DIRECTORY = [
  {
    id: "CDM/CERT/404416",
    internName: "Rohan Kumar Gautam",
    track: "AI & ML",
    college: "G.L. Bajaj Institute of Technology and Management",
    organization: "Codomax Digital Solutions"
  },
  {
    id: "DEMO/CERT/100001",
    internName: "Aarav Sharma",
    track: "Web Development",
    college: "Demo Institute of Technology",
    organization: "Example Learning Studio"
  }
];

function App() {
  const [certificateId, setCertificateId] = useState("CDM/CERT/404416");
  const [searchedId, setSearchedId] = useState("CDM/CERT/404416");
  const [hasSearched, setHasSearched] = useState(true);
  const [showQr, setShowQr] = useState(false);

  const result = useMemo(() => {
    if (!hasSearched) return null;
    return CERTIFICATE_DIRECTORY.find(
      item => item.id.toLowerCase() === searchedId.trim().toLowerCase()
    ) || null;
  }, [searchedId, hasSearched]);

  function verify(event) {
    event.preventDefault();
    setSearchedId(certificateId);
    setHasSearched(true);
  }

  const pageUrl = typeof window !== "undefined" ? window.location.href : "";

  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Demo home">
          <span className="brand-name">codomax</span>
          <span className="brand-subtitle">Digital Solutions & Beyond</span>
        </a>
        <span className="menu-mark" aria-hidden="true">☰</span>
      </header>

      <section className="intro">
        <div className="eyebrow">Verification Registry</div>
        <h1>Verify Internship Certificate</h1>
        <p>
          Enter the unique certificate number (e.g. CDM/CERT/XXXXXX) to
          check whether it exists in this demo certificate directory.
        </p>
      </section>

      <section className="verify-panel">
        <form onSubmit={verify} className="verify-form">
          <label className="sr-only" htmlFor="certificate-id">Certificate number</label>
          <input
            id="certificate-id"
            value={certificateId}
            onChange={event => setCertificateId(event.target.value)}
            placeholder="CDM/CERT/XXXXXX"
            autoComplete="off"
          />
          <button type="submit">Verify Certificate</button>
        </form>

        {hasSearched && result && (
          <section className="result-card valid" aria-live="polite">
            <div className="status">
              <span className="shield" aria-hidden="true">✓</span>
              <div>
                <h2>Valid in Demo Directory</h2>
                <p>This certificate ID matches a record stored in this frontend demo.</p>
              </div>
            </div>
            <div className="rule" />
            <Info label="Intern name" value={result.internName} />
            <Info label="Internship track" value={result.track} />
            <Info label="College / University" value={result.college} />
            <Info label="Certificate ID" value={result.id} />
            <Info label="Organization" value={result.organization} />
          </section>
        )}

        {hasSearched && !result && (
          <section className="result-card invalid" aria-live="polite">
            <div className="status">
              <span className="shield" aria-hidden="true">!</span>
              <div>
                <h2>Certificate Not Found</h2>
                <p>No matching ID exists in this demo's local JavaScript directory.</p>
              </div>
            </div>
            <p className="searched">Searched ID: <strong>{searchedId || "(empty)"}</strong></p>
          </section>
        )}

        <div className="demo-note">
          <strong>DEMO ONLY</strong>
          <span>Frontend-only sample. This is not an official certificate verification service.</span>
        </div>
      </section>

      <section className="qr-section">
        <button className="qr-toggle" onClick={() => setShowQr(value => !value)}>
          {showQr ? "Hide page QR code" : "Show QR code for this page"}
        </button>
        {showQr && (
          <div className="qr-card">
            <QRCodeCanvas value={pageUrl} size={190} includeMargin />
            <p>Scan after deployment to open this page.</p>
            <small>{pageUrl}</small>
          </div>
        )}
      </section>

      <footer>Independent frontend demo · Records are stored in the page source</footer>
    </main>
  );
}

function Info({ label, value }) {
  return (
    <div className="info">
      <div className="info-label">{label}</div>
      <div className="info-value">{value}</div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
