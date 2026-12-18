"use client";

import { useEffect } from "react";

export default function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let observer: IntersectionObserver | undefined;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealItems.forEach((element) => observer?.observe(element));
    } else {
      revealItems.forEach((element) => element.classList.add("is-visible"));
    }

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cursor = document.createElement("div");
    cursor.className = "premium-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.innerHTML = '<span class="cursor-star">✳</span><span class="cursor-label">EXPLORE</span>';
    if (finePointer && !reduceMotion) document.body.appendChild(cursor);

    const magneticItems = Array.from(document.querySelectorAll<HTMLElement>(
      ".button, .nav nav a, .nav-availability, .project-links a, .brand, .social-row a"
    ));
    magneticItems.forEach((element) => element.classList.add("magnetic-target"));

    const onPointerMove = (event: PointerEvent) => {
      if (cursor.isConnected) {
        cursor.style.setProperty("--cursor-x", event.clientX + "px");
        cursor.style.setProperty("--cursor-y", event.clientY + "px");
        cursor.classList.add("cursor-ready");
      }

      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(".project-card") : null;
      document.querySelectorAll<HTMLElement>(".project-card.is-tilting").forEach((card) => {
        if (card !== target) card.classList.remove("is-tilting");
      });
      if (target && !reduceMotion) {
        const rect = target.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rotateY = (x - 0.5) * 8;
        const rotateX = (0.5 - y) * 8;
        target.style.setProperty("--tilt-x", rotateX.toFixed(2) + "deg");
        target.style.setProperty("--tilt-y", rotateY.toFixed(2) + "deg");
        target.style.setProperty("--shine-x", (x * 100).toFixed(1) + "%");
        target.style.setProperty("--shine-y", (y * 100).toFixed(1) + "%");
        target.classList.add("is-tilting");
      }

      magneticItems.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const inside = event.clientX >= rect.left - 24 && event.clientX <= rect.right + 24 &&
          event.clientY >= rect.top - 24 && event.clientY <= rect.bottom + 24;
        if (!inside || reduceMotion) {
          element.style.removeProperty("--mag-x");
          element.style.removeProperty("--mag-y");
          return;
        }
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        element.style.setProperty("--mag-x", (dx * 0.12).toFixed(1) + "px");
        element.style.setProperty("--mag-y", (dy * 0.12).toFixed(1) + "px");
      });
    };

    const onPointerLeave = () => {
      cursor.classList.remove("cursor-ready", "cursor-active");
      document.querySelectorAll<HTMLElement>(".project-card.is-tilting").forEach((card) => card.classList.remove("is-tilting"));
      magneticItems.forEach((element) => {
        element.style.removeProperty("--mag-x");
        element.style.removeProperty("--mag-y");
      });
    };
    const onPointerOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      cursor.classList.toggle("cursor-active", !!target?.closest("a, button, input, [role='button']"));
      cursor.classList.toggle("cursor-card", !!target?.closest(".project-card"));
    };

    if (finePointer && !reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerover", onPointerOver);
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    }

    const canvas = document.createElement("canvas");
    canvas.className = "particle-canvas";
    canvas.setAttribute("aria-hidden", "true");
    const context = canvas.getContext("2d");
    let frame = 0;
    let particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    let width = 0;
    let height = 0;
    const pointer = { x: -1000, y: -1000 };

    const resizeCanvas = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      context?.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(46, Math.max(20, Math.floor(width / 30)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24, vy: (Math.random() - 0.5) * 0.24,
        size: Math.random() * 1.6 + 0.7
      }));
    };

    const onParticlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const drawParticles = () => {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;
        const dx = pointer.x - particle.x;
        const dy = pointer.y - particle.y;
        const distanceToPointer = Math.hypot(dx, dy);
        if (distanceToPointer < 115) {
          particle.x -= dx * 0.0008;
          particle.y -= dy * 0.0008;
        }
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fillStyle = "rgba(38, 121, 201, 0.48)";
        context.fill();
        for (let next = index + 1; next < particles.length; next++) {
          const other = particles[next];
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (distance < 105) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = "rgba(38, 121, 201, " + ((1 - distance / 105) * 0.16) + ")";
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      });
      frame = window.requestAnimationFrame(drawParticles);
    };

    if (!reduceMotion && window.innerWidth > 600 && context) {
      document.body.appendChild(canvas);
      resizeCanvas();
      frame = window.requestAnimationFrame(drawParticles);
      window.addEventListener("resize", resizeCanvas, { passive: true });
      window.addEventListener("pointermove", onParticlePointerMove, { passive: true });
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", onParticlePointerMove);
      window.cancelAnimationFrame(frame);
      cursor.remove();
      canvas.remove();
      magneticItems.forEach((element) => {
        element.classList.remove("magnetic-target");
        element.style.removeProperty("--mag-x");
        element.style.removeProperty("--mag-y");
      });
    };
  }, []);

  return null;
}
