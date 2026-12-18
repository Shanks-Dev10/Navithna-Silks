/* Sri Navithna Silks – portfolio */
(() => {
  /* ======== EDIT HERE ======== */
  // WhatsApp number with country code, digits only (e.g. 919876543210)
  const WHATSAPP = "+916381532986";

  // Gallery: file in /images, category (sarees | salwars | kids), caption
  const PHOTOS = [
    ["15.webp", "sarees", "Orange silk saree with green border"],
    ["7.webp", "salwars", "Pink embroidered anarkali with dupatta"],
    ["2.webp", "kids", "Satin party frocks with bow – 4 colours"],
    ["17.webp", "sarees", "Turquoise & olive temple-border saree"],
    ["12.webp", "salwars", "Red brocade kurti with sharara"],
    ["8.webp", "salwars", "Black leaf-print sleeveless kurti set"],
    ["16.webp", "sarees", "Coral saree with black pallu"],
    ["3.webp", "kids", "Lace top & pleated skirt set"],
    ["10.webp", "salwars", "Sky blue brocade sharara set"],
    ["4.jpg", "sarees", "Soft silk sarees with zari border"],
    ["13.webp", "salwars", "Maroon peacock-print anarkali"],
    ["18.webp", "sarees", "Parrot green saree with purple pallu"],
    ["6.jpg", "kids", "Peach sequinned salwar for girls"],
    ["11.webp", "salwars", "Purple brocade sharara set"],
    ["19.webp", "sarees", "Pink saree with teal border"],
    ["9.webp", "salwars", "Black kurti with leaf embroidery"],
    ["14.webp", "salwars", "Navy peacock-print anarkali"],
    ["5.jpg", "salwars", "Embroidered salwar sets – in store"],
    ["20.webp", "bridal", "Red & gold Banarasi bridal saree"],
    ["21.webp", "bridal", "Peach lehenga with red embroidered dupatta"],
    ["22.webp", "bridal", "Maroon bridal saree with stone-work border"],
    ["23.webp", "bridal", "Gold embroidered bridal lehenga"],
    ["24.webp", "bridal", "Maroon velvet bridal look"],
    ["25.webp", "bridal", "Fuchsia bridal lehenga with orange dupatta"],
    ["26.webp", "bridal", "Red embroidered bridal lehenga"],
  ];
  const CAT = {
    bridal: "Bridal",
    sarees: "Sarees",
    salwars: "Salwars & Kurtis",
    kids: "Kids' Wear",
  };
  /* =========================== */

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // WhatsApp links
  $$(".js-wa").forEach((a) => {
    a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Sri Navithna Silks, I would like to know more about your collection.")}`;
    a.target = "_blank";
    a.rel = "noopener";
  });

  // marquee
  const words = [
    ["Silk Sarees", "சாரீஸ்"],
    ["Salwar Sets", "சல்வார்ஸ்"],
    ["Anarkali"],
    ["Sharara Sets"],
    ["Cotton Kurtis"],
    ["Kids Wear", "குழந்தைகள்"],
  ];
  const sep = '<svg><use href="#i-lotus"/></svg>';
  const row = words
    .map(([e, t]) => `${e}${t ? ` <i class="ta">${t}</i>` : ""}${sep}`)
    .join("");
  $("#marquee").innerHTML = `<span>${row}</span><span>${row}</span>`;

  /* ---------- gallery ---------- */
  const masonry = $("#masonry");
  masonry.innerHTML = PHOTOS.map(
    ([f, c, t], i) => `
    <button class="tile" data-cat="${c}" data-i="${i}" aria-label="View: ${t}">
      <img src="images/${f}" alt="${t}" loading="lazy">
      <span class="zoom"><svg class="icon"><use href="#i-zoom"/></svg></span>
      <figcaption><small>${CAT[c]}</small>${t}</figcaption>
    </button>`,
  ).join("");

  const counts = { all: PHOTOS.length };
  PHOTOS.forEach(([, c]) => (counts[c] = (counts[c] || 0) + 1));
  $$("#filters button").forEach(
    (b) => ($("sup", b).textContent = counts[b.dataset.filter] || 0),
  );
  $$("[data-count]").forEach((s) => (s.textContent = counts[s.dataset.count]));
  // $("#total").textContent = PHOTOS.length;

  let current = "all";
  const filter = (cat) => {
    current = cat;
    $$("#filters button").forEach((b) =>
      b.classList.toggle("active", b.dataset.filter === cat),
    );
    $$(".tile").forEach((t, n) => {
      const show = cat === "all" || t.dataset.cat === cat;
      t.hidden = !show;
      if (show) {
        t.style.animation = "none";
        t.offsetHeight;
        t.style.animation = "";
        t.style.animationDelay = `${(n % 8) * 40}ms`;
      }
    });
  };
  $$("#filters button").forEach(
    (b) => (b.onclick = () => filter(b.dataset.filter)),
  );
  $$("[data-go]").forEach(
    (b) =>
      (b.onclick = () => {
        filter(b.dataset.go);
        $("#gallery").scrollIntoView({ behavior: "smooth" });
      }),
  );

  /* ---------- lightbox ---------- */
  const lb = $("#lb"),
    img = $("#lb-img");
  let list = [],
    pos = 0;
  const show = () => {
    const [f, c, t] = PHOTOS[list[pos]];
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = `images/${f}`;
      img.alt = t;
    }, 120);
    img.onload = () => (img.style.opacity = 1);
    $("#lb-cat").textContent = CAT[c];
    $("#lb-title").textContent = t;
    $("#lb-count").textContent = `${pos + 1} / ${list.length}`;
  };
  const open = (i) => {
    list = PHOTOS.map((p, n) => n).filter(
      (n) => current === "all" || PHOTOS[n][1] === current,
    );
    pos = Math.max(0, list.indexOf(i));
    show();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    $(".close", lb).focus();
  };
  const close = () => {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  };
  const step = (d) => {
    pos = (pos + d + list.length) % list.length;
    show();
  };
  masonry.addEventListener("click", (e) => {
    const t = e.target.closest(".tile");
    if (t) open(+t.dataset.i);
  });
  lb.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lb]");
    if (b)
      ({ close, prev: () => step(-1), next: () => step(1) })[b.dataset.lb]();
    else if (e.target === lb || e.target.classList.contains("stage")) close();
  });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  let sx = 0;
  lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), {
    passive: true,
  });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  });

  /* ---------- brand film ---------- */
  // const vp = $("#vplayer"),
  //   vpv = $("#vp-video"),
  //   bg = $(".film-bg");
  // const markMissing = () => {
  //   vpv.hidden = true;
  //   $("#vp-missing").hidden = false;
  // };
  // $("source", vpv).addEventListener("error", markMissing);
  // $("#play-film").onclick = () => {
  //   vp.classList.add("open");
  //   document.body.style.overflow = "hidden";
  //   if (!vpv.hidden) {
  //     vpv.load();
  //     vpv.play().catch(() => {});
  //   }
  // };
  // const closeVp = () => {
  //   vp.classList.remove("open");
  //   vpv.pause();
  //   document.body.style.overflow = "";
  // };
  // vp.addEventListener("click", (e) => {
  //   if (
  //     e.target.closest("[data-vp]") ||
  //     e.target === vp ||
  //     e.target.classList.contains("stage")
  //   )
  //     closeVp();
  // });
  // addEventListener("keydown", (e) => {
  //   if (e.key === "Escape" && vp.classList.contains("open")) closeVp();
  // });
  // // only play the background clip while it is on screen
  // new IntersectionObserver(([en]) => {
  //   en.isIntersecting ? bg.play().catch(() => {}) : bg.pause();
  // }).observe(bg);

  /* ---------- header, nav, scroll ---------- */
  const header = $("#header"),
    toTop = $("#to-top"),
    burger = $("#burger"),
    mnav = $("#mnav");
  const links = $$(".nav a"),
    secs = links.map((a) => $(a.getAttribute("href")));
  const onScroll = () => {
    header.classList.toggle("scrolled", scrollY > 40);
    toTop.classList.toggle("show", scrollY > 700);
    let idx = 0;
    secs.forEach((s, i) => {
      if (s && s.getBoundingClientRect().top < 140) idx = i;
    });
    links.forEach((a, i) => a.classList.toggle("active", i === idx));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  burger.onclick = () => {
    const o = mnav.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
    $("use", burger).setAttribute("href", o ? "#i-x" : "#i-menu");
    if (o) header.classList.add("scrolled");
  };
  $$("a", mnav).forEach(
    (a) =>
      (a.onclick = () => {
        mnav.classList.remove("open");
        $("use", burger).setAttribute("href", "#i-menu");
        burger.setAttribute("aria-expanded", false);
      }),
  );

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      }),
    { threshold: 0.12 },
  );
  $$(".reveal").forEach((el) => io.observe(el));

  $("#yr").textContent = new Date().getFullYear();
})();
