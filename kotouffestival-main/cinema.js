(function () {
  "use strict";
  /* Respecte le site : sans GSAP/ScrollTrigger ou avec « réduire les animations », rien ne change. */
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  var $ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var add = function (cls, parent) { var d = document.createElement("div"); d.className = cls; d.setAttribute("aria-hidden", "true"); (parent || document.body).appendChild(d); return d; };
  var hero = document.querySelector(".hero");

  /* ---------- Pellicule : grain, barres, progression ---------- */
  add("cine-grain");
  var barT = add("cine-bar t"), barB = add("cine-bar b");
  var prog = add("cine-progress");
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: function (s) { prog.style.transform = "scaleX(" + s.progress.toFixed(4) + ")"; } });

  if (hero) {
    add("cine-vig", hero);
    add("cine-beam", hero);
    var dim = add("cine-dim", hero);
    /* Au défilement : les barres se retirent, le hero s'assombrit et recule (travelling arrière) */
    gsap.to([barT, barB], { scaleY: 0, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "30% top", scrub: true } });
    gsap.to(dim, { opacity: 0.65, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-media", { scale: 1.12, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-content", { yPercent: -18, opacity: 0.1, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "75% top", scrub: true } });
  }

  /* ---------- Défilement : mise au point des images, rideau sur la galerie ---------- */
  $(".apropos-media img, .activ-top img, .event-feature .media img").forEach(function (img) {
    gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "center 60%", scrub: true } });
  });
  $(".apropos-media img, .event-feature .media img").forEach(function (img) {
    gsap.fromTo(img, { filter: "blur(7px)" }, { filter: "blur(0px)", ease: "none", clearProps: "filter", scrollTrigger: { trigger: img, start: "top 95%", end: "top 55%", scrub: true } });
  });
  $(".gal-item").forEach(function (it) {
    gsap.from(it, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: { trigger: it, start: "top 92%", once: true } });
  });

  /* ---------- Chapitres : sous-titre bref à chaque nouvelle section ---------- */
  var chapters = [["apropos", "II", "Chniya Hkeytou"], ["activites", "III", "Activités"], ["evenements", "IV", "Événements"], ["kotouf-programme", "V", "Programme"], ["galerie", "VI", "Galerie"], ["actualites", "VII", "Actualités"], ["don", "VIII", "Faire un don"], ["benevole", "IX", "Bénévolat"], ["contact", "X", "Contact"]];
  var cap = add("cine-chapter"), capTimer = null;
  chapters.forEach(function (c) {
    var el = document.getElementById(c[0]);
    if (!el) return;
    ScrollTrigger.create({ trigger: el, start: "top 55%", onEnter: show, onEnterBack: show });
    function show() {
      cap.innerHTML = "<i>" + c[1] + "</i>" + c[2];
      cap.classList.add("on");
      clearTimeout(capTimer);
      capTimer = setTimeout(function () { cap.classList.remove("on"); }, 2600);
    }
  });

  /* ---------- Ouverture : la porte bleue s'ouvre sur le hero (une fois par visite) ---------- */
  var seen = false;
  try { seen = sessionStorage.getItem("kotouf-cine") === "1"; } catch (e) {}
  if (!seen && hero && !window.KFX_INTRO) {
    try { sessionStorage.setItem("kotouf-cine", "1"); } catch (e) {}
    var els = ".hero h1, .hero .lead, .hero-actions .btn, .hero .scroll-cue";
    gsap.killTweensOf(els);
    gsap.set(els, { opacity: 0, y: 30 });
    var o = document.createElement("div");
    o.className = "cine-intro";
    o.setAttribute("aria-hidden", "true");
    o.innerHTML = '<div class="cine-door l"></div><div class="cine-door r"></div><div class="cine-plaque"><b>قطوف</b><span>Kotouf · Festival des Littératures du Sud</span></div>';
    document.body.appendChild(o);
    document.documentElement.classList.add("cine-lock");
    var block = function (e) { e.preventDefault(); e.stopImmediatePropagation(); };
    window.addEventListener("wheel", block, { capture: true, passive: false });
    window.addEventListener("touchmove", block, { capture: true, passive: false });
    var shown = false;
    var show = function () {
      if (shown) return; shown = true;
      gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "power3.out", overwrite: true, clearProps: "transform,opacity" });
    };
    var done = false;
    var end = function () {
      if (done) return; done = true;
      show();
      window.removeEventListener("wheel", block, { capture: true });
      window.removeEventListener("touchmove", block, { capture: true });
      o.remove();
      document.documentElement.classList.remove("cine-lock");
      ScrollTrigger.refresh();
    };
    var tl = gsap.timeline({ onComplete: end });
    tl.from(".cine-plaque", { opacity: 0, y: 24, duration: 0.9, ease: "power3.out" })
      .to(".cine-plaque", { opacity: 0, duration: 0.4 }, "+=0.7")
      .to(".cine-door.l", { rotateY: -108, duration: 1.8, ease: "power3.inOut" }, ">-0.05")
      .to(".cine-door.r", { rotateY: 108, duration: 1.8, ease: "power3.inOut" }, "<")
      .add(show, "<+=0.9");
    o.addEventListener("click", function () { tl.progress(1); });
    setTimeout(end, 9000); /* sécurité : ne jamais bloquer le site */
  }

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();
