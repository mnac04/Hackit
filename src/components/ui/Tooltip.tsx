"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";

interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
  side?: "top" | "bottom" | "left" | "right";
  delay?: number;
}

export default function Tooltip({
  content,
  children,
  side = "top",
  delay = 300,
}: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<HTMLElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const show = useCallback(() => {
    timerRef.current = setTimeout(() => {
      const el = triggerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const GAP = 8;
      let x = 0, y = 0;
      switch (side) {
        case "top":    x = r.left + r.width / 2; y = r.top - GAP; break;
        case "bottom": x = r.left + r.width / 2; y = r.bottom + GAP; break;
        case "left":   x = r.left - GAP; y = r.top + r.height / 2; break;
        case "right":  x = r.right + GAP; y = r.top + r.height / 2; break;
      }
      setCoords({ x, y });
      setVisible(true);
    }, delay);
  }, [side, delay]);

  const hide = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setVisible(false);
  }, []);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const child = children as React.ReactElement<React.HTMLAttributes<HTMLElement> & { ref?: React.Ref<HTMLElement> }>;

  const trigger = {
    ...child,
    props: {
      ...child.props,
      ref: triggerRef,
      onMouseEnter: (e: React.MouseEvent<HTMLElement>) => {
        show();
        child.props.onMouseEnter?.(e);
      },
      onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
        hide();
        child.props.onMouseLeave?.(e);
      },
      onFocus: (e: React.FocusEvent<HTMLElement>) => {
        show();
        child.props.onFocus?.(e);
      },
      onBlur: (e: React.FocusEvent<HTMLElement>) => {
        hide();
        child.props.onBlur?.(e);
      },
    },
  };

  const alignX =
    side === "left" ? "right" : side === "right" ? "left" : "center";
  const alignY =
    side === "top" ? "bottom" : side === "bottom" ? "top" : "center";

  return (
    <>
      {trigger}
      {mounted && visible &&
        createPortal(
          <div
            role="tooltip"
            style={{
              position: "fixed",
              zIndex: 9999,
              left: coords.x,
              top: coords.y,
              transform: `translate(${alignX === "center" ? "-50%" : alignX === "right" ? "-100%" : "0"}, ${alignY === "center" ? "-50%" : alignY === "bottom" ? "-100%" : "0"})`,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                background: "rgba(13,14,17,0.96)",
                border: "1px solid rgba(255,255,255,.18)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                borderRadius: 10,
                padding: "7px 12px",
                fontSize: 12,
                fontFamily: "var(--font-hanken), system-ui, sans-serif",
                color: "#f4f3ef",
                whiteSpace: "nowrap",
                boxShadow: "0 8px 24px rgba(0,0,0,.5)",
                maxWidth: 240,
                whiteSpaceCollapse: "preserve",
              } as React.CSSProperties}
            >
              {content}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
