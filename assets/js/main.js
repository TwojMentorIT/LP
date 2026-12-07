(function () {
  "use strict";

  /* ---- Header shadow on scroll ---- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile nav toggle ---- */
  const navToggle = document.getElementById("navToggle");
  const actions = document.querySelector(".header-actions");
  if (navToggle && actions) {
    navToggle.addEventListener("click", () => {
      const open = actions.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
      if (open) navToggle.setAttribute("aria-label", "Zamknij menu");
      else navToggle.removeAttribute("aria-label");
    });
  }

  /* ---- Scroll reveal ---- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* ---- Mentors carousel: live data from the app, a 1:1 copy of its "Proponowani" carousel and MentorCard ---- */
  const APP_ORIGIN = "https://app.twojmentor.it";
  const MENTORS_API = APP_ORIGIN + "/api/public/promoted-mentors";
  const MAX_MENTORS = 9;
  const PILL_GAP = 4;
  const SVG_NS = "http://www.w3.org/2000/svg";

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  // Only https URLs (and, for links, only the app host) are rendered, so a bad payload cannot inject a foreign link.
  const safeUrl = (value, allowedOrigin) => {
    try {
      const url = new URL(value);
      if (url.protocol !== "https:") return null;
      if (allowedOrigin && url.origin !== allowedOrigin) return null;
      return url.href;
    } catch (e) {
      return null;
    }
  };

  // Same rule as getInitials() in the app: the first letter of every word of the full name.
  const initials = (name) => name.split(" ").filter(Boolean).map((part) => part.charAt(0).toUpperCase()).join("");

  const svg = (viewBox, className, shapes) => {
    const root = document.createElementNS(SVG_NS, "svg");
    root.setAttribute("viewBox", viewBox);
    root.setAttribute("aria-hidden", "true");
    root.setAttribute("class", className);
    shapes.forEach(([tag, attrs]) => {
      const shape = document.createElementNS(SVG_NS, tag);
      Object.keys(attrs).forEach((key) => shape.setAttribute(key, attrs[key]));
      root.appendChild(shape);
    });
    return root;
  };

  // lucide-react Star, as used by MentorCard.
  const starIcon = () =>
    svg("0 0 24 24", "mc-star", [["polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }]]);

  // Icons of the card's lines, copied from the app (src/components/ui/icons/): [viewBox, stroke width or 0 for a filled icon, paths].
  const LINE_ICONS = {
    // IconBookSaved: "Pierwsza sesja darmowa".
    free: ["0 0 24 24", 0, [
      "M11.9978 22.0795C11.6978 22.0795 11.3978 22.0095 11.1478 21.8695C9.27783 20.8495 5.99781 19.7695 3.93781 19.4995L3.64783 19.4595C2.33783 19.2995 1.25781 18.0695 1.25781 16.7395V4.6595C1.25781 3.8695 1.56782 3.14953 2.13782 2.62953C2.70782 2.10953 3.44778 1.85952 4.22778 1.92952C6.41778 2.10952 9.7378 3.20953 11.6178 4.37953L11.8578 4.51955C11.9278 4.54955 12.0778 4.55955 12.1378 4.51955L12.2978 4.41951C12.9678 3.99951 13.8078 3.5895 14.7278 3.2195C14.9578 3.1295 15.2178 3.15951 15.4278 3.29951C15.6378 3.43951 15.7578 3.66951 15.7578 3.91951V6.5995L16.5878 6.04951C16.8378 5.87951 17.1678 5.87951 17.4178 6.04951L18.2478 6.5995V2.77956C18.2478 2.41956 18.5078 2.1095 18.8578 2.0395C19.1478 1.9895 19.4378 1.94952 19.6978 1.92952C19.7178 1.92952 19.7978 1.92952 19.8178 1.92952C20.5478 1.86952 21.2978 2.11954 21.8578 2.63954C22.4278 3.15954 22.7378 3.87951 22.7378 4.66951V16.7395C22.7378 18.0795 21.6578 19.2995 20.3378 19.4595L20.0078 19.4995C17.9478 19.7695 14.6478 20.8595 12.8178 21.8695C12.5978 22.0095 12.2978 22.0795 11.9978 22.0795ZM3.97778 3.4095C3.65778 3.4095 3.36782 3.51951 3.13782 3.72951C2.88782 3.95951 2.7478 4.2895 2.7478 4.6595V16.7395C2.7478 17.3295 3.25782 17.8995 3.82782 17.9795L4.12781 18.0195C6.37781 18.3195 9.82782 19.4495 11.8278 20.5495C11.9178 20.5895 12.0478 20.5995 12.0978 20.5795C14.1078 19.4695 17.5678 18.3296 19.8278 18.0296L20.1678 17.9895C20.7378 17.9195 21.2478 17.3395 21.2478 16.7495V4.67952C21.2478 4.30952 21.1078 3.98953 20.8578 3.74953C20.6078 3.51953 20.2578 3.40952 19.8978 3.42952C19.8678 3.42952 19.7778 3.42952 19.7578 3.42952V7.99953C19.7578 8.27953 19.6078 8.5295 19.3578 8.6595C19.1078 8.7895 18.8178 8.77952 18.5878 8.61952L17.0078 7.56953L15.4278 8.61952C15.1978 8.76952 14.9078 8.7895 14.6578 8.6595C14.4178 8.5295 14.2578 8.27953 14.2578 7.99953V5.06953C13.8278 5.27953 13.4378 5.48953 13.0978 5.68953L12.9378 5.7895C12.3878 6.1295 11.6078 6.12951 11.0778 5.79951L10.8378 5.64955C9.14783 4.58955 6.06779 3.5695 4.10779 3.4095C4.05779 3.4095 4.01778 3.4095 3.97778 3.4095Z",
      "M12 21.2402C11.59 21.2402 11.25 20.9002 11.25 20.4902V5.49023C11.25 5.08023 11.59 4.74023 12 4.74023C12.41 4.74023 12.75 5.08023 12.75 5.49023V20.4902C12.75 20.9102 12.41 21.2402 12 21.2402Z",
      "M19 8.75048C18.85 8.75048 18.71 8.71047 18.58 8.62047L17 7.57048L15.42 8.62047C15.19 8.77047 14.9 8.79045 14.65 8.66045C14.41 8.53045 14.25 8.28048 14.25 8.00048V3.92046C14.25 3.61046 14.44 3.34045 14.72 3.22045C16.1 2.67045 17.61 2.24046 18.88 2.04046C19.1 2.00046 19.32 2.0705 19.49 2.2105C19.66 2.3505 19.75 2.56051 19.75 2.78051V8.00048C19.75 8.28048 19.6 8.53045 19.35 8.66045C19.24 8.72045 19.12 8.75048 19 8.75048ZM17 5.92046C17.14 5.92046 17.29 5.96046 17.42 6.05046L18.25 6.60045V3.69048C17.45 3.87048 16.58 4.13048 15.75 4.44048V6.60045L16.58 6.05046C16.71 5.96046 16.86 5.92046 17 5.92046Z",
    ]],
    // IconGift: "Program lojalnościowy".
    loyalty: ["0 0 25 24", 1.5, [
      "M20.4687 10H4.46875V18C4.46875 21 5.46875 22 8.46875 22H16.4688C19.4688 22 20.4687 21 20.4687 18V10Z",
      "M22 7V8C22 9.1 21.47 10 20 10H5C3.47 10 3 9.1 3 8V7C3 5.9 3.47 5 5 5H20C21.47 5 22 5.9 22 7Z",
      "M12.1427 5.00141H6.62271C6.28271 4.63141 6.29271 4.06141 6.65271 3.70141L8.07271 2.28141C8.44271 1.91141 9.05271 1.91141 9.42271 2.28141L12.1427 5.00141Z",
      "M18.3716 5.00141H12.8516L15.5716 2.28141C15.9416 1.91141 16.5516 1.91141 16.9216 2.28141L18.3416 3.70141C18.7016 4.06141 18.7116 4.63141 18.3716 5.00141Z",
      "M9.4375 10V15.14C9.4375 15.94 10.3175 16.41 10.9875 15.98L11.9275 15.36C12.2675 15.14 12.6975 15.14 13.0275 15.36L13.9175 15.96C14.5775 16.4 15.4675 15.93 15.4675 15.13V10H9.4375Z",
    ]],
    // IconProfile2User: "Prowadzi sesje grupowe".
    groupSessions: ["0 0 24 24", 1, [
      "M9.16 10.87C9.06 10.86 8.94 10.86 8.83 10.87C6.45 10.79 4.56 8.84 4.56 6.44C4.56 3.99 6.54 2 9 2C11.45 2 13.44 3.99 13.44 6.44C13.43 8.84 11.54 10.79 9.16 10.87Z",
      "M16.41 4C18.35 4 19.91 5.57 19.91 7.5C19.91 9.39 18.41 10.93 16.54 11C16.46 10.99 16.37 10.99 16.28 11",
      "M4.16 14.56C1.74 16.18 1.74 18.82 4.16 20.43C6.91 22.27 11.42 22.27 14.17 20.43C16.59 18.81 16.59 16.17 14.17 14.56C11.43 12.73 6.92 12.73 4.16 14.56Z",
      "M18.34 20C19.06 19.85 19.74 19.56 20.3 19.13C21.86 17.96 21.86 16.03 20.3 14.86C19.75 14.44 19.08 14.16 18.37 14",
    ]],
    // IconPeople: "Prowadzi kanał".
    channel: ["0 0 24 24", 1, [
      "M17.9981 7.16C17.9381 7.15 17.8681 7.15 17.8081 7.16C16.4281 7.11 15.3281 5.98 15.3281 4.58C15.3281 3.15 16.4781 2 17.9081 2C19.3381 2 20.4881 3.16 20.4881 4.58C20.4781 5.98 19.3781 7.11 17.9981 7.16Z",
      "M16.9675 14.4402C18.3375 14.6702 19.8475 14.4302 20.9075 13.7202C22.3175 12.7802 22.3175 11.2402 20.9075 10.3002C19.8375 9.59016 18.3075 9.35016 16.9375 9.59016",
      "M5.97047 7.16C6.03047 7.15 6.10047 7.15 6.16047 7.16C7.54047 7.11 8.64047 5.98 8.64047 4.58C8.64047 3.15 7.49047 2 6.06047 2C4.63047 2 3.48047 3.16 3.48047 4.58C3.49047 5.98 4.59047 7.11 5.97047 7.16Z",
      "M7.0014 14.4402C5.6314 14.6702 4.12141 14.4302 3.06141 13.7202C1.65141 12.7802 1.65141 11.2402 3.06141 10.3002C4.13141 9.59016 5.6614 9.35016 7.0314 9.59016",
      "M11.9981 14.6297C11.9381 14.6197 11.8681 14.6197 11.8081 14.6297C10.4281 14.5797 9.32812 13.4497 9.32812 12.0497C9.32812 10.6197 10.4781 9.46973 11.9081 9.46973C13.3381 9.46973 14.4881 10.6297 14.4881 12.0497C14.4781 13.4497 13.3781 14.5897 11.9981 14.6297Z",
      "M9.08875 17.7794C7.67875 18.7194 7.67875 20.2594 9.08875 21.1994C10.6888 22.2694 13.3087 22.2694 14.9087 21.1994C16.3187 20.2594 16.3187 18.7194 14.9087 17.7794C13.3187 16.7194 10.6888 16.7194 9.08875 17.7794Z",
    ]],
    // IconTeacher: "Zadaje prace domowe".
    homework: ["0 0 24 24", 1.5, [
      "M10.05 2.53 4.03 6.46c-1.93 1.26-1.93 4.08 0 5.34l6.02 3.93c1.08.71 2.86.71 3.94 0l5.99-3.93c1.92-1.26 1.92-4.07 0-5.33l-5.99-3.93c-1.08-.72-2.86-.72-3.94-.01Z",
      "m5.63 13.08-.01 4.69c0 1.27.98 2.63 2.18 3.03l3.19 1.06c.55.18 1.46.18 2.02 0l3.19-1.06c1.2-.4 2.18-1.76 2.18-3.03v-4.64",
      "M21.4 15V9",
    ]],
    // IconMessages: "Stały kontakt".
    contact: ["0 0 24 24", 0, [
      "M12 22.81C11.31 22.81 10.66 22.46 10.2 21.85L8.7 19.85C8.67 19.81 8.55 19.76 8.5 19.75H8C3.83 19.75 1.25 18.62 1.25 13V8C1.25 3.58 3.58 1.25 8 1.25H16C20.42 1.25 22.75 3.58 22.75 8V13C22.75 17.42 20.42 19.75 16 19.75H15.5C15.42 19.75 15.35 19.79 15.3 19.85L13.8 21.85C13.34 22.46 12.69 22.81 12 22.81ZM8 2.75C4.42 2.75 2.75 4.42 2.75 8V13C2.75 17.52 4.3 18.25 8 18.25H8.5C9.01 18.25 9.59 18.54 9.9 18.95L11.4 20.95C11.75 21.41 12.25 21.41 12.6 20.95L14.1 18.95C14.43 18.51 14.95 18.25 15.5 18.25H16C19.58 18.25 21.25 16.58 21.25 13V8C21.25 4.42 19.58 2.75 16 2.75H8Z",
      "M12 12C11.44 12 11 11.55 11 11C11 10.45 11.45 10 12 10C12.55 10 13 10.45 13 11C13 11.55 12.56 12 12 12Z",
      "M16 12C15.44 12 15 11.55 15 11C15 10.45 15.45 10 16 10C16.55 10 17 10.45 17 11C17 11.55 16.56 12 16 12Z",
      "M8 12C7.44 12 7 11.55 7 11C7 10.45 7.45 10 8 10C8.55 10 9 10.45 9 11C9 11.55 8.56 12 8 12Z",
    ]],
    // IconVerrified: the "Top mentor" badge.
    top: ["0 0 24 24", 1.5, [
      "M8.37891 12.0001L10.7889 14.4201L15.6189 9.58008",
      "M10.7489 2.45031C11.4389 1.86031 12.5689 1.86031 13.2689 2.45031L14.8489 3.81031C15.1489 4.07031 15.7089 4.28031 16.1089 4.28031H17.8089C18.8689 4.28031 19.7389 5.15031 19.7389 6.21031V7.91031C19.7389 8.30031 19.9489 8.87031 20.2089 9.17031L21.5689 10.7503C22.1589 11.4403 22.1589 12.5703 21.5689 13.2703L20.2089 14.8503C19.9489 15.1503 19.7389 15.7103 19.7389 16.1103V17.8103C19.7389 18.8703 18.8689 19.7403 17.8089 19.7403H16.1089C15.7189 19.7403 15.1489 19.9503 14.8489 20.2103L13.2689 21.5703C12.5789 22.1603 11.4489 22.1603 10.7489 21.5703L9.16891 20.2103C8.86891 19.9503 8.30891 19.7403 7.90891 19.7403H6.17891C5.11891 19.7403 4.24891 18.8703 4.24891 17.8103V16.1003C4.24891 15.7103 4.03891 15.1503 3.78891 14.8503L2.43891 13.2603C1.85891 12.5703 1.85891 11.4503 2.43891 10.7603L3.78891 9.17031C4.03891 8.87031 4.24891 8.31031 4.24891 7.92031V6.20031C4.24891 5.14031 5.11891 4.27031 6.17891 4.27031H7.90891C8.29891 4.27031 8.86891 4.06031 9.16891 3.80031L10.7489 2.45031Z",
    ]],
    // IconCalendar: "Najbliższy termin".
    calendar: ["0 0 24 24", 1.5, [
      "M8 2V5",
      "M16 2V5",
      "M3.5 9.08984H20.5",
      "M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z",
      "M15.6947 13.6992H15.7037",
      "M15.6947 16.6992H15.7037",
      "M11.9955 13.6992H12.0045",
      "M11.9955 16.6992H12.0045",
      "M8.29431 13.6992H8.30329",
      "M8.29431 16.6992H8.30329",
    ]],
  };

  const lineIcon = (key, className) => {
    const [viewBox, strokeWidth, paths] = LINE_ICONS[key];
    const attrs = strokeWidth
      ? { fill: "none", stroke: "currentColor", "stroke-width": String(strokeWidth), "stroke-linecap": "round", "stroke-linejoin": "round" }
      : { fill: "currentColor" };
    return svg(viewBox, className, paths.map((d) => ["path", Object.assign({ d: d }, attrs)]));
  };

  const skillPill = (tag) => {
    const pill = el("li", "mc-pill");
    // Icons are the app's technology icons exported to /assets/img/tech/<name>.svg ("c#" and "c++" included, hence the encoding).
    // Only a technology the catalog marks as exported, so a pill without a file requests no missing icon.
    if (/^[a-z0-9_+#-]+$/.test(tag.name) && SEARCH_CATALOG.some((group) => group.techs.some((t) => t[0] === tag.name && t[2]))) {
      const icon = el("img", "mc-pill-icon");
      icon.src = "/assets/img/tech/" + encodeURIComponent(tag.name) + ".svg";
      icon.width = 16;
      icon.height = 16;
      icon.alt = "";
      icon.addEventListener("error", () => icon.remove());
      pill.appendChild(icon);
    }
    pill.appendChild(el("span", null, tag.title));
    return pill;
  };

  // Port of countFittingPills (src/components/cards/fit-pills.ts): as many pills as fit on one line, then "+N".
  const fitPills = (list) => {
    const pills = [...list.querySelectorAll(".mc-pill")];
    const prevMore = list.querySelector(".mc-pill-more");
    if (prevMore) prevMore.remove();
    pills.forEach((pill) => { pill.hidden = false; });
    if (!pills.length) return;

    const containerWidth = list.clientWidth;
    const widths = pills.map((pill) => pill.getBoundingClientRect().width);
    const widthOf = (count) => {
      let sum = 0;
      for (let i = 0; i < count; i++) sum += widths[i];
      return count > 0 ? sum + PILL_GAP * (count - 1) : 0;
    };
    if (containerWidth <= 0 || widthOf(pills.length) <= containerWidth) return;

    const more = el("li", "mc-pill mc-pill-more");
    list.appendChild(more);
    const moreWidthFor = (hidden) => {
      more.textContent = "+" + hidden;
      return more.getBoundingClientRect().width;
    };
    let shown = 1;
    for (let count = pills.length - 1; count >= 1; count--) {
      if (widthOf(count) + PILL_GAP + moreWidthFor(pills.length - count) <= containerWidth) {
        shown = count;
        break;
      }
    }
    pills.forEach((pill, i) => { pill.hidden = i >= shown; });
    more.textContent = "+" + (pills.length - shown);
  };

  // formatShortName() in the app: the first name and the surname's initial ("Anna K.").
  const shortName = (first, last) => {
    const initial = last.trim().charAt(0).toUpperCase();
    return initial ? first.trim() + " " + initial + "." : first.trim();
  };

  // MentorFeatures in the app (stacked): the same order, copy and hints on hover.
  const FEATURE_LINES = [
    ["firstSessionFree", "free", "Pierwsza sesja darmowa", null],
    ["loyaltyProgram", "loyalty", "Program lojalnościowy", "Zbieraj pieczątki za odbyte sesje i otrzymuj rabaty"],
    ["groupSessions", "groupSessions", "Prowadzi sesje grupowe", "Możesz umówić się na sesję w małej grupie, razem z innymi uczniami."],
    ["channel", "channel", "Prowadzi kanał", "Mentor ma kanał, do którego możesz dołączyć. Znajdziesz go na profilu mentora."],
    ["homeworkBadge", "homework", "Zadaje prace domowe", "Mentor zadaje uczniom prace domowe między sesjami."],
    ["contactBadge", "contact", "Stały kontakt", "Mentor odpisuje na wiadomości i jest aktywny."],
  ];

  const featureList = (m) => {
    const lines = FEATURE_LINES.filter(([field]) => m[field] === true);
    if (!lines.length) return null;
    const list = el("ul", "mc-features");
    lines.forEach(([, icon, label, hint]) => {
      const item = el("li", icon === "free" ? "mc-feature mc-feature-free" : "mc-feature");
      if (hint) item.title = hint;
      item.append(lineIcon(icon, "mc-feature-icon"), el("span", null, label));
      list.appendChild(item);
    });
    return list;
  };

  // formatNextAvailableDay() in the app ("Środa, 03.12"), from the Warsaw day the feed sends as YYYY-MM-DD.
  const DAY_NAMES = ["niedziela", "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"];
  const nextDayLabel = (day) => {
    const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(typeof day === "string" ? day : "");
    if (!parts) return null;
    const name = DAY_NAMES[new Date(Date.UTC(+parts[1], +parts[2] - 1, +parts[3])).getUTCDay()];
    return name.charAt(0).toUpperCase() + name.slice(1) + ", " + parts[3] + "." + parts[2];
  };

  // NextAvailableSlot in the app: the label with the calendar icon, the day in bold.
  const nextSlot = (m) => {
    const label = nextDayLabel(m.nextAvailableDay);
    if (!label) return null;
    const slot = el("dl", "mc-next");
    const term = el("dt", "mc-next-label");
    term.append(lineIcon("calendar", "mc-feature-icon"), el("span", null, "Najbliższy termin"));
    slot.append(term, el("dd", "mc-next-value", label));
    return slot;
  };

  const renderMentorCard = (m) => {
    const fullName = shortName(m.firstName || "", m.lastName || "");
    const profileUrl = safeUrl(m.profileUrl, APP_ORIGIN);
    if (!fullName || !profileUrl) return null;

    const slide = el("div", "mc-slide");
    const link = el("a", "mc-link");
    link.href = profileUrl;
    const card = el("div", m.isPromoted === true ? "mc-card mc-card-promoted" : "mc-card");
    if (m.isPromoted === true) card.appendChild(el("span", "mc-promoted", "Promowany"));

    const header = el("div", "mc-header");
    const row = el("div", "mc-row");
    const avatar = el("span", "mc-avatar");
    const fallback = () => avatar.appendChild(el("span", "mc-avatar-fallback", initials((m.firstName || "") + " " + (m.lastName || ""))));
    const avatarUrl = safeUrl(m.avatar);
    if (avatarUrl) {
      const img = el("img", "mc-avatar-img");
      img.src = avatarUrl;
      img.alt = fullName + " avatar";
      img.loading = "lazy";
      img.addEventListener("error", () => { img.remove(); fallback(); });
      avatar.appendChild(img);
    } else {
      fallback();
    }
    row.appendChild(avatar);

    const info = el("div", "mc-info");
    const names = el("div", "mc-names");
    names.appendChild(el("h3", "mc-name", fullName));
    names.appendChild(el("p", "mc-spec", m.specializationLabel || ""));
    info.appendChild(names);
    const meta = el("div", "mc-meta");
    if (m.reviewsCount > 0) {
      const rate = el("div", "mc-rate");
      // One decimal, as the app's card shows it.
      rate.appendChild(el("span", "mc-rate-value", Number(m.rating || 0).toFixed(1)));
      rate.appendChild(starIcon());
      rate.appendChild(el("span", null, "(" + m.reviewsCount + ")"));
      meta.appendChild(rate);
    }
    if (m.isTopMentor) {
      const badge = el("span", "mc-badge");
      badge.title = "Tę odznakę nadajemy naszym najlepszym mentorom.";
      badge.append(lineIcon("top", "mc-badge-icon"), el("span", null, "Top mentor"));
      meta.appendChild(badge);
    }
    info.appendChild(meta);
    row.appendChild(info);
    header.appendChild(row);
    card.appendChild(header);

    const content = el("div", "mc-content");
    const tags = Array.isArray(m.skillTags) ? m.skillTags : [];
    if (tags.length) {
      const list = el("ul", "mc-pills");
      tags.forEach((tag) => list.appendChild(skillPill(tag)));
      content.appendChild(list);
    }
    content.appendChild(el("p", "mc-bio", m.bio || ""));
    // The app's "Poziom / Uczniowie" strip is left out (owner, 2026-12-02). The feature list and the next free day
    // sit at the foot, so a stretched card's spare space falls between them and the bio.
    const foot = [featureList(m), nextSlot(m)].filter(Boolean);
    if (foot.length) {
      const footer = el("div", "mc-foot");
      footer.append(...foot);
      content.appendChild(footer);
    }
    card.appendChild(content);

    link.appendChild(card);
    slide.appendChild(link);
    return slide;
  };

  // Prev/next arrows of an .mc-viewport carousel; returns the function that re-reads their state.
  const bindCarouselNav = (viewport, prev, next) => {
    const update = () => {
      const max = viewport.scrollWidth - viewport.clientWidth;
      prev.disabled = viewport.scrollLeft <= 1;
      next.disabled = viewport.scrollLeft >= max - 1;
    };
    // One click moves one card, as Embla's scrollPrev/scrollNext does in the app.
    const step = (dir) => {
      const slide = viewport.querySelector(".mc-slide");
      if (!slide) return;
      const gap = parseFloat(getComputedStyle(slide.parentElement).columnGap) || 0;
      viewport.scrollBy({ left: dir * (slide.getBoundingClientRect().width + gap), behavior: "smooth" });
    };
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    viewport.addEventListener("scroll", update, { passive: true });
    return update;
  };

  const initMentorsCarousel = (viewport, prev, next) => {
    const update = bindCarouselNav(viewport, prev, next);
    const refit = () => viewport.querySelectorAll(".mc-pills").forEach(fitPills);
    let rt;
    window.addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => { refit(); update(); }, 100);
    });
    // Pill widths depend on the web font and the icons, so measure again once both have loaded.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
    window.addEventListener("load", refit);
    refit();
    update();
  };

  const mentorsSection = document.getElementById("mentorzy");
  const mentorsViewport = document.getElementById("mentorsViewport");
  const mentorsTrack = document.getElementById("mentorsTrack");
  const mentorsNav = document.getElementById("mentorsNav");
  const prevMentor = document.getElementById("prevMentor");
  const nextMentor = document.getElementById("nextMentor");
  if (mentorsSection && mentorsViewport && mentorsTrack && mentorsNav && prevMentor && nextMentor && "fetch" in window) {
    fetch(MENTORS_API, { credentials: "omit" })
      .then((res) => (res.ok ? res.json() : null))
      .then((body) => {
        const mentors = body && Array.isArray(body.data) ? body.data : [];
        const slides = mentors.slice(0, MAX_MENTORS).map(renderMentorCard).filter(Boolean);
        if (!slides.length) return;
        slides.forEach((slide) => mentorsTrack.appendChild(slide));
        mentorsNav.hidden = slides.length < 2;
        mentorsSection.hidden = false;
        initMentorsCarousel(mentorsViewport, prevMentor, nextMentor);
      })
      // A failed feed leaves the section hidden; nothing else on the page depends on it.
      .catch(() => {});
  }

  /* ---- Articles carousel: static cards; the arrows show only while some card is out of view ---- */
  const articlesViewport = document.getElementById("articlesViewport");
  const articlesNav = document.getElementById("articlesNav");
  const prevArticle = document.getElementById("prevArticle");
  const nextArticle = document.getElementById("nextArticle");
  if (articlesViewport && articlesNav && prevArticle && nextArticle) {
    const update = bindCarouselNav(articlesViewport, prevArticle, nextArticle);
    const refresh = () => {
      articlesNav.hidden = articlesViewport.scrollWidth <= articlesViewport.clientWidth + 1;
      update();
    };
    let at;
    window.addEventListener("resize", () => {
      clearTimeout(at);
      at = setTimeout(refresh, 100);
    });
    window.addEventListener("load", refresh);
    refresh();
  }

  /* ---- Hero search: a vanilla copy of the app's SearchAutoComplete, submits to the app's results page ---- */
  // Copy of the app's src/utils/constants/technologies.ts: [name, title, has an icon in /assets/img/tech/].
  const SEARCH_CATALOG = [
    { key: "frontend_developer", label: "Frontend Developer", techs: [["html","HTML",1],["css","CSS",1],["javascript","JavaScript",1],["typescript","TypeScript",1],["react","React",1],["angular","Angular",1],["vue","Vue",1],["nextjs","Next.js",0],["tailwind-css","Tailwind CSS",0],["svelte","Svelte",0],["scss","SCSS",0],["redux","Redux",1],["nuxt","Nuxt",1],["astro","Astro",1]] },
    { key: "backend_developer", label: "Backend Developer", techs: [["nodejs","Node.js",1],["php","PHP",1],["ruby","Ruby",1],["python","Python",1],["django","Django",1],["flask","Flask",1],["java","Java",1],["net",".NET",1],["scala","Scala",1],["c","C",1],["c++","C++",1],["c#","C#",1],["golang","Golang",1],["spring","Spring",0],["laravel","Laravel",0],["nestjs","NestJS",0],["fastapi","FastAPI",0],["rust","Rust",0],["symfony","Symfony",1],["ruby-on-rails","Ruby on Rails",1],["express","Express",1],["graphql","GraphQL",1],["rest-api","REST API",0],["microservices","Mikroserwisy",0]] },
    { key: "mobile_developer", label: "Mobile Developer", techs: [["ios","iOS",1],["android","Android",1],["kotlin","Kotlin",1],["swift","Swift",1],["flutter","Flutter",0],["react-native","React Native",0],["jetpack-compose","Jetpack Compose",1],["swiftui","SwiftUI",0],["expo","Expo",1]] },
    { key: "game_developer", label: "Game Developer", techs: [["unreal-engine","Unreal Engine",1],["unity","Unity",1],["godot","Godot",0]] },
    { key: "devops_engineer", label: "Cloud & DevOps", techs: [["aws","AWS",1],["gcp","Google Cloud",1],["azure","Azure",1],["docker","Docker",1],["kubernetes","Kubernetes",1],["macos","MacOS",1],["linux","Linux",1],["windows","Windows",1],["terraform","Terraform",0],["github-actions","CI/CD (GitHub Actions)",0],["git","Git",0],["ansible","Ansible",1],["helm","Helm",1],["gitlab-ci","GitLab CI",1],["jenkins","Jenkins",1],["argocd","Argo CD",1],["prometheus","Prometheus",1],["grafana","Grafana",1],["bash","Bash",1],["nginx","Nginx",1]] },
    { key: "databases", label: "Dane i bazy danych", techs: [["sql","SQL",0],["postgresql","PostgreSQL",1],["mysql","MySQL",1],["mongodb","MongoDB",1],["redis","Redis",1],["pandas","Pandas",1],["apache-spark","Apache Spark",1],["databricks","Databricks",1],["snowflake","Snowflake",1],["dbt","dbt",0],["airflow","Apache Airflow",1],["kafka","Apache Kafka",1],["bigquery","BigQuery",1]] },
    { key: "ai_ml", label: "AI i uczenie maszynowe", techs: [["pytorch","PyTorch",1],["tensorflow","TensorFlow",1],["scikit-learn","scikit-learn",1],["hugging-face","Hugging Face",1],["langchain","LangChain",1],["langgraph","LangGraph",1],["pgvector","pgvector",0],["pinecone","Pinecone",0],["claude-api","Claude API",1],["openai-api","OpenAI API",0],["mcp","MCP (Model Context Protocol)",1]] },
    { key: "security", label: "Cyberbezpieczeństwo", techs: [["burp-suite","Burp Suite",1],["kali-linux","Kali Linux",1],["wireshark","Wireshark",1],["metasploit","Metasploit",1],["splunk","Splunk",1],["microsoft-sentinel","Microsoft Sentinel",0]] },
    { key: "ux_ui_designer", label: "UX/UI Designer", techs: [["figma","Figma",1],["adobe-cc","Adobe CC",1],["axure","Axure",1],["sketch","Sketch",1],["wcag","WCAG / Dostępność",0],["design-systems","Design Systems",0]] },
    { key: "graphics_creative", label: "Grafika i kreacja", techs: [["photoshop","Photoshop",0],["illustrator","Illustrator",0],["indesign","InDesign",0],["affinity","Affinity",0],["canva","Canva",0],["after-effects","After Effects",0],["premiere-pro","Premiere Pro",0],["davinci-resolve","DaVinci Resolve",1],["cinema-4d","Cinema 4D",1],["blender","Blender",1],["rive","Rive",1],["lottie","Lottie",1],["midjourney","Midjourney",0],["runway","Runway",0],["sora","Sora",0],["veo","Veo",0],["elevenlabs","ElevenLabs",1],["suno","Suno",1],["adobe-firefly","Adobe Firefly",0],["leonardo-ai","Leonardo AI",0]] },
    { key: "no_code", label: "Narzędzia No Code", techs: [["webflow","Webflow",1],["framer","Framer",0],["bubble","Bubble",0],["wordpress","WordPress",0],["airtable","Airtable",0],["make","Make",0],["zapier","Zapier",0],["lovable","Lovable",0],["n8n","n8n",1]] },
    { key: "analytics", label: "Analytics", techs: [["business_analytics","Analiza biznesowa",1],["system_analytics","Analiza systemowa",1],["microsoft_power_bi","Microsoft Power BI",1],["oracle_bi","Oracle Business Intelligence",1],["google_analytics","Google Analytics",1],["tableau","Tableau",0],["looker-studio","Looker Studio",0],["excel","Excel",0],["mixpanel","Mixpanel",1],["amplitude","Amplitude",0]] },
    { key: "testing", label: "Testowanie", techs: [["manual_testing","Testowanie manualne",1],["automated_testing","Testowanie automatyczne",1],["pytest","Pytest",1],["selenium","Selenium",1],["playwright","Playwright",0],["cypress","Cypress",0],["postman","Postman",0],["istqb","ISTQB",0],["jmeter","JMeter",1],["k6","k6",1],["appium","Appium",1],["jest","Jest",1],["vitest","Vitest",1],["junit","JUnit",1],["cucumber","Cucumber",1],["robot-framework","Robot Framework",0]] },
    { key: "project_management", label: "Zarządzanie projektami", techs: [["miro","Miro",1],["agile","Agile",1],["scrum","Scrum",1],["asana","Asana",1],["jira","Jira",1],["trello","Trello",1],["notion","Notion",1],["kanban","Kanban",0],["linear","Linear",0],["clickup","ClickUp",0],["confluence","Confluence",1],["azure-devops","Azure DevOps",0],["pmp","PMP",0],["prince2","PRINCE2",0],["safe","SAFe",0]] },
    { key: "ai_tools", label: "Narzędzia AI", techs: [["chatgpt","ChatGPT",0],["claude","Claude",0],["claude-code","Claude Code",0],["cursor","Cursor",0],["github-copilot","GitHub Copilot",0],["gemini","Gemini",1],["openai-codex","OpenAI Codex",0],["daygen","DayGen",1]] },
    { key: "other", label: "Pozostałe", techs: [["data","Data",1],["cybersecurity","Cybersecurity",1],["ai","AI",1],["it_recruiter","Rekrutacja IT",1],["sap","SAP",0],["salesforce","Salesforce",0],["servicenow","ServiceNow",0],["power-apps","Power Apps",0],["power-automate","Power Automate",0],["dynamics-365","Dynamics 365",0],["itil","ITIL",0],["arduino","Arduino",1],["rtos","RTOS",0]] },
  ];
  const SEARCH_RESULTS_URL = APP_ORIGIN + "/mentors/search";
  const CHECK_ICON = '<svg class="search-item-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  /* ---- Category strip: a vanilla copy of the app's TechStack, each tile opens the app's search with that category selected ---- */
  // The app's techCategories (src/utils/constants/technologies.ts) with their Vuesax outline icons (src/components/ui/icons/categories.tsx).
  const CATEGORY_ICONS = {
    frontend_developer: ["M9 13C8.34 13.33 7.79 13.82 7.38 14.43C7.15 14.78 7.15 15.22 7.38 15.57C7.79 16.18 8.34 16.67 9 17", "M15.21 13C15.87 13.33 16.42 13.82 16.83 14.43C17.06 14.78 17.06 15.22 16.83 15.57C16.42 16.18 15.87 16.67 15.21 17", "M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z", "M2.23 8.01L21.45 8"],
    backend_developer: ["M19.32 10H4.69C3.21 10 2.01 8.79 2.01 7.32V4.69C2.01 3.21 3.22 2.01 4.69 2.01H19.32C20.8 2.01 22 3.22 22 4.69V7.32C22 8.79 20.79 10 19.32 10Z", "M19.32 22H4.69C3.21 22 2.01 20.79 2.01 19.32V16.69C2.01 15.21 3.22 14.01 4.69 14.01H19.32C20.8 14.01 22 15.22 22 16.69V19.32C22 20.79 20.79 22 19.32 22Z", "M6 5V7", "M10 5V7", "M6 17V19", "M10 17V19", "M14 6H18", "M14 18H18"],
    mobile_developer: ["M8.93 2L8.96 3.53C8.98 4.34 9.65 5 10.46 5H13.48C14.31 5 14.98 4.32 14.98 3.5V2", "M17 17L15 19L17 21", "M20 17L22 19L20 21", "M13 22H8C4.5 22 3 20 3 17V7C3 4 4.5 2 8 2H16C19.5 2 21 4 21 7V14"],
    game_developer: ["M9.57 12.46L6.52 15.51", "M6.55 12.49L9.6 15.54", ["M13.53 14H13.54", 2], ["M17.47 14H17.48", 2], ["M15.5 15.98V15.96", 2], ["M15.5 12.04V12.02", 2], "M9 22H15C20 22 22 20 22 15V13C22 8 20 6 15 6H9C4 6 2 8 2 13V15C2 20 4 22 9 22Z", "M13.01 2L13 3.01C12.99 3.56 12.55 4 12 4H11.97C11.42 4 10.98 4.45 10.98 5C10.98 5.55 11.43 6 11.98 6H12.98"],
    devops_engineer: ["M6.37 9.51C2.29 9.8 2.3 15.71 6.37 16H16.03C17.2 16.01 18.33 15.57 19.2 14.78C22.06 12.28 20.53 7.28 16.76 6.8C15.41 -1.34 3.62 1.75 6.41 9.51", "M12 16V19", "M14 21C14 22.1 13.1 23 12 23C10.9 23 10 22.1 10 21C10 19.9 10.9 19 12 19C13.1 19 14 19.9 14 21Z", "M18 21H14", "M10 21H6"],
    databases: ["M22 12C22 13.1 21.1 14 20 14C18.9 14 18 13.1 18 12C18 10.9 18.9 10 20 10C21.1 10 22 10.9 22 12Z", "M22 4C22 5.1 21.1 6 20 6C18.9 6 18 5.1 18 4C18 2.9 18.9 2 20 2C21.1 2 22 2.9 22 4Z", "M22 20C22 21.1 21.1 22 20 22C18.9 22 18 21.1 18 20C18 18.9 18.9 18 20 18C21.1 18 22 18.9 22 20Z", "M6 12C6 13.1 5.1 14 4 14C2.9 14 2 13.1 2 12C2 10.9 2.9 10 4 10C5.1 10 6 10.9 6 12Z", "M6 12H18", "M18 4H14C12 4 11 5 11 7V17C11 19 12 20 14 20H18"],
    ai_ml: ["M9.6 20H14.4C18.4 20 20 18.4 20 14.4V9.6C20 5.6 18.4 4 14.4 4H9.6C5.6 4 4 5.6 4 9.6V14.4C4 18.4 5.6 20 9.6 20Z", "M10.5 17H13.5C16 17 17 16 17 13.5V10.5C17 8 16 7 13.5 7H10.5C8 7 7 8 7 10.5V13.5C7 16 8 17 10.5 17Z", "M8.01 4V2", "M12 4V2", "M16 4V2", "M20 8H22", "M20 12H22", "M20 16H22", "M16 20V22", "M12.01 20V22", "M8.01 20V22", "M2 8H4", "M2 12H4", "M2 16H4"],
    security: ["M10.49 2.23L5.5 4.11C4.35 4.54 3.41 5.9 3.41 7.12V14.55C3.41 15.73 4.19 17.28 5.14 17.99L9.44 21.2C10.85 22.26 13.17 22.26 14.58 21.2L18.88 17.99C19.83 17.28 20.61 15.73 20.61 14.55V7.12C20.61 5.89 19.67 4.53 18.52 4.1L13.53 2.23C12.68 1.92 11.32 1.92 10.49 2.23Z", "M14 10.5C14 11.6 13.1 12.5 12 12.5C10.9 12.5 10 11.6 10 10.5C10 9.4 10.9 8.5 12 8.5C13.1 8.5 14 9.4 14 10.5Z", "M12 12.5V15.5"],
    ux_ui_designer: ["M21.81 3.94C20.27 7.78 16.41 13 13.18 15.59L11.21 17.17C10.96 17.35 10.71 17.51 10.43 17.62C10.43 17.44 10.42 17.24 10.39 17.05C10.28 16.21 9.9 15.43 9.23 14.76C8.55 14.08 7.72 13.68 6.87 13.57C6.67 13.56 6.47 13.54 6.27 13.56C6.38 13.25 6.55 12.96 6.76 12.72L8.32 10.75C10.9 7.52 16.14 3.64 19.97 2.11C20.56 1.89 21.13 2.05 21.49 2.42C21.87 2.79 22.05 3.36 21.81 3.94Z", "M10.43 17.62C10.43 18.72 10.01 19.77 9.22 20.57C8.61 21.18 7.78 21.6 6.79 21.73L4.33 22C2.99 22.15 1.84 21.01 2 19.65L2.27 17.19C2.51 15 4.34 13.6 6.28 13.56C6.48 13.55 6.69 13.56 6.88 13.57C7.73 13.68 8.56 14.07 9.24 14.76C9.91 15.43 10.29 16.21 10.4 17.05C10.41 17.24 10.43 17.43 10.43 17.62Z", "M14.24 14.47C14.24 11.86 12.12 9.74 9.51 9.74", "M20.12 12.73L20.86 13.46C22.35 14.95 22.35 16.42 20.86 17.91L17.9 20.87C16.43 22.34 14.94 22.34 13.47 20.87", "M3.11 10.51C1.64 9.02 1.64 7.55 3.11 6.06L6.07 3.1C7.54 1.63 9.03 1.63 10.5 3.1L11.24 3.84", "M11.25 3.85L7.55 7.55", "M20.12 12.73L17.16 15.68"],
    graphics_creative: ["M21.81 3.94c-1.54 3.84-5.4 9.06-8.63 11.65l-1.97 1.58c-.25.18-.5.34-.78.45 0-.18-.01-.38-.04-.57-.11-.84-.49-1.62-1.16-2.29-.68-.68-1.51-1.08-2.36-1.19-.2-.01-.4-.03-.6-.01.11-.31.28-.6.49-.84l1.56-1.97c2.58-3.23 7.82-7.11 11.65-8.64.59-.22 1.16-.06 1.52.31.38.37.56.94.32 1.52z", "M10.43 17.62c0 1.1-.42 2.15-1.21 2.95-.61.61-1.44 1.03-2.43 1.16L4.33 22c-1.34.15-2.49-.99-2.33-2.35l.27-2.46c.24-2.19 2.07-3.59 4.01-3.63.2-.01.41 0 .6.01.85.11 1.68.5 2.36 1.19.67.67 1.05 1.45 1.16 2.29.01.19.03.38.03.57zM14.24 14.47c0-2.61-2.12-4.73-4.73-4.73"],
    no_code: ["M22 8.27V4.23C22 2.64 21.36 2 19.77 2H15.73C14.14 2 13.5 2.64 13.5 4.23V8.27C13.5 9.86 14.14 10.5 15.73 10.5H19.77C21.36 10.5 22 9.86 22 8.27Z", "M10.5 8.52V3.98C10.5 2.57 9.86 2 8.27 2H4.23C2.64 2 2 2.57 2 3.98V8.51C2 9.93 2.64 10.49 4.23 10.49H8.27C9.86 10.5 10.5 9.93 10.5 8.52Z", "M10.5 19.77V15.73C10.5 14.14 9.86 13.5 8.27 13.5H4.23C2.64 13.5 2 14.14 2 15.73V19.77C2 21.36 2.64 22 4.23 22H8.27C9.86 22 10.5 21.36 10.5 19.77Z", "M14.5 17.5H20.5", "M17.5 20.5V14.5"],
    analytics: ["M3 22h18M5.6 8.38H4c-.55 0-1 .45-1 1V18c0 .55.45 1 1 1h1.6c.55 0 1-.45 1-1V9.38c0-.55-.45-1-1-1ZM12.8 5.19h-1.6c-.55 0-1 .45-1 1V18c0 .55.45 1 1 1h1.6c.55 0 1-.45 1-1V6.19c0-.55-.45-1-1-1ZM20 2h-1.6c-.55 0-1 .45-1 1v15c0 .55.45 1 1 1H20c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1Z"],
    testing: ["M12.37 8.88H17.62", "M6.38 8.88L7.13 9.63L9.38 7.38", "M12.37 15.88H17.62", "M6.38 15.88L7.13 16.63L9.38 14.38", "M9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9V15C2 20 4 22 9 22Z"],
    project_management: ["M10.5 19.9V4.1C10.5 2.6 9.86 2 8.27 2H4.23C2.64 2 2 2.6 2 4.1V19.9C2 21.4 2.64 22 4.23 22H8.27C9.86 22 10.5 21.4 10.5 19.9Z", "M22 12.9V4.1C22 2.6 21.36 2 19.77 2H15.73C14.14 2 13.5 2.6 13.5 4.1V12.9C13.5 14.4 14.14 15 15.73 15H19.77C21.36 15 22 14.4 22 12.9Z"],
    ai_tools: ["M17.29 4.14L17.22 7.93C17.21 8.45 17.54 9.14 17.96 9.45L20.44 11.33C22.03 12.53 21.77 14 19.87 14.6L16.64 15.61C16.1 15.78 15.53 16.37 15.39 16.92L14.62 19.86C14.01 22.18 12.49 22.41 11.23 20.37L9.47 17.52C9.15 17 8.39 16.61 7.79 16.64L4.45 16.81C2.06 16.93 1.38 15.55 2.94 13.73L4.92 11.43C5.29 11 5.46 10.2 5.29 9.66L4.28 6.43C3.69 4.53 4.75 3.48 6.64 4.1L9.59 5.07C10.09 5.23 10.84 5.12 11.26 4.81L14.34 2.59C16 1.39 17.33 2.09 17.29 4.14Z", "M21.91 22L18.88 18.97"],
    other: ["M5 10H7C9 10 10 9 10 7V5C10 3 9 2 7 2H5C3 2 2 3 2 5V7C2 9 3 10 5 10Z", "M17 10H19C21 10 22 9 22 7V5C22 3 21 2 19 2H17C15 2 14 3 14 5V7C14 9 15 10 17 10Z", "M17 22H19C21 22 22 21 22 19V17C22 15 21 14 19 14H17C15 14 14 15 14 17V19C14 21 15 22 17 22Z", "M5 22H7C9 22 10 21 10 19V17C10 15 9 14 7 14H5C3 14 2 15 2 17V19C2 21 3 22 5 22Z"],
  };
  // The app's techCategories order, which differs from the search groups' order (No Code before Analytics).
  const CATEGORY_ORDER = ["frontend_developer", "backend_developer", "mobile_developer", "game_developer", "devops_engineer", "databases", "ai_ml", "security", "ux_ui_designer", "graphics_creative", "no_code", "analytics", "testing", "project_management", "ai_tools", "other"];

  const categoryIcon = (key) => {
    const paths = CATEGORY_ICONS[key].map((p) => (Array.isArray(p) ? p : [p, null]));
    const root = svg("0 0 24 24", "tech-strip-icon", paths.map(([d, width]) => ["path", width ? { d: d, "stroke-width": String(width) } : { d: d }]));
    // The outline set strokes with currentColor at 1.5, as outlineIcon() in the app.
    const attrs = { fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round", "stroke-linejoin": "round" };
    Object.keys(attrs).forEach((name) => root.setAttribute(name, attrs[name]));
    return root;
  };

  const techStripWrap = document.getElementById("techStripWrap");
  if (techStripWrap) {
    const viewport = document.getElementById("techStripViewport");
    const prev = document.getElementById("techStripPrev");
    const next = document.getElementById("techStripNext");
    const labels = Object.fromEntries(SEARCH_CATALOG.map((group) => [group.key, group.label]));
    document.getElementById("techStrip").replaceChildren(...CATEGORY_ORDER.filter((key) => labels[key]).map((key) => {
      const tile = el("span", "tech-strip-tile");
      tile.appendChild(categoryIcon(key));
      const link = el("a", "tech-strip-link");
      link.href = SEARCH_RESULTS_URL + "?" + new URLSearchParams({ category: key }).toString();
      const name = el("span", "tech-strip-name", labels[key]);
      name.title = labels[key];
      link.append(tile, name);
      const item = el("li", "tech-strip-item");
      item.appendChild(link);
      return item;
    }));
    // As useScrollEdges in the app: the arrow and fade on a side show only while the strip can scroll that way.
    const updateEdges = () => {
      const left = viewport.scrollLeft > 1;
      const right = viewport.scrollWidth - viewport.clientWidth - viewport.scrollLeft > 1;
      techStripWrap.classList.toggle("can-left", left);
      techStripWrap.classList.toggle("can-right", right);
      prev.hidden = !left;
      next.hidden = !right;
    };
    const scrollStrip = (amount) => viewport.scrollBy({ left: amount, behavior: "smooth" });
    prev.addEventListener("click", () => scrollStrip(-300));
    next.addEventListener("click", () => scrollStrip(300));
    viewport.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    techStripWrap.hidden = false;
    updateEdges();
  }

  const heroSearch = document.getElementById("heroSearch");
  const searchModal = document.getElementById("searchModal");
  if (heroSearch && searchModal && typeof searchModal.showModal === "function") {
    const input = document.getElementById("searchInput");
    const chips = document.getElementById("searchChips");
    const list = document.getElementById("searchList");
    const clearBtn = document.getElementById("searchClear");
    const submitBtn = document.getElementById("searchSubmit");
    const techs = SEARCH_CATALOG.flatMap((group) => group.techs.map(([name, title]) => ({ name, title, category: group.key })));
    const placeholder = input.placeholder;
    let tags = [];
    let emptyState = null;

    const toggleSkill = (name, title) => {
      tags = tags.some((tag) => tag.name === name)
        ? tags.filter((tag) => tag.name !== name)
        : [...tags, { type: "skills", name, title }];
    };
    // Picking a whole category replaces the skills already picked inside it, as in the app.
    const toggleCategory = (key, label) => {
      if (tags.some((tag) => tag.type === "category" && tag.name === key)) {
        tags = tags.filter((tag) => tag.name !== key);
        return;
      }
      const inCategory = (name) => techs.some((tech) => tech.name === name && tech.category === key);
      tags = [...tags.filter((tag) => tag.type !== "skills" || !inCategory(tag.name)), { type: "category", name: key, title: label }];
    };
    const addKeyword = (value) => {
      const name = value.toLowerCase();
      if (!tags.some((tag) => tag.name === name)) tags = [...tags, { type: "keyword", name, title: name }];
    };

    const submit = () => {
      if (!tags.length) return;
      const params = new URLSearchParams();
      ["keyword", "category", "skills"].forEach((type) => {
        const names = tags.filter((tag) => tag.type === type).map((tag) => tag.name);
        if (names.length) params.set(type, names.join(","));
      });
      searchModal.close();
      window.location.assign(SEARCH_RESULTS_URL + "?" + params.toString());
    };

    const render = () => {
      chips.replaceChildren(...tags.map((tag) => {
        const chip = el("li", "search-chip", tag.title);
        const remove = el("button", null, String.fromCharCode(215));
        remove.type = "button";
        remove.setAttribute("aria-label", "Usuń tag " + tag.title);
        remove.addEventListener("click", () => {
          tags = tags.filter((other) => other.name !== tag.name);
          render();
          input.focus();
        });
        chip.appendChild(remove);
        return chip;
      }));
      input.placeholder = tags.length ? "" : placeholder;
      submitBtn.disabled = tags.length === 0;

      const query = input.value.trim().toLowerCase();
      let anyVisible = false;
      list.querySelectorAll(".search-group").forEach((group) => {
        const categorySelected = tags.some((tag) => tag.type === "category" && tag.name === group.dataset.category);
        let groupVisible = false;
        group.querySelectorAll(".search-item").forEach((item) => {
          const matches = !query || item.dataset.search.includes(query);
          item.hidden = !matches;
          groupVisible = groupVisible || matches;
          if (item.dataset.skill) {
            item.disabled = categorySelected;
            item.classList.toggle("is-selected", !categorySelected && tags.some((tag) => tag.name === item.dataset.skill));
          } else {
            item.classList.toggle("is-selected", categorySelected);
          }
          item.setAttribute("aria-pressed", String(item.classList.contains("is-selected")));
        });
        group.hidden = !groupVisible;
        anyVisible = anyVisible || groupVisible;
      });

      emptyState.hidden = anyVisible;
      const addBtn = emptyState.querySelector(".search-item");
      addBtn.hidden = !query;
      addBtn.textContent = 'Dodaj "' + input.value.trim() + '" jako słowo kluczowe';
    };

    const pick = (change) => {
      change();
      input.value = "";
      render();
      input.focus();
    };

    const makeItem = (search, label, onClick, iconName) => {
      const item = el("button", "search-item");
      item.type = "button";
      item.dataset.search = search.toLowerCase();
      if (iconName) {
        const icon = el("img");
        icon.src = "/assets/img/tech/" + encodeURIComponent(iconName) + ".svg";
        icon.alt = "";
        icon.width = 20;
        icon.height = 20;
        icon.loading = "lazy";
        item.appendChild(icon);
      }
      item.appendChild(el("span", null, label));
      item.insertAdjacentHTML("beforeend", CHECK_ICON);
      item.addEventListener("click", onClick);
      return item;
    };

    const buildList = () => {
      SEARCH_CATALOG.forEach((group) => {
        const section = el("div", "search-group");
        section.dataset.category = group.key;
        section.appendChild(el("h3", "search-group-title", group.label));
        section.appendChild(makeItem(group.key + " " + group.label, "Wszystko", () => pick(() => toggleCategory(group.key, group.label))));
        group.techs.forEach(([name, title, hasIcon]) => {
          const item = makeItem(name + " " + title, title, () => pick(() => toggleSkill(name, title)), hasIcon ? name : null);
          item.dataset.skill = name;
          section.appendChild(item);
        });
        list.appendChild(section);
      });
      emptyState = el("div", "search-empty");
      emptyState.appendChild(el("p", null, "Brak wyników"));
      emptyState.appendChild(makeItem("", "", () => {
        addKeyword(input.value.trim());
        pick(() => {});
      }));
      list.appendChild(emptyState);
    };

    heroSearch.addEventListener("click", (e) => {
      e.preventDefault();
      if (!emptyState) buildList();
      render();
      document.body.style.overflow = "hidden";
      searchModal.showModal();
      list.scrollTop = 0;
      // A touch device keeps the list visible instead of covering it with the on-screen keyboard.
      if (window.matchMedia("(hover: hover)").matches) input.focus();
    });

    // Closing discards the draft: the hero trigger never shows chips, because a search leaves the page.
    searchModal.addEventListener("close", () => {
      tags = [];
      input.value = "";
      document.body.style.overflow = "";
    });
    searchModal.addEventListener("click", (e) => { if (e.target === searchModal) searchModal.close(); });
    document.getElementById("searchModalClose").addEventListener("click", () => searchModal.close());
    clearBtn.addEventListener("click", () => pick(() => { tags = []; }));
    submitBtn.addEventListener("click", submit);
    input.addEventListener("input", render);

    const visibleItems = () => [...list.querySelectorAll(".search-item")].filter((item) => !item.hidden && !item.disabled && item.offsetParent !== null);

    input.addEventListener("keydown", (e) => {
      const value = input.value.trim();
      if (e.key === "Enter") {
        e.preventDefault();
        if (!value) { submit(); return; }
        const needle = value.toLowerCase();
        const tech = techs.find((t) => t.name.toLowerCase() === needle || t.title.toLowerCase() === needle);
        const group = SEARCH_CATALOG.find((g) => g.key === needle || g.label.toLowerCase() === needle);
        if (tech) pick(() => toggleSkill(tech.name, tech.title));
        else if (group) pick(() => toggleCategory(group.key, group.label));
        else { addKeyword(value); input.value = ""; submit(); }
      } else if (e.key === "Backspace" && !input.value && tags.length) {
        tags = tags.slice(0, -1);
        render();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        const first = visibleItems()[0];
        if (first) first.focus();
      }
    });
    list.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      const items = visibleItems();
      const next = items.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1);
      if (next < 0) input.focus();
      else if (items[next]) items[next].focus();
    });
  }

  /* ---- Modal: Zapisz się ---- */
  const modal = document.getElementById("signupModal");
  const modalCloseBtn = document.getElementById("modalClose");
  const signupBtns = document.querySelectorAll(".js-signup-open");
  if (modal && signupBtns.length) {
    const openModal = () => {
      modal.removeAttribute("hidden");
      document.body.style.overflow = "hidden";
      modalCloseBtn && modalCloseBtn.focus();
    };
    const closeModal = (trigger) => {
      modal.setAttribute("hidden", "");
      document.body.style.overflow = "";
      if (trigger) trigger.focus();
    };
    let lastTrigger = null;
    signupBtns.forEach((btn) => {
      btn.addEventListener("click", () => { lastTrigger = btn; openModal(); });
    });
    modalCloseBtn && modalCloseBtn.addEventListener("click", () => closeModal(lastTrigger));
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(lastTrigger); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hasAttribute("hidden")) closeModal(lastTrigger); });
  }

  /* ---- FAQ: accordion (one open at a time) ---- */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

})();
