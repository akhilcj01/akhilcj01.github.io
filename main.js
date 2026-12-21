(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isHome = document.body.classList.contains("home");

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function show(el) { el.classList.add("is-in"); }

  var introKey = "akhil-intro-v3";
  var playIntro = isHome && !reduceMotion && !sessionStorage.getItem(introKey);
  if (playIntro) {
    document.documentElement.classList.add("intro-play");
    window.requestAnimationFrame(function () {
      document.documentElement.classList.add("is-ready");
    });
    sessionStorage.setItem(introKey, "1");
    window.setTimeout(function () {
      document.querySelectorAll(".hero-item").forEach(show);
    }, 80);
  } else {
    document.querySelectorAll(".hero-item").forEach(show);
  }

  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(show);
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { observer.observe(el); });
  }

  if (!reduceMotion) {
    document.querySelectorAll(".project-row, .work-item, .build-card, .case-art").forEach(function (row) {
      var art = row.querySelector(".project-art img, img");
      row.addEventListener("pointermove", function (event) {
        if (!art) return;
        var rect = row.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        art.style.animation = "none";
        art.style.transform = "translateY(-6px) scale(1.02) rotateX(" + (-y * 4) + "deg) rotateY(" + (x * 5) + "deg)";
      });
      row.addEventListener("pointerleave", function () {
        if (!art) return;
        art.style.transform = "";
        art.style.animation = "";
      });
    });
  }

  var progressBar = document.querySelector(".read-progress");
  var progress = progressBar && progressBar.querySelector("span");
  if (progressBar && progress) {
    var updateProgress = function () {
      var y = window.scrollY || window.pageYOffset || 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = 0;
      if (y > 0 && max > 0) pct = Math.min(100, (y / max) * 100);
      var active = y > 0 && pct > 0;
      progress.style.width = (active ? pct : 0) + "%";
      progressBar.classList.toggle("is-active", active);
      progressBar.style.opacity = active ? "1" : "0";
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
  }

  var tocLinks = document.querySelectorAll(".case-toc a");
  var sections = [];
  tocLinks.forEach(function (link) {
    var section = document.getElementById(link.getAttribute("href").slice(1));
    if (section) sections.push({ link: link, section: section });
  });
  if (sections.length) {
    var setActive = function () {
      var current = sections[0];
      sections.forEach(function (item) {
        if (item.section.getBoundingClientRect().top <= 120) current = item;
      });
      sections.forEach(function (item) {
        item.link.classList.toggle("is-active", item === current);
      });
    };
    setActive();
    window.addEventListener("scroll", setActive, { passive: true });
  }

  document.querySelectorAll(".tradeoff > button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.parentElement;
      var open = card.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  document.querySelectorAll(".workflow").forEach(function (workflow) {
    var tabs = workflow.querySelectorAll("[role='tab']");
    var panels = workflow.querySelectorAll("[role='tabpanel']");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (other) {
          other.setAttribute("aria-selected", other === tab ? "true" : "false");
        });
        panels.forEach(function (panel) {
          panel.hidden = panel.getAttribute("aria-labelledby") !== tab.id;
        });
      });
    });
  });

  var lb = document.getElementById("lightbox");
  var img = document.getElementById("lb-img");
  if (!lb || !img || typeof lb.showModal !== "function") return;

  document.querySelectorAll(".zoom").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var inner = btn.querySelector("img");
      img.classList.remove("is-ready");
      img.src = btn.getAttribute("data-full");
      img.alt = inner ? inner.alt : "";
      lb.showModal();
      if (img.complete) img.classList.add("is-ready");
      else img.onload = function () { img.classList.add("is-ready"); };
    });
  });

  lb.addEventListener("click", function () { lb.close(); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lb.open) lb.close();
  });
})();
