import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const CARDS = [
  {
    type: "future_self",
    icon: "◷",
    label: "To Future You",
    desc: "Write to yourself one year from now. Will you have changed?",
  },
  {
    type: "friend",
    icon: "◈",
    label: "To a Friend",
    desc: "A message sealed in time. Delivered when the moment is right.",
  },
  {
    type: "secret",
    icon: "◉",
    label: "The Unsaid",
    desc: "Something you never confessed. Now it can arrive when you are ready.",
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.style.opacity = "0";
    requestAnimationFrame(() => {
      el.style.transition = "opacity 1.2s ease";
      el.style.opacity = "1";
    });
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px",
        position: "relative",
        overflow: "hidden",
        background:
          "radial-gradient(ellipse at 50% 0%, #1a1408 0%, #080808 60%)",
      }}
    >
      {/* Decorative top line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, #c9a84c44, transparent)",
        }}
      />

      {/* Floating orb */}
      <div
        style={{
          position: "absolute",
          top: "25%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "384px",
          height: "384px",
          borderRadius: "50%",
          filter: "blur(64px)",
          pointerEvents: "none",
          background:
            "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Header */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "80px",
          position: "relative",
          zIndex: 10,
        }}
      >
        <p
          style={{
            color: "#c9a84c",
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            marginBottom: "24px",
            animation: "var(--animate-flicker)",
          }}
        >
          ◈ encrypted · time-locked · personal
        </p>

        <h1
          style={{
            fontFamily: "var(--font-serif)",
            color: "#ede8e0",
            fontSize: "clamp(4rem, 10vw, 7rem)",
            fontWeight: 300,
            fontStyle: "italic",
            lineHeight: 1,
            marginBottom: "32px",
            textShadow: "0 0 80px rgba(201,168,76,0.15)",
          }}
        >
          If I Disappear
        </h1>

        <div
          style={{
            width: "96px",
            height: "1px",
            margin: "0 auto 32px auto",
            background:
              "linear-gradient(90deg, transparent, #c9a84c, transparent)",
          }}
        />

        <p
          style={{
            color: "#7a7570",
            fontFamily: "var(--font-serif)",
            fontSize: "1.125rem",
            fontWeight: 300,
            maxWidth: "480px",
            margin: "0 auto",
            lineHeight: 1.75,
          }}
        >
          Write a message sealed in time. It will find its way to the right
          person on the right day — and then it will vanish.
        </p>
      </div>

      {/* Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          width: "100%",
          maxWidth: "900px",
          marginBottom: "80px",
          position: "relative",
          zIndex: 10,
        }}
      >
        {CARDS.map((card, i) => (
          <div
            key={card.type}
            style={{
              position: "relative",
              padding: "36px 32px",
              cursor: "pointer",
              background: "#0f0f0f",
              border: "1px solid rgba(201,168,76,0.08)",
              borderRadius: "2px",
              animation: `var(--animate-fade-up)`,
              animationDelay: `${i * 0.15}s`,
              animationFillMode: "both",
              opacity: 0,
              transition: "border-color 0.3s ease, background 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)";
              e.currentTarget.style.background = "#131308";
              const arrow = e.currentTarget.querySelector("[data-arrow]");
              if (arrow) arrow.style.opacity = "1";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.08)";
              e.currentTarget.style.background = "#0f0f0f";
              const arrow = e.currentTarget.querySelector("[data-arrow]");
              if (arrow) arrow.style.opacity = "0";
            }}
            onClick={() => navigate("/create", { state: { type: card.type } })}
          >
            {/* Corner accent */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "16px",
                height: "16px",
                borderTop: "1px solid #c9a84c",
                borderLeft: "1px solid #c9a84c",
                opacity: 0.4,
              }}
            />

            <div
              style={{
                color: "#c9a84c",
                fontFamily: "var(--font-mono)",
                fontSize: "1.5rem",
                marginBottom: "20px",
              }}
            >
              {card.icon}
            </div>

            <h3
              style={{
                fontFamily: "var(--font-serif)",
                color: "#ede8e0",
                fontSize: "1.25rem",
                fontWeight: 300,
                marginBottom: "14px",
              }}
            >
              {card.label}
            </h3>

            <p
              style={{
                color: "#4a4542",
                fontFamily: "var(--font-serif)",
                fontSize: "0.9rem",
                lineHeight: 1.7,
                marginBottom: "28px",
              }}
            >
              {card.desc}
            </p>

            <div
              data-arrow="true"
              style={{
                color: "#c9a84c",
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                opacity: 0,
                transition: "opacity 0.2s ease",
              }}
            >
              Seal this message <span>→</span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
        <button
          onClick={() => navigate("/create")}
          style={{
            fontFamily: "var(--font-mono)",
            color: "#080808",
            background: "#c9a84c",
            border: "none",
            padding: "18px 56px",
            fontSize: "0.8rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.3s ease",
            animation: "var(--animate-pulse-gold)",
            display: "block",
            margin: "0 auto",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#e8c46a";
            e.currentTarget.style.letterSpacing = "0.35em";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#c9a84c";
            e.currentTarget.style.letterSpacing = "0.25em";
          }}
        >
          Seal a Message
        </button>

        <p
          style={{
            marginTop: "20px",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#3a3530",
            fontFamily: "var(--font-mono)",
          }}
        >
          AES-256 encrypted · Delivered on your chosen date
        </p>

        <button
          onClick={() => navigate("/messages")}
          style={{
            marginTop: "20px",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#3a3530",
            fontFamily: "var(--font-mono)",
            background: "none",
            border: "none",
            cursor: "pointer",
            transition: "color 0.2s ease",
            display: "block",
            margin: "20px auto 0 auto",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#3a3530")}
        >
          ◈ View Sealed Messages →
        </button>
      </div>

      {/* Bottom line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, #c9a84c22, transparent)",
        }}
      />
    </div>
  );
}
