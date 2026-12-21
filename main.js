(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  function show(el) {
    el.classList.add("is-in");
  }

  var heroItems = document.querySelectorAll(".hero-item");
  if (reduceMotion) {
    heroItems.forEach(show);
  } else {
    heroItems.forEach(function (el, i) {
      window.setTimeout(function () { show(el); }, 80 + i * 90);
    });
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
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { observer.observe(el); });
  }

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
      if (img.complete) {
        img.classList.add("is-ready");
      } else {
        img.onload = function () { img.classList.add("is-ready"); };
      }
    });
  });

  lb.addEventListener("click", function () { lb.close(); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lb.open) lb.close();
  });
})();
