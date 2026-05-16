"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useHatDesign } from "./HatDesignContext";
import { BADGE_DEFINITIONS } from "./badges";
import { submitHatOrder } from "@/app/actions/hat-order";

const SIZES = ["S", "M", "L", "XL"] as const;
type Size = (typeof SIZES)[number];
type Status = "idle" | "submitting" | "success" | "error";

const BADGE_ICONS: Record<string, string> = {
  star: "★", blossom: "❀", rainbow: "◓", heart: "♥",
  lightning: "⚡", moon: "☽", peace: "☮", bullseye: "◎",
  butterfly: "⋙", crown: "♛", diamond: "◆", sun: "☀",
};

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function OrderDrawer({ open, onClose }: Props) {
  const { placedBadges } = useHatDesign();
  const confirmed = placedBadges.filter((b) => b.confirmed);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [size, setSize] = useState<Size>("M");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const result = await submitHatOrder({
      name,
      email,
      size,
      notes,
      badges: confirmed.map((b) => b.badgeId),
    });

    if (result.success) {
      setStatus("success");
    } else {
      setStatus("error");
      setErrorMsg(result.error ?? "Something went wrong. Please try again.");
    }
  };

  const handleClose = () => {
    onClose();
    /* reset after animation exits */
    setTimeout(() => {
      setStatus("idle");
      setErrorMsg("");
    }, 300);
  };

  const font = "var(--font-hat, 'Playfair Display', Georgia, serif)";
  const ink = "#1B3A5C";

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleClose}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 200,
              background: "rgba(10,25,50,0.45)",
              backdropFilter: "blur(4px)",
            }}
          />

          {/* drawer */}
          <motion.div
            key="drawer"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            style={{
              position: "fixed",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "min(480px, 100vw)",
              zIndex: 201,
              background: "rgba(255,255,255,0.97)",
              backdropFilter: "blur(20px)",
              borderRadius: "24px 24px 0 0",
              boxShadow: "0 -8px 48px rgba(0,0,0,0.2)",
              fontFamily: font,
              maxHeight: "92dvh",
              overflowY: "auto",
            }}
          >
            {/* drag handle */}
            <div style={{ display: "flex", justifyContent: "center", paddingTop: 12, paddingBottom: 4 }}>
              <div style={{ width: 40, height: 4, borderRadius: 2, background: "rgba(0,0,0,0.15)" }} />
            </div>

            <div style={{ padding: "8px 28px 32px" }}>
              {/* header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <span style={{ fontSize: "1rem", fontWeight: 700, color: ink, letterSpacing: "0.02em" }}>
                  Your Design Summary
                </span>
                <button
                  onClick={handleClose}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: 20,
                    color: "rgba(0,0,0,0.4)",
                    lineHeight: 1,
                    padding: "2px 6px",
                  }}
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              {/* badge summary */}
              <div
                style={{
                  background: "rgba(43,89,140,0.06)",
                  borderRadius: 14,
                  padding: "14px 18px",
                  marginBottom: 24,
                }}
              >
                <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: ink, opacity: 0.5, marginBottom: 10 }}>
                  Confirmed Badges ({confirmed.length})
                </p>
                {confirmed.length === 0 ? (
                  <p style={{ fontSize: "0.85rem", color: "rgba(0,0,0,0.4)", fontStyle: "italic" }}>
                    No confirmed badges yet — close and add some!
                  </p>
                ) : (
                  <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                    {confirmed.map((b) => {
                      const def = BADGE_DEFINITIONS.find((d) => d.id === b.badgeId);
                      return (
                        <li key={b.id} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.9rem", color: ink }}>
                          <span
                            style={{
                              width: 28,
                              height: 28,
                              borderRadius: "50%",
                              background: def?.bgColor ?? "#888",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: 13,
                              flexShrink: 0,
                            }}
                          >
                            <span style={{ color: def?.primaryColor ?? "#fff" }}>{BADGE_ICONS[b.badgeId] ?? "●"}</span>
                          </span>
                          <span style={{ fontWeight: 600 }}>{def?.label ?? b.badgeId}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {status === "success" ? (
                <div style={{ textAlign: "center", padding: "16px 0" }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>🎉</div>
                  <p style={{ fontSize: "1rem", fontWeight: 700, color: ink, marginBottom: 8 }}>
                    Order received!
                  </p>
                  <p style={{ fontSize: "0.85rem", color: "rgba(0,0,0,0.55)", marginBottom: 24 }}>
                    We&apos;ll be in touch at <strong>{email}</strong> to confirm your design.
                  </p>
                  <button onClick={handleClose} style={btnStyle(ink)}>Close</button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: ink, opacity: 0.5, marginBottom: 2 }}>
                    Complete Your Order
                  </p>

                  <Field label="Name">
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      required
                      style={inputStyle(font)}
                    />
                  </Field>

                  <Field label="Email">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      style={inputStyle(font)}
                    />
                  </Field>

                  <Field label="Hat Size">
                    <div style={{ display: "flex", gap: 8 }}>
                      {SIZES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSize(s)}
                          style={{
                            flex: 1,
                            padding: "10px 0",
                            borderRadius: 10,
                            border: `2px solid ${size === s ? ink : "rgba(0,0,0,0.15)"}`,
                            background: size === s ? ink : "transparent",
                            color: size === s ? "white" : ink,
                            fontSize: "0.8rem",
                            fontWeight: 700,
                            cursor: "pointer",
                            fontFamily: font,
                            letterSpacing: "0.06em",
                            transition: "all 0.12s ease",
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </Field>

                  <Field label="Notes (optional)">
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Thread colour, special requests…"
                      rows={2}
                      style={{ ...inputStyle(font), resize: "none" }}
                    />
                  </Field>

                  {status === "error" && (
                    <p style={{ fontSize: "0.8rem", color: "#ef4444", fontWeight: 600 }}>{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    style={{
                      ...btnStyle("white"),
                      background: ink,
                      marginTop: 4,
                      opacity: status === "submitting" ? 0.65 : 1,
                    }}
                  >
                    {status === "submitting" ? "Sending…" : "Send Order →"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#1B3A5C", opacity: 0.6 }}>
        {label}
      </label>
      {children}
    </div>
  );
}

function inputStyle(font: string): React.CSSProperties {
  return {
    width: "100%",
    padding: "11px 14px",
    borderRadius: 10,
    border: "1.5px solid rgba(0,0,0,0.15)",
    fontSize: "0.9rem",
    fontFamily: font,
    color: "#1B3A5C",
    background: "rgba(43,89,140,0.04)",
    outline: "none",
    boxSizing: "border-box",
  };
}

function btnStyle(color: string): React.CSSProperties {
  return {
    padding: "14px 0",
    borderRadius: 40,
    border: "none",
    cursor: "pointer",
    fontSize: "0.75rem",
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color,
    fontFamily: "var(--font-hat, 'Playfair Display', Georgia, serif)",
    width: "100%",
  };
}
