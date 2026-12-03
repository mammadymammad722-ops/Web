(() => {
  "use strict";
  const D = window.SITE_DATA;
  if (!D) {
    document.body.innerHTML = '<main style="padding:2rem;font-family:sans-serif">خطا: فایل اطلاعات سایت بارگذاری نشد.</main>';
    return;
  }
  const $ = id => document.getElementById(id);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  };
  const safeUrl = value => {
    if (!value || typeof value !== "string") return "";
    try {
      const url = new URL(value, window.location.href);
      return ["http:", "https:", "mailto:"].includes(url.protocol) ? value : "";
    } catch { return ""; }
  };
  const addTags = (parent, tags) => {
    const wrap = el("div", "tags");
    (tags || []).forEach(tag => wrap.append(el("span", "", tag)));
    parent.append(wrap);
  };

  document.title = `${D.name} | برنامه‌نویس، پژوهشگر، نویسنده`;
  $("navName").textContent = D.name;
  $("nameEn").textContent = `${D.name} · ${D.nameEn}`;
  $("tagline").textContent = D.tagline;
  $("intro").textContent = D.intro;
  $("contactName").textContent = D.name;
  $("footerName").textContent = `© ${new Date().getFullYear()} ${D.name}`;
  (D.roles || []).forEach(role => $("roles").append(el("span", "", role)));

  (D.paths || []).forEach((path, index) => {
    const card = el("article", `path path-${path.id}`);
    card.dataset.number = path.number || String(index + 1).padStart(2, "0");
    card.append(el("div", "path-no", path.number || `۰${index + 1}`));
    card.append(el("h3", "", path.title), el("p", "", path.text));
    addTags(card, path.tags);
    $("pathList").append(card);
  });

  const education = D.education || {};
  $("edu").textContent = `تحصیل: ${education.degree || "اطلاعات تکمیل نشده"}، ${education.place || "—"}. علایق: ${(education.interests || []).join("، ")}.`;

  (D.achievements || []).forEach(item => {
    const row = el("article", "tl");
    row.append(el("div", "yr", item.year), el("h3", "", item.title), el("div", "res", item.result));
    $("tl").append(row);
  });

  (D.projects || []).forEach(project => {
    const card = el("article", `proj s-${project.status || "done"}`);
    const heading = el("h3", "", project.title);
    heading.append(el("span", "badge", project.statusLabel || ""));
    card.append(heading, el("p", "", project.text));
    addTags(card, project.tags);
    const rawLink = D.links && D.links[project.link] ? D.links[project.link] : project.link;
    const href = safeUrl(rawLink);
    if (href) {
      const link = el("a", "", `${project.linkLabel || "مشاهده پروژه"} ↗`);
      link.href = href;
      if (!href.startsWith("mailto:")) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
      card.append(link);
    }
    $("projList").append(card);
  });

  (D.writing || []).forEach(work => {
    const card = el("article", "book");
    card.append(el("h3", "", work.title), el("p", "", work.note));
    $("books").append(card);
  });
  const universe = D.universe || {};
  $("universe").append(el("h3", "", universe.name || "جهان داستانی"), el("p", "", universe.text || ""));
  addTags($("universe"), universe.works || []);

  $("mediaTitle").textContent = D.media?.title || "رسانه";
  $("mediaText").textContent = D.media?.subscribers || "اطلاعات رسانه تکمیل نشده است.";
  (D.certificates || []).forEach(cert => {
    const href = safeUrl(cert.url);
    const item = href ? el("a", "chip", cert.title) : el("span", "chip empty", `${cert.title} · لینک تأیید نشده`);
    if (href) { item.href = href; item.target = "_blank"; item.rel = "noopener noreferrer"; }
    $("certs").append(item);
  });

  if (D.photo) {
    const href = safeUrl(D.photo);
    if (href) {
      const img = document.createElement("img");
      img.src = href; img.alt = D.name; img.loading = "lazy";
      $("photo").replaceChildren(img);
    }
  }

  const links = [
    ["ایمیل", D.links?.email ? `mailto:${D.links.email}` : ""],
    ["گیت‌هاب", D.links?.github],
    ["لینکدین", D.links?.linkedin],
    ["یوتیوب", D.links?.youtube || D.media?.url]
  ];
  links.forEach(([label, value]) => {
    const href = safeUrl(value);
    if (href) {
      const a = el("a", "chip", label);
      a.href = href;
      if (!href.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      $("links").append(a);
    } else {
      $("links").append(el("span", "chip empty", `${label} · افزودن لینک`));
    }
  });

  const toggle = $("menuToggle");
  const nav = $("navLinks");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "بستن منو" : "باز کردن منو");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
})();