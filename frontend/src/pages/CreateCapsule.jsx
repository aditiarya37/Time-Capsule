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

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, #100e06 0%, #080808 55%)",
      }}
    >
      <div className="w-full max-w-2xl">
        {/* Back */}
        <button
          onClick={() => navigate("/")}
          className="mb-10 text-xs tracking-widest uppercase flex items-center gap-2 transition-colors"
          style={{ color: "#4a4542", fontFamily: "var(--font-mono)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#4a4542")}
        >
          ← Back
        </button>

        {/* Title */}
        <div className="mb-10">
          <p
            className="text-xs tracking-[0.4em] uppercase mb-3"
            style={{ color: "#c9a84c", fontFamily: "var(--font-mono)" }}
          >
            ◈ seal a message
          </p>
          <h2
            className="text-5xl font-light italic"
            style={{ fontFamily: "var(--font-serif)", color: "#ede8e0" }}
          >
            {selectedType?.hint}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Message Type Selector */}
          <div>
            <label
              className="block text-xs tracking-widest uppercase mb-4"
              style={{ color: "#4a4542", fontFamily: "var(--font-mono)" }}
            >
              Who receives this
            </label>
            <div className="grid grid-cols-3 gap-3">
              {MESSAGE_TYPES.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => set("message_type", type.value)}
                  className="p-4 text-left transition-all duration-200"
                  style={{
                    background:
                      form.message_type === type.value ? "#131308" : "#0f0f0f",
                    border: `1px solid ${form.message_type === type.value ? "#c9a84c" : "rgba(201,168,76,0.08)"}`,
                    borderRadius: "2px",
                    color:
                      form.message_type === type.value ? "#c9a84c" : "#4a4542",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "1.25rem",
                    }}
                  >
                    {type.icon}
                  </div>
                  <div
                    className="text-sm mt-2"
                    style={{
                      fontFamily: "var(--font-serif)",
                      color:
                        form.message_type === type.value
                          ? "#ede8e0"
                          : "#4a4542",
                    }}
                  >
                    {type.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Message Text */}
          <div>
            <label
              className="block text-xs tracking-widest uppercase mb-3"
              style={{ color: "#4a4542", fontFamily: "var(--font-mono)" }}
            >
              Your Message
            </label>
            <div className="relative">
              <textarea
                value={form.message_text}
                onChange={(e) =>
                  set("message_text", e.target.value.slice(0, CHAR_LIMIT))
                }
                rows={9}
                placeholder="Write everything you wish you could say..."
                className="w-full resize-none outline-none placeholder-shown:italic"
                style={{
                  background: "#0a0a0a",
                  border: "1px solid rgba(201,168,76,0.1)",
                  borderRadius: "2px",
                  color: "#ede8e0",
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.05rem",
                  lineHeight: "1.8",
                  padding: "1.25rem",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) =>
                  (e.target.style.borderColor = "rgba(201,168,76,0.35)")
                }
                onBlur={(e) =>
                  (e.target.style.borderColor = "rgba(201,168,76,0.1)")
                }
              />
              <span
                className="absolute bottom-3 right-4 text-xs"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: charsLeft < 100 ? "#c0392b" : "#3a3530",
                }}
              >
                {charsLeft} left
              </span>
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              className="block text-xs tracking-widest uppercase mb-3"
              style={{ color: "#4a4542", fontFamily: "var(--font-mono)" }}
            >
              Recipient Email
            </label>
            <input
              type="email"
              value={form.recipient_email}
              onChange={(e) => set("recipient_email", e.target.value)}
              placeholder="who receives this message"
              className="w-full outline-none"
              style={{
                background: "#0a0a0a",
                border: "1px solid rgba(201,168,76,0.1)",
                borderRadius: "2px",
                color: "#ede8e0",
                fontFamily: "var(--font-mono)",
                fontSize: "0.9rem",
                padding: "0.875rem 1.25rem",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) =>
                (e.target.style.borderColor = "rgba(201,168,76,0.35)")
              }
              onBlur={(e) =>
                (e.target.style.borderColor = "rgba(201,168,76,0.1)")
              }
            />
          </div>

          {/* Delivery Date */}
          <div>
            <label
              className="block text-xs tracking-widest uppercase mb-3"
              style={{ color: "#4a4542", fontFamily: "var(--font-mono)" }}
            >
              Delivery Date
            </label>
            <input
              type="datetime-local"
              value={form.delivery_date}
              min={getMinDate()}
              onChange={(e) => set("delivery_date", e.target.value)}
              className="w-full outline-none"
              style={{
                background: "#0a0a0a",
                border: "1px solid rgba(201,168,76,0.1)",
                borderRadius: "2px",
                color: "#ede8e0",
                fontFamily: "var(--font-mono)",
                fontSize: "0.9rem",
                padding: "0.875rem 1.25rem",
                colorScheme: "dark",
                transition: "border-color 0.2s",
              }}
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
            className="flex items-start gap-4 p-5 cursor-pointer group"
            style={{
              background: form.self_destruct ? "#130a0a" : "#0f0f0f",
              border: `1px solid ${form.self_destruct ? "rgba(192,57,43,0.4)" : "rgba(201,168,76,0.08)"}`,
              borderRadius: "2px",
              transition: "all 0.2s ease",
            }}
            onClick={() => set("self_destruct", !form.self_destruct)}
          >
            <div
              className="mt-0.5 w-4 h-4 flex-shrink-0 flex items-center justify-center"
              style={{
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
                className="text-sm"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: form.self_destruct ? "#c0392b" : "#4a4542",
                  letterSpacing: "0.05em",
                }}
              >
                Self-Destruct After Delivery
              </p>
              <p
                className="text-sm mt-1 leading-relaxed"
                style={{ fontFamily: "var(--font-serif)", color: "#3a3530" }}
              >
                Once sent, this message will be permanently deleted. No record
                will remain.
              </p>
            </div>
          </div>

          {/* Errors */}
          {errors.length > 0 && (
            <div
              className="p-4"
              style={{
                background: "rgba(192,57,43,0.08)",
                border: "1px solid rgba(192,57,43,0.3)",
                borderRadius: "2px",
              }}
            >
              {errors.map((err, i) => (
                <p
                  key={i}
                  className="text-sm"
                  style={{ color: "#c0392b", fontFamily: "var(--font-mono)" }}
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
            className="w-full py-4 text-sm tracking-[0.3em] uppercase transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: loading ? "#8a6f30" : "#c9a84c",
              color: "#080808",
              fontFamily: "var(--font-mono)",
              border: "none",
              borderRadius: "2px",
              cursor: loading ? "not-allowed" : "pointer",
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
            className="text-center text-xs tracking-widest"
            style={{ color: "#2a2520", fontFamily: "var(--font-mono)" }}
          >
            Encrypted with AES-256 · Stored securely · Delivered on your date
          </p>
        </form>
      </div>
    </div>
  );
}
