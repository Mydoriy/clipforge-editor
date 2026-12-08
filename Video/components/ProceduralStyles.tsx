import React from "react";

// ==========================================
// 1. STYLE: KRAFT PAPER & TORN CUTOUT
// ==========================================
export const KraftPaperBackground: React.FC = () => (
  <>
    <svg style={{ position: "absolute", width: 0, height: 0 }}>
      <filter id="remotion-paper-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
        <feDiffuseLighting in="noise" lightingColor="#eedfc6" surfaceScale="2" result="light">
          <feDistantLight azimuth="55" elevation="60" />
        </feDiffuseLighting>
        <feBlend mode="multiply" in="SourceGraphic" in2="light" />
      </filter>
    </svg>
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#e5d3b3",
        filter: "url(#remotion-paper-noise)",
        zIndex: 1,
      }}
    />
  </>
);

export const TornPaperCard: React.FC<{
  title: string;
  avatarSrc?: string;
  subtitle?: string;
}> = ({ title, avatarSrc, subtitle }) => (
  <div
    style={{
      position: "relative",
      zIndex: 2,
      background: "#ffffff",
      padding: 16,
      filter: "drop-shadow(0 12px 20px rgba(0,0,0,0.35))",
      clipPath: `polygon(
        0% 2%, 5% 0%, 15% 3%, 30% 0%, 50% 2%, 70% 0%, 85% 3%, 100% 1%,
        98% 30%, 100% 50%, 97% 75%, 100% 100%,
        85% 98%, 65% 100%, 45% 97%, 20% 100%, 0% 98%,
        2% 70%, 0% 45%, 3% 20%
      )`,
      textAlign: "center",
      margin: "auto 0",
    }}
  >
    {avatarSrc ? (
      <img
        src={avatarSrc}
        alt="subject"
        style={{
          width: "100%",
          borderRadius: 4,
          filter: "grayscale(100%) contrast(140%)",
          border: "3px solid #fff",
        }}
      />
    ) : (
      <div
        style={{
          height: 180,
          background: "#2f3542",
          borderRadius: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontWeight: "bold",
        }}
      >
        VIDEO / CUTOUT
      </div>
    )}
    <div
      style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 34,
        color: "#2f3542",
        letterSpacing: 2,
        marginTop: 10,
        border: "2px dashed #2f3542",
        padding: "2px 12px",
        display: "inline-block",
        transform: "rotate(-3deg)",
      }}
    >
      {title}
    </div>
    {subtitle && (
      <div style={{ fontSize: 13, color: "#57606f", marginTop: 6, fontWeight: 600 }}>
        {subtitle}
      </div>
    )}
  </div>
);

// ==========================================
// 2. STYLE: FROSTED GLASSMORPHISM CARD
// ==========================================
export const GlassCard: React.FC<{
  badge: string;
  title: string;
  items: string[];
}> = ({ badge, title, items }) => (
  <div
    style={{
      position: "relative",
      zIndex: 10,
      background: "rgba(255, 255, 255, 0.12)",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      border: "1px solid rgba(255, 255, 255, 0.25)",
      borderRadius: 20,
      padding: 22,
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
      color: "#ffffff",
    }}
  >
    <span
      style={{
        fontSize: 11,
        fontWeight: 700,
        textTransform: "uppercase",
        background: "rgba(255, 255, 255, 0.2)",
        padding: "3px 10px",
        borderRadius: 12,
        display: "inline-block",
        marginBottom: 10,
      }}
    >
      {badge}
    </span>
    <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 14 }}>{title}</h3>
    {items.map((text, i) => (
      <div
        key={i}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: "rgba(0, 0, 0, 0.2)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          padding: "8px 14px",
          borderRadius: 10,
          marginBottom: 8,
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        <span
          style={{
            background: "#fff",
            color: "#000",
            fontSize: 10,
            fontWeight: 900,
            padding: "2px 6px",
            borderRadius: 4,
          }}
        >
          {String(i + 1).padStart(2, "0")}
        </span>
        <span>{text}</span>
      </div>
    ))}
  </div>
);

// ==========================================
// 3. STYLE: TEXT BEHIND SUBJECT
// ==========================================
export const TextBehindSubject: React.FC<{
  largeText: string;
  subjectComponent: React.ReactNode;
  subtitleText?: string;
}> = ({ largeText, subjectComponent, subtitleText }) => (
  <div
    style={{
      position: "relative",
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    }}
  >
    {/* LAYER 1: CHỮ KHỔNG LỒ NẰM SAU */}
    <div
      style={{
        position: "absolute",
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 72,
        lineHeight: 0.9,
        color: "rgba(255, 255, 255, 0.2)",
        textAlign: "center",
        textTransform: "uppercase",
        letterSpacing: 2,
        zIndex: 1,
        pointerEvents: "none",
        whiteSpace: "pre-line",
      }}
    >
      {largeText}
    </div>

    {/* LAYER 2: CHỦ THỂ ĐÃ TÁCH NỀN */}
    <div style={{ position: "relative", zIndex: 2 }}>{subjectComponent}</div>

    {/* LAYER 3: PHỤ ĐỀ TRƯỚC MẶT */}
    {subtitleText && (
      <div
        style={{
          position: "absolute",
          bottom: 40,
          zIndex: 3,
          background: "rgba(0, 0, 0, 0.75)",
          backdropFilter: "blur(8px)",
          padding: "6px 16px",
          borderRadius: 8,
          fontSize: 13,
          fontWeight: 700,
          color: "#ffeaa7",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        {subtitleText}
      </div>
    )}
  </div>
);
