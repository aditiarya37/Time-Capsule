import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const TYPE_LABELS = {
  future_self: "To Future You",
  friend: "To a Friend",
  secret: "The Unsaid",
};
const TYPE_ICONS = { future_self: "◷", friend: "◈", secret: "◉" };
const CHAR_LIMIT = 2000;

function EditModal({ capsule, onSave, onClose }) {
  const [form, setForm] = useState({
    message_text: capsule.message_text,
    recipient_email: capsule.recipient_email,
    delivery_date: capsule.delivery_date
      ? new Date(capsule.delivery_date).toISOString().slice(0, 16)
      : "",
    self_destruct: capsule.self_destruct,
  });
  const [errors, setErrors] = useState([]);
  const set = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));
  const charsLeft = CHAR_LIMIT - form.message_text.length;

  const getMinDate = () => {
    const d = new Date();
    d.setMinutes(d.getMinutes() + 6);
    return d.toISOString().slice(0, 16);
  };

  const handleSave = () => {
    setErrors([]);
    if (!form.message_text.trim())
      return setErrors(["Message cannot be empty."]);
    if (!form.recipient_email)
      return setErrors(["Recipient email is required."]);
    if (!form.delivery_date) return setErrors(["Please pick a delivery date."]);
    if (new Date(form.delivery_date).getTime() <= Date.now() + 5 * 60 * 1000) {
      return setErrors(["Delivery date must be at least 5 minutes from now."]);
    }
    onSave({
      ...capsule,
      message_text: form.message_text,
      recipient_email: form.recipient_email,
      delivery_date: new Date(form.delivery_date).toISOString(),
      self_destruct: form.self_destruct,
    });
  };

  const inputStyle = {
    background: "#0a0a0a",
    border: "1px solid rgba(201,168,76,0.1)",
    borderRadius: "2px",
    color: "#ede8e0",
    fontFamily: "var(--font-mono)",
    fontSize: "0.9rem",
    padding: "12px 16px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 16px",
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(4px)",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "560px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#0f0f0f",
          border: "1px solid rgba(201,168,76,0.2)",
          borderRadius: "2px",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "24px 32px",
            borderBottom: "1px solid rgba(201,168,76,0.08)",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#c9a84c",
                fontFamily: "var(--font-mono)",
                marginBottom: "6px",
              }}
            >
              ◈ editing capsule
            </p>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                color: "#ede8e0",
                fontSize: "1.5rem",
                fontWeight: 300,
                fontStyle: "italic",
              }}
            >
              {TYPE_LABELS[capsule.message_type]}
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              color: "#4a4542",
              fontFamily: "var(--font-mono)",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "1.1rem",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#4a4542")}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "32px" }}>
          {/* Message */}
          <div style={{ marginBottom: "28px" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#4a4542",
                fontFamily: "var(--font-mono)",
                marginBottom: "10px",
              }}
            >
              Message
            </label>
            <div style={{ position: "relative" }}>
              <textarea
                value={form.message_text}
                onChange={(e) =>
                  set("message_text", e.target.value.slice(0, CHAR_LIMIT))
                }
                rows={7}
                style={{
                  ...inputStyle,
                  fontFamily: "var(--font-serif)",
                  fontSize: "1rem",
                  lineHeight: "1.8",
                  padding: "16px",
                  resize: "none",
                }}
                onFocus={(e) =>
                  (e.target.style.borderColor = "rgba(201,168,76,0.35)")
                }
                onBlur={(e) =>
                  (e.target.style.borderColor = "rgba(201,168,76,0.1)")
                }
              />
              <span
                style={{
                  position: "absolute",
                  bottom: "12px",
                  right: "16px",
                  fontSize: "0.65rem",
                  fontFamily: "var(--font-mono)",
                  color: charsLeft < 100 ? "#c0392b" : "#3a3530",
                }}
              >
                {charsLeft} left
              </span>
            </div>
          </div>

          {/* Email */}
          <div style={{ marginBottom: "28px" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#4a4542",
                fontFamily: "var(--font-mono)",
                marginBottom: "10px",
              }}
            >
              Recipient Email
            </label>
            <input
              type="email"
              value={form.recipient_email}
              onChange={(e) => set("recipient_email", e.target.value)}
              style={inputStyle}
              onFocus={(e) =>
                (e.target.style.borderColor = "rgba(201,168,76,0.35)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "rgba(201,168,76,0.1)")
              }
            />
          </div>

          {/* Date */}
          <div style={{ marginBottom: "28px" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#4a4542",
                fontFamily: "var(--font-mono)",
                marginBottom: "10px",
              }}
            >
              Delivery Date
            </label>
            <input
              type="datetime-local"
              value={form.delivery_date}
              min={getMinDate()}
              onChange={(e) => set("delivery_date", e.target.value)}
              style={{ ...inputStyle, colorScheme: "dark" }}
              onFocus={(e) =>
                (e.target.style.borderColor = "rgba(201,168,76,0.35)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "rgba(201,168,76,0.1)")
              }
            />
          </div>

          {/* Self destruct */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "16px",
              padding: "20px",
              marginBottom: "28px",
              cursor: "pointer",
              background: form.self_destruct ? "#130a0a" : "#080808",
              border: `1px solid ${form.self_destruct ? "rgba(192,57,43,0.4)" : "rgba(201,168,76,0.08)"}`,
              borderRadius: "2px",
              transition: "all 0.2s",
            }}
            onClick={() => set("self_destruct", !form.self_destruct)}
          >
            <div
              style={{
                marginTop: "2px",
                width: "16px",
                height: "16px",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `1px solid ${form.self_destruct ? "#c0392b" : "#3a3530"}`,
                borderRadius: "2px",
                background: form.self_destruct ? "#c0392b" : "transparent",
                transition: "all 0.2s",
              }}
            >
              {form.self_destruct && (
                <span
                  style={{ color: "#fff", fontSize: "10px", lineHeight: 1 }}
                >
                  ✕
                </span>
              )}
            </div>
            <div>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  color: form.self_destruct ? "#c0392b" : "#4a4542",
                  marginBottom: "6px",
                }}
              >
                Self-Destruct After Delivery
              </p>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "0.85rem",
                  color: "#3a3530",
                  lineHeight: 1.6,
                }}
              >
                Once sent, this message will be permanently deleted.
              </p>
            </div>
          </div>

          {errors.length > 0 && (
            <div
              style={{
                padding: "16px",
                marginBottom: "24px",
                background: "rgba(192,57,43,0.08)",
                border: "1px solid rgba(192,57,43,0.3)",
                borderRadius: "2px",
              }}
            >
              {errors.map((err, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: "0.8rem",
                    color: "#c0392b",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {err}
                </p>
              ))}
            </div>
          )}

          {/* Buttons */}
          <div style={{ display: "flex", gap: "12px" }}>
            <button
              onClick={handleSave}
              style={{
                flex: 1,
                padding: "16px",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                background: "#c9a84c",
                color: "#080808",
                fontFamily: "var(--font-mono)",
                border: "none",
                borderRadius: "2px",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#e8c46a")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#c9a84c")
              }
            >
              Save Changes
            </button>
            <button
              onClick={onClose}
              style={{
                padding: "16px 24px",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                background: "transparent",
                color: "#4a4542",
                fontFamily: "var(--font-mono)",
                border: "1px solid rgba(201,168,76,0.12)",
                borderRadius: "2px",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)";
                e.currentTarget.style.color = "#c9a84c";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(201,168,76,0.12)";
                e.currentTarget.style.color = "#4a4542";
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DeleteConfirm({ onConfirm, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(4px)",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "360px",
          padding: "40px 32px",
          textAlign: "center",
          background: "#0f0f0f",
          border: "1px solid rgba(192,57,43,0.3)",
          borderRadius: "2px",
        }}
      >
        <p
          style={{
            fontSize: "2.5rem",
            color: "#c0392b",
            fontFamily: "var(--font-mono)",
            marginBottom: "24px",
          }}
        >
          ◉
        </p>
        <h3
          style={{
            fontFamily: "var(--font-serif)",
            color: "#ede8e0",
            fontSize: "1.5rem",
            fontWeight: 300,
            fontStyle: "italic",
            marginBottom: "16px",
          }}
        >
          Delete this capsule?
        </h3>
        <p
          style={{
            fontSize: "0.9rem",
            color: "#4a4542",
            fontFamily: "var(--font-serif)",
            lineHeight: 1.7,
            marginBottom: "32px",
          }}
        >
          This message will be removed from your local records. This action
          cannot be undone.
        </p>
        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={onConfirm}
            style={{
              flex: 1,
              padding: "12px",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              background: "#c0392b",
              color: "#fff",
              fontFamily: "var(--font-mono)",
              border: "none",
              borderRadius: "2px",
              cursor: "pointer",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#e74c3c")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#c0392b")}
          >
            Delete
          </button>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: "12px",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              background: "transparent",
              color: "#4a4542",
              fontFamily: "var(--font-mono)",
              border: "1px solid rgba(201,168,76,0.12)",
              borderRadius: "2px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)";
              e.currentTarget.style.color = "#c9a84c";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.12)";
              e.currentTarget.style.color = "#4a4542";
            }}
          >
            Keep It
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MessagesPage() {
  const navigate = useNavigate();
  const [capsules, setCapsules] = useState([]);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("capsules") || "[]");
    saved.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    setCapsules(saved);
  }, []);

  const handleSaveEdit = (updated) => {
    const newList = capsules.map((c) => (c.id === updated.id ? updated : c));
    setCapsules(newList);
    localStorage.setItem("capsules", JSON.stringify(newList));
    setEditing(null);
  };

  const handleDelete = (id) => {
    const newList = capsules.filter((c) => c.id !== id);
    setCapsules(newList);
    localStorage.setItem("capsules", JSON.stringify(newList));
    setDeleting(null);
  };

  const isDelivered = (d) => new Date(d) <= new Date();

  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const getTimeUntil = (d) => {
    const diff = new Date(d) - new Date();
    if (diff <= 0) return "Delivered";
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    if (days > 0) return `${days}d ${hours}h remaining`;
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${mins}m remaining`;
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "64px 24px",
        background:
          "radial-gradient(ellipse at 50% 0%, #100e06 0%, #080808 55%)",
      }}
    >
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        {/* Back */}
        <button
          onClick={() => navigate("/")}
          style={{
            marginBottom: "48px",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "#4a4542",
            fontFamily: "var(--font-mono)",
            background: "none",
            border: "none",
            cursor: "pointer",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#4a4542")}
        >
          ← Back
        </button>

        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <p
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "#c9a84c",
              fontFamily: "var(--font-mono)",
              marginBottom: "16px",
            }}
          >
            ◈ your archive
          </p>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              color: "#ede8e0",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 300,
              fontStyle: "italic",
              marginBottom: "16px",
            }}
          >
            Sealed Messages
          </h1>
          <p
            style={{
              color: "#4a4542",
              fontFamily: "var(--font-serif)",
              fontSize: "1rem",
              fontWeight: 300,
            }}
          >
            {capsules.length === 0
              ? "No capsules sealed yet."
              : `${capsules.length} capsule${capsules.length !== 1 ? "s" : ""} waiting in time.`}
          </p>
        </div>

        {/* Empty state */}
        {capsules.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "80px 32px",
              background: "#0f0f0f",
              border: "1px solid rgba(201,168,76,0.06)",
              borderRadius: "2px",
            }}
          >
            <p
              style={{
                fontSize: "3rem",
                color: "#2a2520",
                fontFamily: "var(--font-mono)",
                marginBottom: "24px",
              }}
            >
              ◷
            </p>
            <p
              style={{
                fontSize: "1.1rem",
                fontStyle: "italic",
                color: "#3a3530",
                fontFamily: "var(--font-serif)",
                marginBottom: "12px",
              }}
            >
              Nothing sealed yet.
            </p>
            <p
              style={{
                fontSize: "0.9rem",
                color: "#2a2520",
                fontFamily: "var(--font-serif)",
                marginBottom: "40px",
              }}
            >
              Your future messages will appear here.
            </p>
            <button
              onClick={() => navigate("/create")}
              style={{
                padding: "14px 32px",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                background: "#c9a84c",
                color: "#080808",
                fontFamily: "var(--font-mono)",
                border: "none",
                borderRadius: "2px",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#e8c46a")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#c9a84c")
              }
            >
              Seal Your First Message
            </button>
          </div>
        )}

        {/* List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {capsules.map((capsule) => {
            const delivered = isDelivered(capsule.delivery_date);
            const isExpanded = expanded === capsule.id;

            return (
              <div
                key={capsule.id}
                style={{
                  background: "#0f0f0f",
                  border: `1px solid ${delivered ? "rgba(74,124,78,0.2)" : "rgba(201,168,76,0.08)"}`,
                  borderRadius: "2px",
                  transition: "border-color 0.2s",
                }}
              >
                {/* Card header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: "16px",
                    padding: "24px",
                    cursor: "pointer",
                  }}
                  onClick={() => setExpanded(isExpanded ? null : capsule.id)}
                  onMouseEnter={(e) =>
                    (e.currentTarget.parentElement.style.borderColor = delivered
                      ? "rgba(74,124,78,0.4)"
                      : "rgba(201,168,76,0.25)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.parentElement.style.borderColor = delivered
                      ? "rgba(74,124,78,0.2)"
                      : "rgba(201,168,76,0.08)")
                  }
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "16px",
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <span
                      style={{
                        color: delivered ? "#4a7c4e" : "#c9a84c",
                        fontFamily: "var(--font-mono)",
                        fontSize: "1.25rem",
                        marginTop: "2px",
                        flexShrink: 0,
                      }}
                    >
                      {TYPE_ICONS[capsule.message_type]}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          marginBottom: "8px",
                          flexWrap: "wrap",
                        }}
                      >
                        <span
                          style={{
                            color: "#ede8e0",
                            fontFamily: "var(--font-serif)",
                            fontSize: "1rem",
                          }}
                        >
                          {TYPE_LABELS[capsule.message_type]}
                        </span>
                        <span
                          style={{
                            fontSize: "0.6rem",
                            padding: "3px 8px",
                            fontFamily: "var(--font-mono)",
                            color: delivered ? "#4a7c4e" : "#8a6f30",
                            background: delivered
                              ? "rgba(74,124,78,0.1)"
                              : "rgba(201,168,76,0.06)",
                            border: `1px solid ${delivered ? "rgba(74,124,78,0.2)" : "rgba(201,168,76,0.12)"}`,
                            borderRadius: "2px",
                          }}
                        >
                          {delivered ? "delivered" : "pending"}
                        </span>
                        {capsule.self_destruct && (
                          <span
                            style={{
                              fontSize: "0.6rem",
                              padding: "3px 8px",
                              fontFamily: "var(--font-mono)",
                              color: "#c0392b",
                              background: "rgba(192,57,43,0.08)",
                              border: "1px solid rgba(192,57,43,0.2)",
                              borderRadius: "2px",
                            }}
                          >
                            self-destructs
                          </span>
                        )}
                      </div>
                      <p
                        style={{
                          fontSize: "0.75rem",
                          color: "#4a4542",
                          fontFamily: "var(--font-mono)",
                          marginBottom: "4px",
                        }}
                      >
                        → {capsule.recipient_email}
                      </p>
                      <p
                        style={{
                          fontSize: "0.75rem",
                          color: "#3a3530",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        {formatDate(capsule.delivery_date)} ·{" "}
                        <span
                          style={{ color: delivered ? "#4a7c4e" : "#8a6f30" }}
                        >
                          {getTimeUntil(capsule.delivery_date)}
                        </span>
                      </p>
                    </div>
                  </div>
                  <span
                    style={{
                      color: "#3a3530",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      flexShrink: 0,
                      marginTop: "4px",
                      display: "inline-block",
                      transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  >
                    ▾
                  </span>
                </div>

                {/* Expanded */}
                {isExpanded && (
                  <div style={{ borderTop: "1px solid rgba(201,168,76,0.06)" }}>
                    <div style={{ padding: "24px 24px 16px 24px" }}>
                      <p
                        style={{
                          fontSize: "0.65rem",
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "#3a3530",
                          fontFamily: "var(--font-mono)",
                          marginBottom: "16px",
                        }}
                      >
                        Message
                      </p>
                      <div
                        style={{
                          padding: "20px",
                          background: "#0a0a0a",
                          border: "1px solid rgba(201,168,76,0.06)",
                          borderRadius: "2px",
                          marginBottom: "16px",
                        }}
                      >
                        <p
                          style={{
                            color: "#7a7570",
                            fontFamily: "var(--font-serif)",
                            fontSize: "1rem",
                            lineHeight: "1.8",
                            whiteSpace: "pre-wrap",
                          }}
                        >
                          {capsule.message_text}
                        </p>
                      </div>
                      <p
                        style={{
                          fontSize: "0.65rem",
                          color: "#2a2520",
                          fontFamily: "var(--font-mono)",
                          marginBottom: "20px",
                        }}
                      >
                        Sealed on {formatDate(capsule.created_at)}
                      </p>
                    </div>

                    {/* Actions */}
                    <div
                      style={{
                        display: "flex",
                        gap: "12px",
                        padding: "0 24px 24px 24px",
                        alignItems: "center",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {!delivered && (
                        <button
                          onClick={() => setEditing(capsule)}
                          style={{
                            padding: "10px 20px",
                            fontSize: "0.65rem",
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                            background: "transparent",
                            color: "#c9a84c",
                            fontFamily: "var(--font-mono)",
                            border: "1px solid rgba(201,168,76,0.2)",
                            borderRadius: "2px",
                            cursor: "pointer",
                            transition: "all 0.2s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background =
                              "rgba(201,168,76,0.08)";
                            e.currentTarget.style.borderColor =
                              "rgba(201,168,76,0.4)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.borderColor =
                              "rgba(201,168,76,0.2)";
                          }}
                        >
                          ✎ Edit
                        </button>
                      )}
                      <button
                        onClick={() => setDeleting(capsule.id)}
                        style={{
                          padding: "10px 20px",
                          fontSize: "0.65rem",
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          background: "transparent",
                          color: "#c0392b",
                          fontFamily: "var(--font-mono)",
                          border: "1px solid rgba(192,57,43,0.2)",
                          borderRadius: "2px",
                          cursor: "pointer",
                          transition: "all 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background =
                            "rgba(192,57,43,0.08)";
                          e.currentTarget.style.borderColor =
                            "rgba(192,57,43,0.4)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "transparent";
                          e.currentTarget.style.borderColor =
                            "rgba(192,57,43,0.2)";
                        }}
                      >
                        ✕ Delete
                      </button>
                      {delivered && (
                        <p
                          style={{
                            fontSize: "0.8rem",
                            fontStyle: "italic",
                            color: "#3a3530",
                            fontFamily: "var(--font-serif)",
                          }}
                        >
                          Already delivered — cannot be edited.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        {capsules.length > 0 && (
          <div style={{ marginTop: "48px", textAlign: "center" }}>
            <button
              onClick={() => navigate("/create")}
              style={{
                padding: "16px 48px",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                background: "#c9a84c",
                color: "#080808",
                fontFamily: "var(--font-mono)",
                border: "none",
                borderRadius: "2px",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#e8c46a")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#c9a84c")
              }
            >
              ◈ Seal Another Message
            </button>
          </div>
        )}
      </div>

      {editing && (
        <EditModal
          capsule={editing}
          onSave={handleSaveEdit}
          onClose={() => setEditing(null)}
        />
      )}
      {deleting && (
        <DeleteConfirm
          onConfirm={() => handleDelete(deleting)}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
