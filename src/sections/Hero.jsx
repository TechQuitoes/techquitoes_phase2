import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import * as THREE from "three";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Compass,
  Cpu,
  Database,
  Globe,
  Layers,
  Megaphone,
  MessageSquare,
  Pause,
  Play,
  Plug,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { useAudience } from "../context/AudienceContext";

const DIGITAL_HERO_CATEGORIES = [
  {
    id: "web-development",
    shortTitle: "Web Development",
    icon: Globe,
    title: "Custom Software & Digital Platforms",
    counter: "CAPABILITY 01 / 08",
    headlinePrefix: "Digital Experiences Built to",
    headlineAccent: "Perform & Scale",
    subcopy:
      "We design and develop responsive, high-performance websites and web applications that strengthen your digital presence, engage audiences and support business growth.",
  },
  {
    id: "ui-ux-design",
    shortTitle: "UI/UX Design",
    icon: Layers,
    title: "Experience Design & Product Strategy",
    counter: "CAPABILITY 02 / 08",
    headlinePrefix: "Design That Connects.",
    headlineAccent: "Experiences That Inspire.",
    subcopy:
      "We create intuitive, visually engaging and user-centric digital experiencesthat simplify interactions, strengthen brand identity and turn visitors into customers.",
  },
  {
    id: "crm-development",
    shortTitle: "CRM Development",
    icon: Activity,
    title: "Connected Business Applications",
    counter: "CAPABILITY 03 / 08",
    headlinePrefix: "Smarter Customer Relationships.",
    headlineAccent: "Better Business Growth.",
    subcopy:
      "We develop customized CRM solutions that streamline customer management, automate business processes and give your teams better visibility into customer relationships.",
  },
  {
    id: "mobile-applications",
    shortTitle: "Mobile Applications",
    icon: Smartphone,
    title: "Mobile Products, Built for Impact",
    counter: "CAPABILITY 04 / 08",
    headlinePrefix: "Bringing Your Business",
    headlineAccent: "Closer to Everyone",
    subcopy:
      "We build feature-rich iOS and Android applications that deliver seamless user experiences, connect customers and create new opportunities for business growth.",
  },
  {
    id: "saas-development",
    shortTitle: "SaaS Development",
    icon: Cpu,
    title: "Custom Software & Digital Platforms",
    counter: "CAPABILITY 05 / 08",
    headlinePrefix: "From Product Vision to",
    headlineAccent: "Scalable SaaS Solutions",
    subcopy:
      "We transform business ideas into secure, scalable and feature-rich SaaS platforms designed to simplify operations, serve customers and grow with your business.",
  },
  {
    id: "cloud-hosting",
    shortTitle: "Cloud & Hosting",
    icon: Cloud,
    title: "Enterprise Workflows & Integration",
    counter: "CAPABILITY 06 / 08",
    headlinePrefix: "Power Your Digital Presence",
    headlineAccent: "with Confidence",
    subcopy:
      "We deliver reliable cloud infrastructure, secure hosting and deployment solutions that keep your applications accessible, scalable and performing at their best.",
  },
  {
    id: "digital-marketing",
    shortTitle: "Digital Marketing",
    icon: Megaphone,
    title: "Experience Design & Product Strategy",
    counter: "CAPABILITY 07 / 08",
    headlinePrefix: "Get Discovered. Build",
    headlineAccent: "Visibility. Drive Growth.",
    subcopy:
      "We help businesses strengthen their online presence through strategic SEO, social media marketing and digital campaigns that attract audiences and generate meaningful engagement.",
  },
  {
    id: "api-integrations",
    shortTitle: "API Integrations",
    icon: Plug,
    title: "Connected Business Applications",
    counter: "CAPABILITY 08 / 08",
    headlinePrefix: "Connect Your Systems.",
    headlineAccent: "Unlock New Possibilities.",
    subcopy:
      "We integrate applications, platforms and business systems through seamless API connections that improve data flow, eliminate silos and enable smarter business operations.",
  },
];

const AI_HERO_CATEGORIES = [
  {
    id: "ai-development",
    shortTitle: "AI Development",
    icon: Sparkles,
    title: "AI Engineering & Intelligent Automation",
    counter: "CAPABILITY 01 / 08",
    headlinePrefix: "Autonomous AI & Scalable",
    headlineAccent: "Intelligence Built to Ship",
    subcopy:
      "We engineer domain-aware AI applications, intelligent systems and production-ready solutions that turn complex business challenges into measurable outcomes.",
  },
  {
    id: "ai-agents",
    shortTitle: "AI Agents",
    icon: Bot,
    title: "AI Engineering & Intelligent Automation",
    counter: "CAPABILITY 02 / 08",
    headlinePrefix: "Intelligent AI Agents That",
    headlineAccent: "Think, Act & Execute",
    subcopy:
      "We build autonomous AI agents and multi-agent systems that understand context, make decisions, interact with tools and execute complex tasks with human oversight.",
  },
  {
    id: "ai-automation",
    shortTitle: "AI Automation",
    icon: Zap,
    title: "Enterprise Workflows & Integration",
    counter: "CAPABILITY 03 / 08",
    headlinePrefix: "Automate Processes.",
    headlineAccent: "Accelerate Possibilities.",
    subcopy:
      "We transform repetitive business operations into intelligent automated workflows using AI-driven decision-making, smart integrations and adaptive automation.",
  },
  {
    id: "rag-pipelines",
    shortTitle: "RAG Pipelines",
    icon: Database,
    title: "AI Engineering & Intelligent Automation",
    counter: "CAPABILITY 04 / 08",
    headlinePrefix: "Turn Enterprise Knowledge",
    headlineAccent: "Into Actionable Intelligence",
    subcopy:
      "We build advanced Retrieval-Augmented Generation (RAG) pipelines that connect AI models with your business data for accurate, contextual and reliable responses.",
  },
  {
    id: "ai-chatbots",
    shortTitle: "AI Chatbots",
    icon: MessageSquare,
    title: "Connected Business Applications",
    counter: "CAPABILITY 05 / 08",
    headlinePrefix: "Conversations That Understand.",
    headlineAccent: " Intelligence That Responds.",
    subcopy:
      "We develop intelligent conversational AI assistants and enterprise chatbots that deliver contextual interactions, automate customer support and make information accessible.",
  },
  {
    id: "llm-integration",
    shortTitle: "LLM Integration",
    icon: Cpu,
    title: "Custom Software & Digital Platforms",
    counter: "CAPABILITY 06 / 08",
    headlinePrefix: "Bring the Power of Large",
    headlineAccent: "Language Models Into Your Business",
    subcopy:
      "We integrate advanced language models into your applications and enterprise systems to enable intelligent interactions, content generation and AI-powered capabilities.",
  },
  {
    id: "ai-consulting",
    shortTitle: "AI Consulting",
    icon: Compass,
    title: "Experience Design & Product Strategy",
    counter: "CAPABILITY 07 / 08",
    headlinePrefix: "From AI Vision to Real-World",
    headlineAccent: "Innovation",
    subcopy:
      "We help businesses identify AI opportunities, define practical strategies, evaluate technologies and transform innovative ideas into scalable AI solutions.",
  },
  {
    id: "intelligent-workflows",
    shortTitle: "Intelligent Workflows",
    icon: Workflow,
    title: "Enterprise Workflows & Integration",
    counter: "CAPABILITY 08 / 08",
    headlinePrefix: "Smarter Workflows.",
    headlineAccent: "Connected Systems. Intelligent Decisions.",
    subcopy:
      "We design AI-powered workflows that connect business applications, automate decision-making and orchestrate complex operations with greater efficiency and control.",
  },
];

const Hero = () => {
  const { audience, themeWaveKey } = useAudience();
  const isDark = audience === "startup";
  const activeCategories = isDark
    ? AI_HERO_CATEGORIES
    : DIGITAL_HERO_CATEGORIES;

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const stageRef = useRef(null);
  const neuralCanvasRef = useRef(null);
  const particleCanvasRef = useRef(null);
  const engineCardRef = useRef(null);
  const mouseGlowRef = useRef(null);
  const themeWaveRef = useRef(null);
  const contentGridRef = useRef(null);
  const orbLeftRef = useRef(null);
  const orbRightRef = useRef(null);
  const orbBottomRef = useRef(null);

  const neuralPulseBoostRef = useRef(0);
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  // Trigger theme wave & morph animations when audience switches
  useEffect(() => {
    setActiveSlide(0);
    if (themeWaveKey === 0) return;

    neuralPulseBoostRef.current = 1;

    const waveEl = themeWaveRef.current;
    if (waveEl) {
      waveEl.classList.remove("animate-theme-wave");
      void waveEl.offsetWidth;
      waveEl.classList.add("animate-theme-wave");
    }

    const gridEl = contentGridRef.current;
    if (gridEl) {
      gridEl.classList.remove("animate-hero-morph");
      void gridEl.offsetWidth;
      gridEl.classList.add("animate-hero-morph");
    }
  }, [themeWaveKey]);

  // Auto-rotate capabilities
  useEffect(() => {
    if (!isPlaying) return undefined;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % activeCategories.length);
    }, 4200);

    return () => clearInterval(timer);
  }, [isPlaying, activeSlide, activeCategories.length]);

  const handleSelectSlide = (nextIdx, userTriggered = true) => {
    const total = activeCategories.length;
    setActiveSlide((nextIdx + total) % total);
    if (userTriggered) {
      neuralPulseBoostRef.current = 0.85;
    }
  };

  // Parallax orbs on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 900) return;
      const y = window.scrollY;
      if (orbLeftRef.current) {
        orbLeftRef.current.style.transform = `translateY(${y * 0.06}px)`;
      }
      if (orbRightRef.current) {
        orbRightRef.current.style.transform = `translateY(${y * -0.05}px)`;
      }
      if (orbBottomRef.current) {
        orbBottomRef.current.style.transform = `translateY(${y * 0.04}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2D Neural Canvas + Mouse Glow + 3D Card Tilt
  useEffect(() => {
    const canvas = neuralCanvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    const mouse = { x: -9999, y: -9999 };

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMouseMove = (e) => {
      const rect = stage.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;

      if (mouseGlowRef.current) {
        mouseGlowRef.current.style.left = `${mouse.x}px`;
        mouseGlowRef.current.style.top = `${mouse.y}px`;
        mouseGlowRef.current.style.opacity = "1";
      }

      const engineCard = engineCardRef.current;
      if (engineCard && window.innerWidth >= 1024) {
        const cRect = engineCard.getBoundingClientRect();
        const relX = (e.clientX - cRect.left) / cRect.width - 0.5;
        const relY = (e.clientY - cRect.top) / cRect.height - 0.5;
        if (Math.abs(relX) < 0.8 && Math.abs(relY) < 0.8) {
          engineCard.style.transform = `perspective(1100px) rotateY(${
            relX * 5
          }deg) rotateX(${-relY * 5}deg)`;
        }
      }
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      if (mouseGlowRef.current) {
        mouseGlowRef.current.style.opacity = "0";
      }
      if (engineCardRef.current) {
        engineCardRef.current.style.transform =
          "perspective(1100px) rotateY(0deg) rotateX(0deg)";
      }
    };

    window.addEventListener("resize", handleResize);
    stage.addEventListener("mousemove", handleMouseMove);
    stage.addEventListener("mouseleave", handleMouseLeave);

    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random() * Math.max(width, 800),
      y: Math.random() * Math.max(height, 600),
      r: Math.random() * 1.4 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
    }));

    const nodes = Array.from({ length: 36 }, () => ({
      x: Math.random() * Math.max(width, 800),
      y: Math.random() * Math.max(height, 600),
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 2 + 1.1,
    }));

    let rafId = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkRef.current;

      if (neuralPulseBoostRef.current > 0) {
        neuralPulseBoostRef.current = Math.max(
          0,
          neuralPulseBoostRef.current - 0.02
        );
      }

      if (dark) {
        const leftGlow = ctx.createRadialGradient(
          0,
          height * 0.42,
          10,
          0,
          height * 0.42,
          width * 0.42
        );
        leftGlow.addColorStop(0, "rgba(55, 48, 163, 0.36)");
        leftGlow.addColorStop(1, "rgba(5, 4, 11, 0)");
        ctx.fillStyle = leftGlow;
        ctx.fillRect(0, 0, width, height);

        const rightGlow = ctx.createRadialGradient(
          width,
          height * 0.5,
          10,
          width,
          height * 0.5,
          width * 0.45
        );
        rightGlow.addColorStop(0, "rgba(88, 28, 135, 0.38)");
        rightGlow.addColorStop(1, "rgba(5, 4, 11, 0)");
        ctx.fillStyle = rightGlow;
        ctx.fillRect(0, 0, width, height);

        stars.forEach((s) => {
          s.phase += s.speed;
          const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
          ctx.beginPath();
          ctx.arc(s.x % width, s.y % height, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(226, 232, 240, ${alpha})`;
          ctx.fill();
        });
      }

      const speedMult = 1 + neuralPulseBoostRef.current * 2.5;
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx * speedMult;
        n.y += n.vy * speedMult;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? "rgba(167, 139, 250, 0.5)"
          : "rgba(109, 40, 217, 0.32)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const n2 = nodes[j];
          const d = Math.hypot(n.x - n2.x, n.y - n2.y);
          if (d < 115) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = dark
              ? `rgba(129, 140, 248, ${(1 - d / 115) * 0.22})`
              : `rgba(124, 58, 237, ${(1 - d / 115) * 0.16})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        const dxm = n.x - mouse.x;
        const dym = n.y - mouse.y;
        const distM = Math.hypot(dxm, dym);
        if (distM < 185) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = dark
            ? `rgba(232, 121, 249, ${(1 - distM / 185) * 0.55})`
            : `rgba(184, 69, 217, ${(1 - distM / 185) * 0.42})`;
          ctx.lineWidth = 1.15;
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      stage.removeEventListener("mousemove", handleMouseMove);
      stage.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Three.js Particle-Q Emblem
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    const host = engineCardRef.current;
    if (!canvas || !host) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const rand = (a, b) => a + Math.random() * (b - a);

    let renderer;
    let geometry;
    let material;
    let resizeObserver;
    let raf = 0;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 0, 7.2);

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
      renderer.setClearColor(0x000000, 0);

      const count = window.innerWidth < 640 ? 1500 : 2600;
      const pos = new Float32Array(count * 3);
      const color = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      const particleTints = new Float32Array(count);

      const particles = [];
      const targets = [];
      const velocities = [];

      const qPathData =
        "M54 14 C30 12, 17 28, 17 48 C17 67, 29 77, 41 83 C46 86, 47 98, 49 112 C51 94, 57 81, 61 65 C63 55, 61 46, 56 46 C52.5 46, 50.5 51, 50.5 60 C50.5 69, 47 73, 42 73 C31.5 73, 26.5 62, 26.5 47 C26.5 31, 35 23, 54 23 C58.5 23, 60.5 21, 60.5 18 C60.5 15.5, 58 14.3, 54 14 Z";
      const svgNS = "http://www.w3.org/2000/svg";
      const samplerSvg = document.createElementNS(svgNS, "svg");
      samplerSvg.setAttribute("viewBox", "0 0 80 120");
      samplerSvg.style.cssText =
        "position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;";
      const samplerPath = document.createElementNS(svgNS, "path");
      samplerPath.setAttribute("d", qPathData);
      samplerPath.setAttribute("fill", "#000");
      samplerSvg.appendChild(samplerPath);
      document.body.appendChild(samplerSvg);

      const qBounds = { x: 17, y: 14, width: 45, height: 98 };
      const qScale = 4.35 / qBounds.height;

      for (let i = 0; i < count; i += 1) {
        let sx;
        let sy;
        let attempts = 0;
        do {
          sx = rand(qBounds.x, qBounds.x + qBounds.width);
          sy = rand(qBounds.y, qBounds.y + qBounds.height);
          attempts += 1;
        } while (
          !samplerPath.isPointInFill(new DOMPoint(sx, sy)) &&
          attempts < 5000
        );

        const x = (sx - (qBounds.x + qBounds.width / 2)) * qScale;
        const y = (qBounds.y + qBounds.height / 2 - sy) * qScale;
        const z = rand(-0.42, 0.42);

        targets.push(new THREE.Vector3(x, y, z));
        particles.push(
          new THREE.Vector3(rand(-5.5, 5.5), rand(-4, 4), rand(-2.5, 2.5))
        );
        velocities.push(new THREE.Vector3());

        const k = i * 3;
        pos[k] = particles[i].x;
        pos[k + 1] = particles[i].y;
        pos[k + 2] = particles[i].z;

        const tint = rand(0.72, 1.0);
        particleTints[i] = tint;
        color[k] = 0.72 * tint;
        color[k + 1] = 0.4 * tint;
        color[k + 2] = 1;
        sizes[i] = rand(1.2, 3.4);
      }
      samplerSvg.remove();

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(color, 3));
      geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

      material = new THREE.PointsMaterial({
        size: 0.038,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });

      const points = new THREE.Points(geometry, material);
      points.scale.set(1.0, 1.0, 1.0);
      scene.add(points);
      scene.add(new THREE.AmbientLight(0x829dff, 1.3));
      const keyLight = new THREE.PointLight(0x6d5cff, 4, 18);
      keyLight.position.set(2, 3, 5);
      scene.add(keyLight);

      const pointer = { x: -999, y: -999, active: false };
      let time = 0;
      let scrollFactor = 0;

      const resize = () => {
        const w = Math.max(1, host.clientWidth);
        const h = Math.max(1, host.clientHeight);
        camera.aspect = w / h;
        camera.position.z = w < 500 ? 8.4 : 7.2;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };

      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      resize();

      const onPointerMove = (event) => {
        const r = canvas.getBoundingClientRect();
        const nx = ((event.clientX - r.left) / r.width) * 2 - 1;
        const ny = -(((event.clientY - r.top) / r.height) * 2 - 1);
        const vFov = THREE.MathUtils.degToRad(camera.fov);
        const viewH = 2 * Math.tan(vFov / 2) * camera.position.z;
        pointer.x = nx * viewH * camera.aspect * 0.5;
        pointer.y = ny * viewH * 0.5;
        pointer.active = true;
      };

      const onPointerLeave = () => {
        pointer.active = false;
        pointer.x = -999;
        pointer.y = -999;
      };

      const onScroll = () => {
        const r = host.getBoundingClientRect();
        scrollFactor = THREE.MathUtils.clamp(
          (window.innerHeight * 0.5 - r.top) / window.innerHeight,
          -1,
          1
        );
      };

      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("scroll", onScroll, { passive: true });

      const render = () => {
        raf = requestAnimationFrame(render);
        time += 0.008;

        const targetPalette = isDarkRef.current
          ? { r: 0.72, g: 0.4, b: 1 }
          : { r: 0.25, g: 0.075, b: 0.52 };

        const arr = geometry.attributes.position.array;
        const colorArr = geometry.attributes.color.array;
        const radius = 1.35;

        for (let i = 0; i < count; i += 1) {
          const p = particles[i];
          const v = velocities[i];
          const target = targets[i];
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy + p.z * p.z);

          let fx = 0;
          let fy = 0;
          let fz = 0;

          if (pointer.active && distance < radius) {
            const force = Math.pow(1 - distance / radius, 2) * 0.19;
            const d = Math.max(distance, 0.001);
            fx = (dx / d) * force * 2.2;
            fy = (dy / d) * force * 2.2;
            fz = (p.z / d) * force;
          }

          const floatY = reducedMotion
            ? 0
            : Math.sin(time * 1.4 + i * 0.017) * 0.006;

          v.x = (v.x + (target.x - p.x) * 0.038 + fx) * 0.88;
          v.y =
            (v.y +
              (target.y + (reducedMotion ? 0 : scrollFactor * 0.13) - p.y) *
                0.038 +
              fy) *
            0.88;
          v.z = (v.z + (target.z - p.z) * 0.038 + fz) * 0.88;

          if (reducedMotion) {
            p.copy(target);
          } else {
            p.x += v.x;
            p.y += v.y + floatY;
            p.z += v.z;
          }

          const k = i * 3;
          arr[k] = p.x;
          arr[k + 1] = p.y;
          arr[k + 2] = p.z;

          const tint = particleTints[i];
          colorArr[k] += (targetPalette.r * tint - colorArr[k]) * 0.045;
          colorArr[k + 1] +=
            (targetPalette.g * tint - colorArr[k + 1]) * 0.045;
          colorArr[k + 2] +=
            (targetPalette.b * tint - colorArr[k + 2]) * 0.045;
        }

        geometry.attributes.position.needsUpdate = true;
        geometry.attributes.color.needsUpdate = true;

        if (!reducedMotion) {
          points.rotation.y =
            Math.sin(time * 0.26) * 0.055 +
            (pointer.active ? pointer.x * 0.01 : 0);
          points.rotation.x =
            (pointer.active ? pointer.y * 0.01 : 0) + scrollFactor * 0.025;
        }

        renderer.render(scene, camera);
      };

      render();

      return () => {
        cancelAnimationFrame(raf);
        resizeObserver?.disconnect();
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("scroll", onScroll);
        geometry?.dispose();
        material?.dispose();
        renderer?.dispose();
      };
    } catch (error) {
      console.warn("Techquitoes particle emblem could not initialize:", error);
      return undefined;
    }
  }, []);

  const currentSlide = activeCategories[activeSlide] || activeCategories[0];

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden"
    >
      <div
        ref={stageRef}
        id="heroParallaxStage"
        className={
          isDark
            ? "relative overflow-hidden bg-[#05040B] pb-10 pt-24 text-white transition-all duration-700 sm:pb-12 sm:pt-28"
            : "relative overflow-hidden bg-gradient-to-br from-[#F6F4FF] via-[#EFEAFF] to-[#FDF2F8] pb-10 pt-24 text-brand-ink transition-all duration-700 sm:pb-12 sm:pt-28"
        }
      >
        <div
          ref={themeWaveRef}
          id="heroThemeWave"
          aria-hidden="true"
          className="pointer-events-none absolute left-1/4 top-1/4 z-10 h-[520px] w-[520px] rounded-full border-2 border-purple-400/50 bg-gradient-to-r from-purple-500/20 via-fuchsia-400/20 to-pink-400/20 opacity-0 blur-xl"
        />

        <div
          ref={mouseGlowRef}
          id="heroMouseGlow"
          aria-hidden="true"
          className={
            isDark
              ? "pointer-events-none absolute z-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-fuchsia-500/15 opacity-0 blur-3xl transition-opacity duration-300"
              : "pointer-events-none absolute z-0 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-400/20 via-fuchsia-300/20 to-pink-300/15 opacity-0 blur-3xl transition-all duration-300"
          }
        />

        <div
          ref={orbLeftRef}
          id="heroOrbLeft"
          className={
            isDark
              ? "parallax-layer pointer-events-none absolute -left-32 -top-24 h-[520px] w-[520px] rounded-full bg-indigo-600/20 blur-[120px] transition-colors duration-700"
              : "parallax-layer pointer-events-none absolute -left-32 -top-20 h-[540px] w-[540px] rounded-full bg-purple-300/35 blur-[110px] transition-colors duration-700"
          }
        />
        <div
          ref={orbRightRef}
          id="heroOrbRight"
          className={
            isDark
              ? "parallax-layer pointer-events-none absolute right-[-8%] top-8 h-[540px] w-[540px] rounded-full bg-purple-600/20 blur-[120px] transition-colors duration-700"
              : "parallax-layer pointer-events-none absolute right-[-8%] top-4 h-[560px] w-[560px] rounded-full bg-pink-200/45 blur-[115px] transition-colors duration-700"
          }
        />
        <div
          ref={orbBottomRef}
          id="heroOrbBottom"
          className={
            isDark
              ? "parallax-layer pointer-events-none absolute bottom-0 left-1/3 h-[300px] w-[440px] rounded-full bg-fuchsia-600/15 blur-[110px] transition-colors duration-700"
              : "parallax-layer pointer-events-none absolute bottom-0 left-1/3 h-[300px] w-[440px] rounded-full bg-indigo-200/35 blur-[100px] transition-colors duration-700"
          }
        />

        <canvas
          ref={neuralCanvasRef}
          id="heroNeuralCanvas"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-95"
        />

        <div
          ref={contentGridRef}
          id="heroContentGrid"
          className="relative z-10 mx-auto grid w-[94%] max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14"
        >
          {/* LEFT CONTENT */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                id="heroEyebrow"
                className={
                  isDark
                    ? "hero-stagger hero-delay-1 inline-flex items-center gap-2.5 rounded-full border border-indigo-400/30 bg-[#131126]/90 px-4 py-1.5 text-xs font-semibold text-indigo-200 shadow-sm backdrop-blur-md transition-colors duration-500"
                    : "hero-stagger hero-delay-1 inline-flex items-center gap-2.5 rounded-full border border-purple-200/90 bg-white/85 px-4 py-1.5 text-xs font-semibold text-brand-violet shadow-sm backdrop-blur-md transition-colors duration-500"
                }
              >
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#8B5CF6]" />
                <span id="heroEyebrowText">{currentSlide.title}</span>
                <span className="opacity-35">|</span>
                <span
                  id="heroSlideCounterBadge"
                  className="font-mono text-[11px] tracking-wider opacity-90"
                >
                  {currentSlide.counter}
                </span>
              </div>
            </div>

            <h1
              id="hero-heading"
              className={
                isDark
                  ? "hero-stagger hero-delay-2 tq-hero-title text-white transition-colors duration-500"
                  : "hero-stagger hero-delay-2 tq-hero-title text-brand-ink transition-colors duration-500"
              }
            >
              <span
                key={`prefix-${currentSlide.id}`}
                id="heroMainTitlePrefix"
                className="hero-prefix-enter"
              >
                {currentSlide.headlinePrefix}
              </span>
              <span className="mt-1.5 block">
                <span
                  key={`accent-${currentSlide.id}`}
                  id="heroAnimatedPhrase"
                  className={
                    isDark
                      ? "animate-word-swap bg-gradient-to-r from-[#A78BFA] via-[#E879F9] to-[#FB7185] bg-clip-text text-transparent"
                      : "animate-word-swap bg-gradient-to-r from-[#6D28D9] via-[#B845D9] to-[#F43F8E] bg-clip-text text-transparent"
                  }
                >
                  {currentSlide.headlineAccent}
                </span>
              </span>
            </h1>

            <p
              key={`subcopy-${currentSlide.id}`}
              id="heroSubcopy"
              className={
                isDark
                  ? "hero-stagger hero-delay-3 hero-copy-enter max-w-xl font-body text-sm leading-[1.68] text-slate-300/95 transition-colors duration-500 sm:text-[16px]"
                  : "hero-stagger hero-delay-3 hero-copy-enter max-w-xl font-body text-sm leading-[1.68] text-brand-slate transition-colors duration-500 sm:text-[16px]"
              }
            >
              {currentSlide.subcopy}
            </p>

            {/* Capability Matrix Pills */}
            <div
              id="heroCapabilityMatrix"
              className="hero-stagger hero-delay-3 flex flex-wrap items-center gap-2 pt-0.5"
            >
              {activeCategories.map((cat, idx) => {
                const Icon = cat.icon;
                const isActive = idx === activeSlide;

                const activeClass = isDark
                  ? "bg-gradient-to-r from-[#7B5CFF]/35 via-[#B845D9]/30 to-[#F43F8E]/30 border-purple-400/75 text-white shadow-sm"
                  : "bg-gradient-to-r from-[#6D28D9] via-[#B845D9] to-[#F43F8E] border-transparent text-white shadow-pillGlow";
                const idleClass = isDark
                  ? "bg-white/[0.05] hover:bg-white/[0.11] border-white/12 text-slate-300 hover:text-white"
                  : "bg-white/85 hover:bg-white border-purple-200/85 text-brand-ink hover:border-purple-300";

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectSlide(idx, true)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-left transition-all ${
                      isActive ? activeClass : idleClass
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isActive
                          ? "text-white"
                          : isDark
                          ? "text-indigo-300"
                          : "text-brand-violet"
                      }`}
                    />
                    <span className="whitespace-nowrap font-display text-[11px] font-semibold">
                      {cat.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="hero-stagger hero-delay-4 flex flex-wrap items-center gap-3.5 pt-1">
              <a
                id="heroPrimaryCta"
                href="#contact"
                className={
                  isDark
                    ? "inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7B5CFF] via-[#B845D9] to-[#F43F8E] px-6 py-3.5 font-display text-xs font-bold text-white shadow-pillGlow transition-all hover:brightness-110 active:scale-[0.98] sm:text-sm"
                    : "inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#6D28D9] via-[#B845D9] to-[#F43F8E] px-6 py-3.5 font-display text-xs font-bold text-white shadow-pillGlow transition-all hover:brightness-110 active:scale-[0.98] sm:text-sm"
                }
              >
                <span>Let’s Build What’s Next</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                id="heroSecondaryCta"
                to="/case-study"
                className={
                  isDark
                    ? "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-6 py-3.5 font-display text-xs font-semibold text-slate-100 backdrop-blur-md transition-all hover:bg-white/[0.14] sm:text-sm"
                    : "inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-6 py-3.5 font-display text-xs font-semibold text-brand-ink shadow-sm transition-all hover:bg-white sm:text-sm"
                }
              >
                <span>Explore Our Capabilities</span>
                <ArrowUpRight
                  className={`h-4 w-4 ${
                    isDark ? "text-purple-300" : "text-brand-violet"
                  }`}
                />
              </Link>
            </div>

            {/* Trust Line */}
            <div
              id="heroTrustLine"
              className={
                isDark
                  ? "hero-stagger hero-delay-5 flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-slate-300/90"
                  : "hero-stagger hero-delay-5 flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-brand-slate"
              }
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="text-amber-400">★</span> 4.9 Client Rating
              </span>
              <span className="opacity-30">•</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Mutual
                NDA &amp; 100% IP Ownership
              </span>
              <span className="opacity-30">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-purple-400" /> 24hr Scope
                Proposal
              </span>
            </div>
          </div>

          {/* RIGHT 3D PARTICLE-Q EMBLEM */}
          <div
            id="heroCarouselShowcase"
            className="relative flex min-h-[340px] w-full items-center justify-center overflow-visible sm:min-h-[440px] lg:min-h-[560px]"
          >
            <div
              ref={engineCardRef}
              id="heroEngineCard"
              className="relative h-[340px] w-full overflow-visible sm:h-[440px] lg:h-[560px]"
            >
              <canvas
                ref={particleCanvasRef}
                id="tqParticleCanvas"
                className="tq-particle-canvas absolute inset-0 h-full w-full"
                role="img"
                aria-label="Interactive three-dimensional Techquitoes stylized Q logo mark made from glowing particles"
              />
            </div>
          </div>
        </div>

        {/* BOTTOM CAROUSEL CONTROLS & SCROLL CUE */}
        <div className="relative z-20 mt-8 flex flex-col items-center gap-2 sm:mt-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              id="heroSlidePrevBtn"
              aria-label="Previous capability"
              onClick={() => handleSelectSlide(activeSlide - 1, true)}
              className={
                isDark
                  ? "flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
                  : "flex h-9 w-9 items-center justify-center rounded-full border border-purple-200 bg-white/80 text-brand-ink transition-colors hover:bg-white"
              }
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex flex-col items-center gap-1.5">
              <div id="heroCarouselDots" className="flex items-center gap-2">
                {activeCategories.map((cat, idx) => {
                  const active = idx === activeSlide;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => handleSelectSlide(idx, true)}
                      className={
                        isDark
                          ? active
                            ? "hero-dot h-2.5 w-2.5 rounded-full bg-[#7C5CFF] transition-all"
                            : "hero-dot h-2 w-2 rounded-full bg-white/25 transition-all hover:bg-white/50"
                          : active
                          ? "hero-dot h-2.5 w-2.5 rounded-full bg-brand-violet transition-all"
                          : "hero-dot h-2 w-2 rounded-full bg-purple-300 transition-all hover:bg-purple-400"
                      }
                    />
                  );
                })}
              </div>
              <span
                className={`text-[9px] font-bold uppercase tracking-[0.26em] ${
                  isDark ? "text-slate-400" : "text-brand-slate"
                }`}
              >
                EXPLORE CAPABILITIES
              </span>
            </div>

            <button
              type="button"
              id="heroAutoplayToggle"
              aria-label={
                isPlaying
                  ? "Pause hero service rotation"
                  : "Play hero service rotation"
              }
              aria-pressed={isPlaying}
              title={
                isPlaying
                  ? "Pause automatic service rotation"
                  : "Resume automatic service rotation"
              }
              onClick={() => setIsPlaying((prev) => !prev)}
              className={
                isDark
                  ? "flex h-10 w-10 items-center justify-center rounded-full border border-purple-300/30 bg-gradient-to-br from-[#7B5CFF]/20 to-[#B845D9]/20 text-purple-100 shadow-[0_0_22px_rgba(139,92,246,0.14)] transition-all hover:from-[#7B5CFF]/35 hover:to-[#B845D9]/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05040B]"
                  : "flex h-10 w-10 items-center justify-center rounded-full border border-purple-300/60 bg-white/85 text-brand-violet shadow-sm transition-all hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              }
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              id="heroSlideNextBtn"
              aria-label="Next capability"
              onClick={() => handleSelectSlide(activeSlide + 1, true)}
              className={
                isDark
                  ? "flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 transition-colors hover:bg-white/15 hover:text-white"
                  : "flex h-9 w-9 items-center justify-center rounded-full border border-purple-200 bg-white/80 text-brand-ink transition-colors hover:bg-white"
              }
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <a
            href="#about"
            aria-label="Scroll Down"
            className={`group mt-0.5 flex flex-col items-center transition-colors ${
              isDark
                ? "text-slate-400 hover:text-white"
                : "text-brand-slate hover:text-brand-ink"
            }`}
          >
            <span className="flex h-8 w-5 items-start justify-center rounded-full border border-indigo-400/50 p-1">
              <span className="h-2 w-1 animate-bounce rounded-full bg-[#7C5CFF]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
