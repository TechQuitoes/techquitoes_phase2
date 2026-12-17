import React, { useEffect, useRef } from "react";

const PHRASES = [
  "Slow & steady, zero bugs! 🐢",
  "Need an MVP? Let’s sprint!",
  "100% IP ownership ahead →",
  "Exploring techquitoes...",
  "Click me for turbo mode ⚡",
];

const RoamingTortoise = () => {
  const tortoiseRef = useRef(null);
  const rigRef = useRef(null);
  const bubbleRef = useRef(null);

  const stateRef = useRef({
    x: 42,
    y:
      typeof window !== "undefined"
        ? Math.max(120, window.innerHeight - 64)
        : 500,
    vx: 0.85,
    vy: 0,
    facing: 1,
    mode: "walk", // 'walk' | 'sprint' | 'hide' | 'pause'
    modeTimer: 0,
    phraseIdx: 0,
  });

  const bubbleTimeoutRef = useRef(null);

  useEffect(() => {
    const tortoise = tortoiseRef.current;
    const rig = rigRef.current;
    const bubble = bubbleRef.current;
    if (!tortoise || !rig) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const state = stateRef.current;

    const showSpeech = (text) => {
      if (!bubble) return;
      bubble.textContent = text;
      bubble.classList.add("is-visible");
      clearTimeout(bubbleTimeoutRef.current);
      bubbleTimeoutRef.current = setTimeout(() => {
        bubble.classList.remove("is-visible");
      }, 2300);
    };

    const pickNextDirection = () => {
      const marginX = 36;
      const marginTop = 96;
      const marginBottom = 56;
      const maxX = Math.max(marginX + 60, window.innerWidth - 96);
      const maxY = Math.max(marginTop + 60, window.innerHeight - marginBottom);

      const targetX = marginX + Math.random() * (maxX - marginX);
      const targetY =
        Math.random() < 0.55
          ? maxY - Math.random() * 18
          : marginTop + Math.random() * (maxY - marginTop);

      const dx = targetX - state.x;
      const dy = targetY - state.y;
      const dist = Math.hypot(dx, dy) || 1;
      const baseSpeed = state.mode === "sprint" ? 2.45 : 0.78;
      state.vx = (dx / dist) * baseSpeed;
      state.vy = (dy / dist) * baseSpeed;
      if (Math.abs(state.vx) > 0.08) {
        state.facing = state.vx >= 0 ? 1 : -1;
      }
    };

    const syncClasses = () => {
      tortoise.classList.toggle(
        "is-walking",
        state.mode === "walk" || state.mode === "sprint"
      );
      tortoise.classList.toggle("is-sprinting", state.mode === "sprint");
      tortoise.classList.toggle("is-hiding", state.mode === "hide");
    };

    const triggerInteraction = () => {
      if (state.mode === "hide") {
        state.mode = "sprint";
        state.modeTimer = 170;
        pickNextDirection();
        showSpeech("Turbo mode activated! ⚡");
      } else if (state.mode === "walk") {
        state.mode = "sprint";
        state.modeTimer = 180;
        const speed = Math.hypot(state.vx, state.vy) || 1;
        state.vx = (state.vx / speed) * 2.5;
        state.vy = (state.vy / speed) * 2.5;
        showSpeech(PHRASES[state.phraseIdx % PHRASES.length]);
        state.phraseIdx += 1;
      } else {
        state.mode = "hide";
        state.modeTimer = 95;
        showSpeech("Peekaboo! 🐢");
      }
      syncClasses();
    };

    const onClick = (e) => {
      e.stopPropagation();
      triggerInteraction();
    };

    const onKeyDown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerInteraction();
      }
    };

    tortoise.addEventListener("click", onClick);
    tortoise.addEventListener("keydown", onKeyDown);

    pickNextDirection();
    syncClasses();

    let rafId = 0;

    const step = () => {
      if (!prefersReduced) {
        if (state.modeTimer > 0) {
          state.modeTimer -= 1;
          if (state.modeTimer === 0) {
            state.mode = "walk";
            pickNextDirection();
            syncClasses();
          }
        } else if (Math.random() < 0.0045) {
          state.mode = "pause";
          state.modeTimer = 75;
          syncClasses();
        }

        if (state.mode === "walk" || state.mode === "sprint") {
          state.x += state.vx;
          state.y += state.vy;

          const minX = 16;
          const maxX = Math.max(80, window.innerWidth - 84);
          const minY = 84;
          const maxY = Math.max(140, window.innerHeight - 52);

          if (state.x <= minX) {
            state.x = minX;
            state.vx = Math.abs(state.vx);
            state.facing = 1;
          } else if (state.x >= maxX) {
            state.x = maxX;
            state.vx = -Math.abs(state.vx);
            state.facing = -1;
          }

          if (state.y <= minY) {
            state.y = minY;
            state.vy = Math.abs(state.vy);
          } else if (state.y >= maxY) {
            state.y = maxY;
            state.vy = -Math.abs(state.vy);
          }
        }
      }

      tortoise.style.transform = `translate3d(${state.x.toFixed(
        1
      )}px, ${state.y.toFixed(1)}px, 0)`;
      rig.style.transform = `scaleX(${state.facing})`;

      if (bubble) {
        const bx = Math.min(
          window.innerWidth - 190,
          Math.max(12, state.x - 24)
        );
        const by = Math.max(76, state.y - 32);
        bubble.style.left = `${bx.toFixed(0)}px`;
        bubble.style.top = `${by.toFixed(0)}px`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(bubbleTimeoutRef.current);
      tortoise.removeEventListener("click", onClick);
      tortoise.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <div
        ref={tortoiseRef}
        id="tqRoamingTortoise"
        role="button"
        tabIndex={0}
        aria-label="Interactive Techquitoes Tortoise Mascot — click to sprint or hide"
        title="Click me to sprint!"
        className="is-walking"
      >
        <div ref={rigRef} id="tqTortoiseRig" className="tortoise-rig">
          <svg
            viewBox="0 0 74 44"
            className="h-full w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="tqShellGrad" cx="42%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#8A9A5B" />
                <stop offset="42%" stopColor="#556B2F" />
                <stop offset="82%" stopColor="#3B4721" />
                <stop offset="100%" stopColor="#272D17" />
              </radialGradient>
              <linearGradient
                id="tqShellRim"
                x1="10"
                y1="24"
                x2="50"
                y2="27"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#C89D54" />
                <stop offset="50%" stopColor="#DFB873" />
                <stop offset="100%" stopColor="#A67C37" />
              </linearGradient>
              <linearGradient id="tqSkinGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7D9254" />
                <stop offset="100%" stopColor="#526334" />
              </linearGradient>
            </defs>

            <ellipse
              cx="32"
              cy="39"
              rx="22"
              ry="2.6"
              fill="rgba(15, 23, 42, 0.22)"
            />

            <path d="M12 24.5 L4.5 23 L11 27.5 Z" fill="#5B6E3A" />

            <g className="tortoise-leg-back">
              <rect
                x="16"
                y="25"
                width="8"
                height="12"
                rx="3.8"
                fill="url(#tqSkinGrad)"
              />
              <ellipse cx="20.5" cy="36.5" rx="4.6" ry="2.2" fill="#46542B" />
              <circle cx="23.8" cy="37.2" r="0.85" fill="#E7DEC8" />
              <circle cx="22.1" cy="37.6" r="0.85" fill="#E7DEC8" />
            </g>

            <g className="tortoise-leg-front">
              <rect
                x="39"
                y="25"
                width="8"
                height="12"
                rx="3.8"
                fill="url(#tqSkinGrad)"
              />
              <ellipse cx="43.5" cy="36.5" rx="4.6" ry="2.2" fill="#46542B" />
              <circle cx="46.8" cy="37.2" r="0.85" fill="#E7DEC8" />
              <circle cx="45.1" cy="37.6" r="0.85" fill="#E7DEC8" />
            </g>

            <g className="tortoise-head-group">
              <path
                d="M47 22.5 Q54 21.5 57.5 17.5"
                stroke="#687C44"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <ellipse cx="61" cy="17" rx="6.6" ry="5" fill="url(#tqSkinGrad)" />
              <ellipse
                cx="59.4"
                cy="18.2"
                rx="2"
                ry="1.2"
                fill="#B59B5C"
                opacity="0.65"
              />
              <circle cx="62.5" cy="15.5" r="1.5" fill="#1C1917" />
              <circle cx="63" cy="15.1" r="0.52" fill="#FFFFFF" />
              <path
                d="M62 18.8 Q64.4 19.6 66.2 18.2"
                stroke="#364220"
                strokeWidth="1.15"
                strokeLinecap="round"
              />
            </g>

            <g className="tortoise-shell-group">
              <path
                d="M11 25 C11 10.5, 49 10.5, 49 25 Z"
                fill="url(#tqShellGrad)"
              />
              <path
                d="M23 14.5 L30 12.2 L37 14.5 L37 20 L30 22.2 L23 20 Z"
                fill="#8C6D33"
                fillOpacity="0.32"
                stroke="#D9B978"
                strokeWidth="1.15"
                strokeOpacity="0.82"
              />
              <path
                d="M23 14.5 L15.5 17.8 M37 14.5 L44.5 17.8 M23 20 L17.5 24.5 M37 20 L42.5 24.5 M30 12.2 L30 10.8"
                stroke="#D9B978"
                strokeWidth="1.05"
                strokeOpacity="0.68"
              />
              <path
                d="M19 14.5 C24 11.8, 33 11.8, 38 14"
                stroke="#DCE5B8"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.45"
              />
              <rect
                x="9.5"
                y="24"
                width="41"
                height="3.8"
                rx="1.9"
                fill="url(#tqShellRim)"
                stroke="#6E5222"
                strokeWidth="0.6"
              />
            </g>
          </svg>
        </div>
      </div>

      <div
        ref={bubbleRef}
        id="tqTortoiseBubble"
        className="whitespace-nowrap rounded-full border border-purple-400/40 bg-slate-900/95 px-3 py-1 font-display text-[11px] font-semibold text-white shadow-lg"
      >
        Speedy shipping! 🐢
      </div>
    </>
  );
};

export default RoamingTortoise;
