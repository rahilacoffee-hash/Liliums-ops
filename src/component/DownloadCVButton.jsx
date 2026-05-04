import { useState } from "react";
import { FaDownload } from "react-icons/fa";

const perimeter = 2 * (200 + 56); // width + height of button = 512

export default function DownloadCVButton({ children }) {
  const [hovered, setHovered] = useState(false);

  return (
    
     <>

      {/* Button */}
      <div
        style={{ position: "relative", display: "inline-block" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* SVG animated border */}
        <svg
          width="200"
          height="56"
          viewBox="0 0 200 56"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            pointerEvents: "none",
            overflow: "visible",
          }}
        >
          <defs>
            <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-primary)" />
              <stop offset="50%" stopColor="#fff8e7" />
              <stop offset="100%" stopColor="var(--color-primary)" />
            </linearGradient>
          </defs>
          <rect
            x="1"
            y="1"
            width="198"
            height="54"
            rx="4"
            ry="4"
            fill="none"
            stroke="url(#borderGrad)"
            strokeWidth="1.5"
            strokeDasharray={perimeter}
            strokeDashoffset={hovered ? 0 : perimeter}
            style={{
              transition: "stroke-dashoffset 0.8s cubic-bezier(0.77, 0, 0.175, 1)",
            }}
          />
        </svg>

        {/* The button itself */}
        <button
          style={{
            width: "200px",
            height: "56px",
            background: hovered ? "rgba(212,168,83,0.07)" : "transparent",
            border: "1px solid #2a2a2a",
            borderRadius: "20px",
            color: hovered ? "var(--color-primary)" : "#888",
            fontSize: "11px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            transition: "color 0.4s ease, background 0.4s ease",
            outline: "none",
          }}
        >
          {children}
        
        </button>
      </div>

      
      

      </>
    
  );
}