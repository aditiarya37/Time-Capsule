import React, { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const TYPE_LABELS = {
  future_self: "To Future You",
  friend: "To a Friend",
  secret: "The Unsaid",
};

export default function SuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { delivery_date, self_destruct, message_type, capsule_id } =
    location.state || {};
  const lineRef = useRef(null);

  useEffect(() => {
    if (!location.state) {
      navigate("/");
      return;
    }
    const el = lineRef.current;
    if (!el) return;
    setTimeout(() => {
      el.style.width = "100%";
    }, 400);
  }, []);

  const formattedDate = delivery_date
    ? new Date(delivery_date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

  const rowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  };
  const dividerStyle = { height: "1px", background: "rgba(201,168,76,0.06)" };
  const keyStyle = {
    fontSize: "0.65rem",
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "#3a3530",
    fontFamily: "var(--font-mono)",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px",
        background:
          "radial-gradient(ellipse at 50% 30%, #0a1008 0%, #080808 60%)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          textAlign: "center",
          animation: "var(--animate-fade-up)",
        }}
      >
        {/* Icon */}
        <div
          style={{
            fontSize: "3.5rem",
            color: "#c9a84c",
            fontFamily: "var(--font-mono)",
            marginBottom: "40px",
            animation: "var(--animate-flicker)",
          }}
        >
          ◈
        </div>

        <p
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "#c9a84c",
            fontFamily: "var(--font-mono)",
            marginBottom: "20px",
          }}
        >
          sealed & encrypted
        </p>

        <h1
          style={{
            fontFamily: "var(--font-serif)",
            color: "#ede8e0",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 300,
            fontStyle: "italic",
            lineHeight: 1.2,
            marginBottom: "24px",
          }}
        >
          Your capsule is sealed.
        </h1>

        {/* Animated line */}
        <div
          style={{
            height: "1px",
            maxWidth: "300px",
            margin: "0 auto 48px auto",
            background: "rgba(201,168,76,0.2)",
          }}
        >
          <div
            ref={lineRef}
            style={{
              width: "0%",
              height: "100%",
              background: "#c9a84c",
              transition: "width 1.2s ease",
            }}
          />
        </div>

        {/* Details */}
        <div
          style={{
            padding: "32px",
            marginBottom: "48px",
            textAlign: "left",
            background: "#0f0f0f",
            border: "1px solid rgba(201,168,76,0.1)",
            borderRadius: "2px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div style={rowStyle}>
            <span style={keyStyle}>Type</span>
            <span
              style={{
                fontSize: "0.85rem",
                color: "#c9a84c",
                fontFamily: "var(--font-mono)",
              }}
            >
              {TYPE_LABELS[message_type] || "—"}
            </span>
          </div>
          <div style={dividerStyle} />
          <div style={rowStyle}>
            <span style={keyStyle}>Delivers</span>
            <span
              style={{
                fontSize: "0.85rem",
                color: "#ede8e0",
                fontFamily: "var(--font-mono)",
                maxWidth: "55%",
                textAlign: "right",
              }}
            >
              {formattedDate}
            </span>
          </div>
          <div style={dividerStyle} />
          <div style={rowStyle}>
            <span style={keyStyle}>After Delivery</span>
            <span
              style={{
                fontSize: "0.85rem",
                fontFamily: "var(--font-mono)",
                color: self_destruct ? "#c0392b" : "#4a7c4e",
              }}
            >
              {self_destruct ? "Self-Destructs" : "Preserved"}
            </span>
          </div>
          {capsule_id && !capsule_id.includes("Encrypt") && (
            <>
              <div style={dividerStyle} />
              <div style={rowStyle}>
                <span style={keyStyle}>Capsule ID</span>
                <span
                  style={{
                    fontSize: "0.7rem",
                    color: "#3a3530",
                    fontFamily: "var(--font-mono)",
                    maxWidth: "55%",
                    wordBreak: "break-all",
                    textAlign: "right",
                  }}
                >
                  {capsule_id}
                </span>
              </div>
            </>
          )}
        </div>

        <p
          style={{
            fontSize: "1rem",
            fontWeight: 300,
            fontStyle: "italic",
            lineHeight: 1.7,
            color: "#4a4542",
            fontFamily: "var(--font-serif)",
            marginBottom: "48px",
          }}
        >
          Somewhere in the future, this message is waiting.
          {self_destruct && " After it arrives, it will cease to exist."}
        </p>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            alignItems: "center",
            marginBottom: "32px",
          }}
        >
          <div style={{ display: "flex", gap: "12px", width: "100%" }}>
            <button
              onClick={() => navigate("/create")}
              style={{
                flex: 1,
                padding: "14px 20px",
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
              Seal Another
            </button>
            <button
              onClick={() => navigate("/")}
              style={{
                flex: 1,
                padding: "14px 20px",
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
              Return Home
            </button>
          </div>

          <button
            onClick={() => navigate("/messages")}
            style={{
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#3a3530",
              fontFamily: "var(--font-mono)",
              background: "none",
              border: "none",
              cursor: "pointer",
              transition: "color 0.2s ease",
              marginTop: "8px",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#3a3530")}
          >
            ◈ View All Sealed Messages →
          </button>
        </div>
      </div>
    </div>
  );
}
