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
    // Animate the seal line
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

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-20"
      style={{
        background:
          "radial-gradient(ellipse at 50% 30%, #0a1008 0%, #080808 60%)",
      }}
    >
      <div
        className="w-full max-w-lg text-center"
        style={{ animation: "var(--animate-fade-up)" }}
      >
        {/* Seal icon */}
        <div
          className="text-6xl mb-8 mx-auto"
          style={{
            color: "#c9a84c",
            fontFamily: "var(--font-mono)",
            animation: "var(--animate-flicker)",
          }}
        >
          ◈
        </div>

        <p
          className="text-xs tracking-[0.4em] uppercase mb-4"
          style={{ color: "#c9a84c", fontFamily: "var(--font-mono)" }}
        >
          sealed & encrypted
        </p>

        <h1
          className="text-5xl md:text-6xl font-light italic mb-4 leading-tight"
          style={{ fontFamily: "var(--font-serif)", color: "#ede8e0" }}
        >
          Your capsule is sealed.
        </h1>

        {/* Animated line */}
        <div
          className="h-px mx-auto mb-10"
          style={{ background: "rgba(201,168,76,0.2)", maxWidth: "300px" }}
        >
          <div
            ref={lineRef}
            className="h-full"
            style={{
              width: "0%",
              background: "#c9a84c",
              transition: "width 1.2s ease",
            }}
          />
        </div>

        {/* Details card */}
        <div
          className="p-8 mb-10 text-left space-y-5"
          style={{
            background: "#0f0f0f",
            border: "1px solid rgba(201,168,76,0.1)",
            borderRadius: "2px",
          }}
        >
          <div className="flex justify-between items-start">
            <span
              className="text-xs tracking-widest uppercase"
              style={{ color: "#3a3530", fontFamily: "var(--font-mono)" }}
            >
              Type
            </span>
            <span
              className="text-sm"
              style={{ color: "#c9a84c", fontFamily: "var(--font-mono)" }}
            >
              {TYPE_LABELS[message_type] || "—"}
            </span>
          </div>

          <div
            className="h-px"
            style={{ background: "rgba(201,168,76,0.06)" }}
          />

          <div className="flex justify-between items-start">
            <span
              className="text-xs tracking-widest uppercase"
              style={{ color: "#3a3530", fontFamily: "var(--font-mono)" }}
            >
              Delivers
            </span>
            <span
              className="text-sm text-right"
              style={{
                color: "#ede8e0",
                fontFamily: "var(--font-mono)",
                maxWidth: "55%",
              }}
            >
              {formattedDate}
            </span>
          </div>

          <div
            className="h-px"
            style={{ background: "rgba(201,168,76,0.06)" }}
          />

          <div className="flex justify-between items-start">
            <span
              className="text-xs tracking-widest uppercase"
              style={{ color: "#3a3530", fontFamily: "var(--font-mono)" }}
            >
              After Delivery
            </span>
            <span
              className="text-sm"
              style={{
                color: self_destruct ? "#c0392b" : "#4a7c4e",
                fontFamily: "var(--font-mono)",
              }}
            >
              {self_destruct ? "Self-Destructs" : "Preserved"}
            </span>
          </div>

          {capsule_id && !capsule_id.includes("Encrypt") && (
            <>
              <div
                className="h-px"
                style={{ background: "rgba(201,168,76,0.06)" }}
              />
              <div className="flex justify-between items-start">
                <span
                  className="text-xs tracking-widest uppercase"
                  style={{ color: "#3a3530", fontFamily: "var(--font-mono)" }}
                >
                  Capsule ID
                </span>
                <span
                  className="text-xs"
                  style={{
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
          className="text-base font-light italic mb-10 leading-relaxed"
          style={{ color: "#4a4542", fontFamily: "var(--font-serif)" }}
        >
          Somewhere in the future, this message is waiting.
          {self_destruct && " After it arrives, it will cease to exist."}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/create")}
            className="px-8 py-3 text-xs tracking-widest uppercase transition-all duration-200"
            style={{
              background: "#c9a84c",
              color: "#080808",
              fontFamily: "var(--font-mono)",
              border: "none",
              borderRadius: "2px",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#e8c46a")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#c9a84c")}
          >
            Seal Another
          </button>

          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 text-xs tracking-widest uppercase transition-all duration-200"
            style={{
              background: "transparent",
              color: "#4a4542",
              fontFamily: "var(--font-mono)",
              border: "1px solid rgba(201,168,76,0.12)",
              borderRadius: "2px",
              cursor: "pointer",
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
      </div>
    </div>
  );
}
