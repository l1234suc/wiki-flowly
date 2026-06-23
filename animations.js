// animations.js
gsap.registerPlugin(ScrollTrigger);

// Particle initialization
function initializeParticles() {
  const particles = document.querySelectorAll('.particle');
  particles.forEach((particle, index) => {
    particle.style.left = Math.random() * 100 + '%';
    particle.style.bottom = Math.random() * 50 + '%';
    particle.style.delay = index * 0.1 + 's';
  });
}

// Initialize on load
window.addEventListener('load', initializeParticles);

// ============================================================
// TRIGGER 1: PAIN — CHAOS & SHAKE
// ============================================================
gsap.timeline({
  scrollTrigger: {
    trigger: ".trigger-1",
    start: "top 60%",
    end: "bottom 40%",
    scrub: 1.2,
    markers: false
  }
})
  // Show visual state 1, hide others
  .to(".visual-state-1", { opacity: 1 }, 0)
  .to(".visual-state-2, .visual-state-3, .visual-state-4, .visual-state-5", { opacity: 0 }, 0)
  // Blur dashboard
  .to(".dashboard.blurred-chaos", { 
    opacity: 0.4, 
    filter: "blur(8px)",
    y: -20
  }, 0)
  // Show chaos icons
  .to(".chaos-icons", { 
    opacity: 1, 
    y: 0,
    stagger: 0.1
  }, 0.2)
  // Shake effect
  .to(".chaos-icons .icon", {
    rotation: -3,
    repeat: 3,
    yoyo: true,
    duration: 0.2
  }, 0.5);

// ============================================================
// TRIGGER 2: REALIZATION — CLARITY
// ============================================================
gsap.timeline({
  scrollTrigger: {
    trigger: ".trigger-2",
    start: "top 60%",
    end: "bottom 40%",
    scrub: 1.2,
    markers: false
  }
})
  // Show visual state 2, hide others
  .to(".visual-state-2", { opacity: 1 }, 0)
  .to(".visual-state-1, .visual-state-3, .visual-state-4, .visual-state-5", { opacity: 0 }, 0)
  // Clear dashboard
  .to(".dashboard.clean", { 
    opacity: 1, 
    filter: "blur(0px)",
    y: 0
  }, 0)
  // Animate stat boxes in
  .to(".hero-stats .stat-box", {
    opacity: 1,
    y: 0,
    stagger: 0.1,
    duration: 1
  }, 0.3);

// ============================================================
// TRIGGER 3: SOLUTION — MINDMAP NODES APPEAR
// ============================================================
gsap.timeline({
  scrollTrigger: {
    trigger: ".trigger-3",
    start: "top 60%",
    end: "bottom 40%",
    scrub: 1.2,
    markers: false
  }
})
  // Show visual state 3, hide others
  .to(".visual-state-3", { opacity: 1 }, 0)
  .to(".visual-state-1, .visual-state-2, .visual-state-4, .visual-state-5", { opacity: 0 }, 0)
  // Show mindmap container
  .to(".mindmap-container", { 
    opacity: 1, 
    scale: 1
  }, 0)
  // Animate mindmap nodes in from center
  .from(".mindmap-node", {
    opacity: 0,
    scale: 0,
    rotation: 360,
    stagger: {
      each: 0.15,
      from: "center"
    },
    duration: 0.8
  }, 0.2)
  // Add red glow to low-retention nodes
  .to(".mindmap-node[data-mem='low']", {
    boxShadow: "0 0 20px rgba(176, 64, 64, 0.6)"
  }, 0.5);

// ============================================================
// TRIGGER 4: POWER — DASHBOARD FULL + AI TUTOR
// ============================================================
gsap.timeline({
  scrollTrigger: {
    trigger: ".trigger-4",
    start: "top 60%",
    end: "bottom 40%",
    scrub: 1.2,
    markers: false
  }
})
  // Show visual state 4, hide others
  .to(".visual-state-4", { opacity: 1 }, 0)
  .to(".visual-state-1, .visual-state-2, .visual-state-3, .visual-state-5", { opacity: 0 }, 0)
  // Show full dashboard
  .to(".dashboard.full", { 
    opacity: 1, 
    y: 0
  }, 0)
  // Animate XP bar fill
  .to(".xp-bar", { 
    width: "92%",
    duration: 0.8
  }, 0.2)
  // Animate XP number counter
  .to(".xp-number", {
    textContent: "460",
    snap: { textContent: 1 }
  }, 0.2)
  // Show student avatars
  .to(".avatar", {
    opacity: 1,
    stagger: 0.08,
    duration: 0.6
  }, 0.4)
  // Slide in AI Tutor
  .to(".ai-tutor-sidebar", {
    opacity: 1,
    x: 0,
    duration: 0.8
  }, 0.6)
  // Pulse online dot
  .to(".online-dot", {
    boxShadow: "0 0 10px #52B868",
    repeat: -1,
    yoyo: true
  }, 0);

// ============================================================
// TRIGGER 5: OUTCOME + CTA
// ============================================================
gsap.timeline({
  scrollTrigger: {
    trigger: ".trigger-5",
    start: "top 60%",
    end: "bottom 40%",
    scrub: 1.2,
    markers: false
  }
})
  // Show visual state 5, hide others
  .to(".visual-state-5", { opacity: 1 }, 0)
  .to(".visual-state-1, .visual-state-2, .visual-state-3, .visual-state-4", { opacity: 0 }, 0)
  // Glow effect on dashboard
  .to(".dashboard.glowing", {
    boxShadow: "0 0 60px rgba(200, 134, 30, 0.5)",
    filter: "brightness(1.15)",
    repeat: -1,
    yoyo: true,
    duration: 2
  }, 0)
  // Show CTA button
  .to(".cta-button", {
    opacity: 1,
    y: 0,
    duration: 0.6,
    className: "show"
  }, 0.3)
  // Pulse CTA button
  .to(".cta-button", {
    boxShadow: "0 0 20px rgba(200, 134, 30, 0.6)",
    repeat: -1,
    yoyo: true,
    duration: 1.5
  }, "+=0")
  // Animate particles floating up
  .to(".particle", {
    y: -100,
    opacity: 0,
    duration: 2,
    stagger: 0.05,
    repeat: -1
  }, 0);

// Refresh ScrollTrigger on load
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});

// Optional: Refresh on window resize
window.addEventListener('resize', () => {
  ScrollTrigger.refresh();
});
