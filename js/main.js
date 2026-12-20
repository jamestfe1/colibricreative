const projects = [
  {
    name: "Brand Strategy & Identity",
    summary: "Define what makes your business different and give it a recognizable voice and visual identity.",
    tiers: [
      ["Brand Clarity", 350, "Audience, positioning, differentiation, and messaging recommendations."],
      ["Brand Foundation", 950, "Strategy, voice, core messages, visual direction, and essential identity assets."],
      ["Brand System", 1800, "A full identity system, brand applications, guidelines, and rollout support."],
    ],
  },
  {
    name: "Marketing Operations",
    summary: "Simplify how your team manages requests, approvals, and handoffs across tools.",
    tiers: [
      ["Workflow Review", 275, "Map existing processes, gather team feedback, and prioritize friction points."],
      ["Workflow Design", 650, "Design roles, handoffs, intake, approvals, and an implementation plan."],
      ["Systems Implementation", 1500, "Build a shared workflow, document the process, and help your team adopt it."],
    ],
  },
  {
    name: "Digital Strategy & Websites",
    summary: "Build a clear path from the first visit to an inquiry or booking.",
    tiers: [
      ["Digital Roadmap", 300, "Assess your digital presence, goals, and audience journey to prioritize improvements."],
      ["Website Strategy", 650, "Plan site structure, pages, content, calls to action, booking paths, and development."],
      ["Digital Presence Build", 1800, "Design and build the site, including core pages, conversion paths, and launch support."],
    ],
  },
  {
    name: "Content, Social & Search",
    summary: "Help people discover your business through useful content, social channels, search, and AI answers.",
    tiers: [
      ["Discoverability Review", 250, "Review search and AI visibility, social presence, technical issues, and content gaps."],
      ["Content Architecture", 650, "Plan structured content, FAQs, internal links, social themes, and multilingual content."],
      ["Search & AI Foundation", 1200, "Implement on-page SEO, structured data, and AI-ready content with social distribution guidance."],
    ],
  },
  {
    name: "AI & Workflow Automation",
    summary: "Find practical uses for AI, test them in your workflow, and keep people in control.",
    tiers: [
      ["AI Opportunity Assessment", 200, "Review workflows, prioritize use cases, and evaluate tools and risks."],
      ["Workflow Pilot", 550, "Design and test one AI-assisted workflow with prompts and human review checkpoints."],
      ["Workflow Implementation", 1200, "Connect tools, document the workflow, and prepare the team to use it."],
    ],
  },
];

const ongoing = [
  {
    name: "Advisory",
    summary: "A monthly strategy session, help prioritizing decisions, and a brief follow-up.",
    tiers: [["Advisory", 250, "Extra sessions and implementation are scoped separately."]],
  },
  {
    name: "Embedded Partner",
    summary: "Ongoing strategy and hands-on help with your brand, digital presence, and workflows.",
    tiers: [["Embedded Partner", 750, "We agree on capacity, implementation tasks, and priorities each month."]],
  },
];

const menu = document.querySelector(".services-menu");
const toggle = document.querySelector(".nav-toggle");
function closeNavigation() {
  menu.open = false;
  toggle.setAttribute("aria-expanded", "false");
}

toggle.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", toggle.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-toggle, .services-menu summary")) closeNavigation();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  } else if (toggle.getAttribute("aria-expanded") === "true") {
    closeNavigation();
    toggle.focus();
  }
});

const motion = document.querySelector(".motion");
const stage = document.querySelector(".landscape");
const bird = document.querySelector(".parallax");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
motion.addEventListener("click", () => {
  const paused = document.body.classList.toggle("paused");
  motion.title = paused ? "Play animation" : "Pause animation";
  motion.setAttribute("aria-label", motion.title);
});
stage.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || reducedMotion.matches || document.body.classList.contains("paused")) return;
  const x = event.clientX / stage.offsetWidth - .5;
  const y = event.pageY / stage.offsetHeight - .5;
  bird.style.transform = `translate(${x * 46}px, ${y * 32}px) rotate(${x * 7}deg)`;
});
stage.addEventListener("pointerleave", () => {
  if (!document.body.classList.contains("paused")) bird.style.transform = "";
});

const tabs = document.querySelectorAll(".filters button");
const services = document.querySelector("#services");
function selectCategory(category) {
  tabs.forEach((tab) => {
    const id = tab.getAttribute("aria-controls");
    tab.setAttribute("aria-pressed", category === id);
    document.getElementById(id).hidden = category !== id;
  });
  document.querySelector(".terms").hidden = category === "sessions";
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const category = tab.getAttribute("aria-controls");
    selectCategory(category);
    history.replaceState(null, "", `#${category}`);
  });
});

function followCategory() {
  const category = location.hash.slice(1);
  if (["sessions", "projects", "ongoing", "work"].includes(category)) {
    selectCategory(category === "work" ? "projects" : category);
    services.scrollIntoView();
  }
}
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    history.pushState(null, "", link.hash);
    followCategory();
    document.querySelector('.filters [aria-pressed="true"]').focus({ preventScroll: true });
  });
});
window.addEventListener("hashchange", followCategory);

const dialog = document.querySelector("dialog");
const options = document.querySelector("#options");
const nextStep = document.querySelector("#next-step");
const action = document.querySelector("#continue");
const email = document.querySelector(".email").href;
const price = (amount) => `$${amount.toLocaleString("en-US")}`;
const arrow = document.querySelector(".card-action .icon");

function showOptions(type, name, choices, onSelect) {
  document.querySelector("#dialog-type").textContent = type;
  document.querySelector("#dialog-title").textContent = name;
  options.replaceChildren();
  choices.forEach(([label, cost, description], index) => {
    const row = document.createElement("label");
    row.innerHTML = `<input type="radio" name="choice" value="${index}">
      <strong>${label}</strong><span>${cost}</span><small>${description}</small>`;
    const radio = row.querySelector("input");
    radio.checked = index === 0;
    radio.addEventListener("change", () => onSelect(index));
    options.append(row);
  });
  onSelect(0);
  dialog.showModal();
}

function addServices(category, offerings) {
  const monthly = category === "ongoing";
  const type = monthly ? "Ongoing support" : "Project";
  const startingAt = (cost) => `From ${price(cost)}${monthly ? " / month" : ""}`;
  offerings.forEach(({ name, summary, tiers }, index) => {
    const card = document.createElement("article");
    card.className = "card";
    const art = ["sprout", "flower", "flowers"][index % 3];
    card.innerHTML = `
      <img src="assets/${art}.svg" alt="" width="86" height="86">
      <h3>${name}</h3><p>${summary}</p>
      <button class="card-action" aria-label="${monthly ? "Discuss" : "See options for"} ${name}">
        ${startingAt(tiers[0][1])}<span>${monthly ? "Discuss" : "See options"}</span>
      </button>`;
    card.querySelector("span").append(arrow.cloneNode(true));
    card.querySelector("button").addEventListener("click", () => {
      const choices = tiers.map(([label, cost, description]) => [label, startingAt(cost), description]);
      showOptions(type, name, choices, (index) => {
        const [title, cost] = choices[index];
        nextStep.textContent = "I’ll confirm the scope, timing, and price with you before any work or payment.";
        action.href = `${email}?subject=${encodeURIComponent(`${type} inquiry: ${title} (${cost})`)}`;
        action.textContent = "Email Marina to discuss ↗";
      });
    });
    document.getElementById(category).append(card);
  });
}

addServices("projects", projects);
addServices("ongoing", ongoing);
followCategory();

const sessions = {
  consultation: [
    [30, 45, "Get focused advice on one question or decision."],
    [60, 85, "Explore a challenge in depth and map out your next steps."],
  ],
  working: [
    [90, 125, "Work through a specific challenge together and put a plan into action."],
  ],
};

document.querySelectorAll("[data-session]").forEach((button) => {
  const key = button.dataset.session;
  const name = button.closest("article").querySelector("h3").textContent;
  const choices = sessions[key].map(([minutes, amount, description]) => [
    `${minutes} minutes`, `${price(amount)} USD`, description,
  ]);
  button.addEventListener("click", () => {
    showOptions("1:1 session", name, choices, (index) => {
      const [minutes] = sessions[key][index];
      const [duration, cost] = choices[index];
      const link = window.stripeLinks?.[`${key}${minutes}`];
      if (/^https:\/\/buy\.stripe\.com\/[a-zA-Z0-9_-]+$/.test(link)) {
        action.href = link;
        action.textContent = `Pay ${cost} with Stripe ↗`;
        nextStep.textContent = "Pay securely on Stripe. I’ll follow up by email to schedule your session.";
      } else {
        const subject = `${name} · ${duration} · ${cost}`;
        const body = `Hi Marina, please send me a Stripe payment link and available times for the ${minutes}-minute ${name.toLowerCase()} (${cost}).`;
        action.href = `${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        action.textContent = "Request Stripe link by email ↗";
        nextStep.textContent = `Request the ${minutes}-minute session by email. I’ll send a secure Stripe link for ${cost} and available times.`;
      }
    });
  });
});
