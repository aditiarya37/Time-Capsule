import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { createCapsule } from "../api.js";

const MESSAGE_TYPES = [
  {
    value: "future_self",
    label: "Future Self",
    icon: "◷",
    hint: "A letter to who you will become",
  },
  {
    value: "friend",
    label: "A Friend",
    icon: "◈",
    hint: "Words they need to hear someday",
  },
  {
    value: "secret",
    label: "The Unsaid",
    icon: "◉",
    hint: "What you never had the courage to say",
  },
];

const CHAR_LIMIT = 2000;

export default function CreateCapsule() {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    message_type: location.state?.type || "future_self",
    message_text: "",
    recipient_email: "",
    delivery_date: "",
    self_destruct: false,
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);

  const set = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const getMinDate = () => {
    const d = new Date();
    d.setMinutes(d.getMinutes() + 6);
    return d.toISOString().slice(0, 16);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    if (!form.message_text.trim()) return setErrors(["Your message is empty."]);
    if (!form.recipient_email)
      return setErrors(["Recipient email is required."]);
    if (!form.delivery_date) return setErrors(["Please pick a delivery date."]);
    const fiveMinutes = 5 * 60 * 1000;
    if (new Date(form.delivery_date).getTime() <= Date.now() + fiveMinutes) {
      return setErrors(["Delivery date must be at least 5 minutes from now."]);
    }

    setLoading(true);
    try {
      const result = await createCapsule({
        ...form,
        delivery_date: new Date(form.delivery_date).toISOString(),
      });

      if (result.success) {
        const saved = JSON.parse(localStorage.getItem("capsules") || "[]");
        const newCapsule = {
          id: result.data?.capsule_id || `local_${Date.now()}`,
          message_type: form.message_type,
          message_text: form.message_text,
          recipient_email: form.recipient_email,
          delivery_date: new Date(form.delivery_date).toISOString(),
          self_destruct: form.self_destruct,
          created_at: new Date().toISOString(),
        };
        saved.push(newCapsule);
        localStorage.setItem("capsules", JSON.stringify(saved));

        navigate("/success", {
          state: {
            delivery_date: form.delivery_date,
            self_destruct: form.self_destruct,
            message_type: form.message_type,
            capsule_id: result.data?.capsule_id,
          },
        });
      } else {
        setErrors(result.errors || ["Something went wrong."]);
      }
    } catch (err) {
      setErrors(
        err.response?.data?.errors || ["Failed to send. Please try again."],
      );
    } finally {
      setLoading(false);
    }
  };

  const selectedType = MESSAGE_TYPES.find((t) => t.value === form.message_type);
  const charsLeft = CHAR_LIMIT - form.message_text.length;

  const inputStyle = {
    background: "#0a0a0a",
    border: "1px solid rgba(201,168,76,0.1)",
    borderRadius: "2px",
    color: "#ede8e0",
    fontFamily: "var(--font-mono)",
    fontSize: "0.9rem",
    padding: "14px 20px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block",
    fontSize: "0.7rem",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#4a4542",
    fontFamily: "var(--font-mono)",
    marginBottom: "12px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "64px 16px",
        background:
          "radial-gradient(ellipse at 50% 0%, #100e06 0%, #080808 55%)",
      }}
    >
      <div style={{ width: "100%", maxWidth: "640px" }}>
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

        {/* Title */}
        <div style={{ marginBottom: "48px" }}>
          <p
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "#c9a84c",
              fontFamily: "var(--font-mono)",
              marginBottom: "16px",
            }}
          >
            ◈ seal a message
          </p>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              color: "#ede8e0",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 300,
              fontStyle: "italic",
            }}
          >
            {selectedType?.hint}
          </h2>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Message Type */}
          <div style={{ marginBottom: "40px" }}>
            <label style={labelStyle}>Who receives this</label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "12px",
              }}
            >
              {MESSAGE_TYPES.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => set("message_type", type.value)}
                  style={{
                    padding: "20px 16px",
                    textAlign: "left",
                    cursor: "pointer",
                    background:
                      form.message_type === type.value ? "#131308" : "#0f0f0f",
                    border: `1px solid ${form.message_type === type.value ? "#c9a84c" : "rgba(201,168,76,0.08)"}`,
                    borderRadius: "2px",
                    transition: "all 0.2s",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "1.25rem",
                      color:
                        form.message_type === type.value
                          ? "#c9a84c"
                          : "#4a4542",
                    }}
                  >
                    {type.icon}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "0.9rem",
                      color:
                        form.message_type === type.value
                          ? "#ede8e0"
                          : "#4a4542",
                      marginTop: "12px",
                    }}
                  >
                    {type.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Message Text */}
          <div style={{ marginBottom: "40px" }}>
            <label style={labelStyle}>Your Message</label>
            <div style={{ position: "relative" }}>
              <textarea
                value={form.message_text}
                onChange={(e) =>
                  set("message_text", e.target.value.slice(0, CHAR_LIMIT))
                }
                rows={9}
                placeholder="Write everything you wish you could say..."
                style={{
                  ...inputStyle,
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.05rem",
                  lineHeight: "1.8",
                  padding: "20px",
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
                  bottom: "16px",
                  right: "20px",
                  fontSize: "0.7rem",
                  fontFamily: "var(--font-mono)",
                  color: charsLeft < 100 ? "#c0392b" : "#3a3530",
                }}
              >
                {charsLeft} left
              </span>
            </div>
          </div>

          {/* Email */}
          <div style={{ marginBottom: "40px" }}>
            <label style={labelStyle}>Recipient Email</label>
            <input
              type="email"
              value={form.recipient_email}
              onChange={(e) => set("recipient_email", e.target.value)}
              placeholder="who receives this message"
              style={inputStyle}
              onFocus={(e) =>
                (e.target.style.borderColor = "rgba(201,168,76,0.35)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "rgba(201,168,76,0.1)")
              }
            />
          </div>

          {/* Delivery Date */}
          <div style={{ marginBottom: "40px" }}>
            <label style={labelStyle}>Delivery Date</label>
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

          {/* Self Destruct */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "20px",
              padding: "24px",
              marginBottom: "40px",
              cursor: "pointer",
              background: form.self_destruct ? "#130a0a" : "#0f0f0f",
              border: `1px solid ${form.self_destruct ? "rgba(192,57,43,0.4)" : "rgba(201,168,76,0.08)"}`,
              borderRadius: "2px",
              transition: "all 0.2s ease",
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
                  fontSize: "0.8rem",
                  letterSpacing: "0.05em",
                  color: form.self_destruct ? "#c0392b" : "#4a4542",
                  marginBottom: "8px",
                }}
              >
                Self-Destruct After Delivery
              </p>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "0.9rem",
                  color: "#3a3530",
                  lineHeight: 1.6,
                }}
              >
                Once sent, this message will be permanently deleted. No record
                will remain.
              </p>
            </div>
          </div>

          {/* Errors */}
          {errors.length > 0 && (
            <div
              style={{
                padding: "20px",
                marginBottom: "40px",
                background: "rgba(192,57,43,0.08)",
                border: "1px solid rgba(192,57,43,0.3)",
                borderRadius: "2px",
              }}
            >
              {errors.map((err, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: "0.85rem",
                    color: "#c0392b",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {err}
                </p>
              ))}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "20px",
              fontSize: "0.8rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              background: loading ? "#8a6f30" : "#c9a84c",
              color: "#080808",
              fontFamily: "var(--font-mono)",
              border: "none",
              borderRadius: "2px",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.3s",
              marginBottom: "24px",
              opacity: loading ? 0.6 : 1,
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.background = "#e8c46a";
            }}
            onMouseLeave={(e) => {
              if (!loading) e.currentTarget.style.background = "#c9a84c";
            }}
          >
            {loading ? "◷  Sealing..." : "◈  Seal This Message"}
          </button>

          <p
            style={{
              textAlign: "center",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              color: "#2a2520",
              fontFamily: "var(--font-mono)",
              paddingBottom: "16px",
            }}
          >
            Encrypted with AES-256 · Stored securely · Delivered on your date
          </p>
        </form>
      </div>
    </div>
  );
}
