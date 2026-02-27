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
      className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, #1a1408 0%, #080808 60%)",
      }}
    >
      {/* Decorative top line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #c9a84c44, transparent)",
        }}
      />

      {/* Floating orb background */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Header */}
      <div className="text-center mb-20 relative z-10">
        <p
          className="text-xs tracking-[0.4em] uppercase mb-6"
          style={{
            color: "#c9a84c",
            fontFamily: "var(--font-mono)",
            animation: "var(--animate-flicker)",
          }}
        >
          ◈ encrypted · time-locked · personal
        </p>

        <h1
          className="text-7xl md:text-9xl font-light italic leading-none mb-6"
          style={{
            fontFamily: "var(--font-serif)",
            color: "#ede8e0",
            textShadow: "0 0 80px rgba(201,168,76,0.15)",
          }}
        >
          If I Disappear
        </h1>

        <div
          className="w-24 h-px mx-auto mb-6"
          style={{
            background:
              "linear-gradient(90deg, transparent, #c9a84c, transparent)",
          }}
        />

        <p
          className="text-lg md:text-xl font-light max-w-lg mx-auto leading-relaxed"
          style={{ color: "#7a7570", fontFamily: "var(--font-serif)" }}
        >
          Write a message sealed in time. It will find its way to the right
          person on the right day — and then it will vanish.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl mb-20 relative z-10">
        {CARDS.map((card, i) => (
          <div
            key={card.type}
            className="group relative p-8 cursor-pointer"
            style={{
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
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(201,168,76,0.08)";
              e.currentTarget.style.background = "#0f0f0f";
            }}
            onClick={() => navigate("/create", { state: { type: card.type } })}
          >
            {/* Corner accent */}
            <div
              className="absolute top-0 left-0 w-4 h-4"
              style={{
                borderTop: "1px solid #c9a84c",
                borderLeft: "1px solid #c9a84c",
                opacity: 0.4,
              }}
            />

            <div
              className="text-3xl mb-4"
              style={{ color: "#c9a84c", fontFamily: "var(--font-mono)" }}
            >
              {card.icon}
            </div>

            <h3
              className="text-xl font-light mb-3"
              style={{ fontFamily: "var(--font-serif)", color: "#ede8e0" }}
            >
              {card.label}
            </h3>

            <p
              className="text-sm leading-relaxed"
              style={{ color: "#4a4542", fontFamily: "var(--font-serif)" }}
            >
              {card.desc}
            </p>

            <div
              className="mt-6 text-xs tracking-widest uppercase flex items-center gap-2"
              style={{
                color: "#c9a84c",
                fontFamily: "var(--font-mono)",
                opacity: 0,
              }}
              ref={(el) => {
                if (!el) return;
                const parent = el.closest(".group");
                parent.addEventListener("mouseenter", () => {
                  el.style.opacity = "1";
                });
                parent.addEventListener("mouseleave", () => {
                  el.style.opacity = "0";
                });
              }}
            >
              Seal this message <span>→</span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="relative z-10 text-center">
        <button
          onClick={() => navigate("/create")}
          className="relative px-12 py-4 text-sm tracking-[0.25em] uppercase cursor-pointer"
          style={{
            fontFamily: "var(--font-mono)",
            color: "#080808",
            background: "#c9a84c",
            border: "none",
            letterSpacing: "0.25em",
            transition: "all 0.3s ease",
            animation: "var(--animate-pulse-gold)",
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
          className="mt-6 text-xs tracking-widest"
          style={{ color: "#3a3530", fontFamily: "var(--font-mono)" }}
        >
          AES-256 encrypted · Delivered on your chosen date
        </p>
      </div>

      {/* Bottom line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #c9a84c22, transparent)",
        }}
      />
    </div>
  );
}
