import { useState, useEffect } from "react";

export default function EmailPopup({ isOpen, onClose }) {
  const [result, setResult] = useState("");
  const [isSending, setIsSending] = useState(false);
    const [honeypot, setHoneypot] = useState("");
  const [formLoadedAt, setFormLoadedAt] = useState(() => Date.now());

  useEffect(() => {
    if (isOpen) {
      setFormLoadedAt(Date.now());
      setHoneypot("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
        if (honeypot.trim() !== "" || Date.now() - formLoadedAt < 2000) return;

    setIsSending(true);
    setResult("Sending email...");

    const formData = new FormData(e.target);
    formData.append("access_key", "cbd4da50-cf8f-48da-9506-7be3c0a50e19");
    formData.append("from_name", "Parcelith Capital Group Website");

    try {
      fetch("https://script.google.com/macros/s/AKfycbxayWLEucH35oycOKHtWEDW_XFcJvvTcmuwXuzDdWwwnOoLBAr9veEYmyWplRLE0UMD/exec", {
        method: "POST",
        mode: "no-cors",
        body: formData,
      }).catch(() => {});

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setResult("Message sent!");
        e.target.reset();
        setTimeout(() => {
          setResult("");
          onClose();
        }, 1800);
      } else {
        setResult(data.message || "Failed to send.");
      }
    } catch {
      setResult("Network error. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div style={styles.backdrop} onClick={onClose}>
      <div style={styles.window} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <span style={styles.headerTitle}>New Message</span>
          <button style={styles.closeBtn} onClick={onClose} aria-label="Close">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input type="checkbox" name="botcheck" style={{ display: "none" }} />
                    <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
            <label htmlFor="popup_company_url">Company Website</label>
            <input
              type="text"
              id="popup_company_url"
              name="company_url"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div style={styles.fieldRow}>
            <span style={styles.label}>To:</span>
            <span style={styles.recipientChip}>Parcelith Capital Group</span>
          </div>

          <div style={styles.fieldRow}>
            <label style={styles.label}>Name:</label>
            <input
              type="text"
              name="name"
              placeholder="Your full name"
              required
              style={styles.inlineInput}
            />
          </div>

          <div style={styles.fieldRow}>
            <label style={styles.label}>From:</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              required
              style={styles.inlineInput}
            />
          </div>

          <div style={styles.fieldRow}>
            <label style={styles.label}>Subject:</label>
            <input
              type="text"
              name="subject"
              defaultValue="Starting a Conversation"
              required
              style={styles.inlineInput}
            />
          </div>

          <textarea
            name="message"
            placeholder="Write your message here..."
            rows="6"
            required
            style={styles.textarea}
          />

          <div style={styles.footer}>

<button className="pill-cta-btn-submit" type="submit" disabled={isSending}>
  <span>{isSending ? "Sending..." : "Send Email"}</span>
  <span className="pill-cta-icon">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  </span>
</button>

            {result && <span style={styles.status}>{result}</span>}
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0, 0, 0, 0.55)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
    padding: "16px",
  },
  window: {
    width: "100%",
    maxWidth: "520px",
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.25)",
    fontFamily: "system-ui, -apple-system, sans-serif",
    color: "#1f2937",
  },
  header: {
    backgroundColor: "#11382f",
    color: "#ffffff",
    padding: "12px 16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: "14px",
    fontWeight: "600",
  },
  closeBtn: {
    background: "none",
    border: "none",
    color: "#d1d5db",
    fontSize: "22px",
    lineHeight: 1,
    cursor: "pointer",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  fieldRow: {
    display: "flex",
    alignItems: "center",
    padding: "10px 16px",
    borderBottom: "1px solid #e5e7eb",
    gap: "8px",
  },
  label: {
    fontSize: "13px",
    color: "#6b7280",
    minWidth: "52px",
  },
  recipientChip: {
    backgroundColor: "#f3f4f6",
    color: "#111827",
    fontSize: "13px",
    padding: "3px 10px",
    borderRadius: "999px",
    fontWeight: "500",
  },
  inlineInput: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "14px",
    color: "#111827",
  },
  textarea: {
    border: "none",
    outline: "none",
    padding: "14px 16px",
    fontSize: "14px",
    fontFamily: "inherit",
    resize: "vertical",
    color: "#111827",
  },
  footer: {
    padding: "12px 16px",
    borderTop: "1px solid #e5e7eb",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    backgroundColor: "#f9fafb",
  },
  sendBtn: {
    backgroundColor: "#11382f",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    padding: "9px 18px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
  status: {
    fontSize: "13px",
    color: "#059669",
    fontWeight: "500",
  },
};
