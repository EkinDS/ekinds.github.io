const formatLabel = (key) => {
  switch (key) {
    case "game_development":
      return "Game Development";
    case "programming_languages":
      return "Programming Languages";
    case "tools":
      return "Tools";
    case "platforms":
      return "Platforms";
    case "web_tools":
      return "Web Tools";
    default:
      return key;
  }
};

const createList = (items) => {
  const list = document.createElement("ul");
  list.className = "list";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
  return list;
};

const renderHero = (data) => {
  const { title, name, summary, contact } = data;
  const titleEl = document.getElementById("title");
  const nameEl = document.getElementById("name");
  const heroSummaryEl = document.getElementById("hero-summary");

  if (titleEl) titleEl.textContent = title;
  if (nameEl) nameEl.textContent = name;
  if (heroSummaryEl) heroSummaryEl.textContent = summary;

  const linkedinLink = document.getElementById("contact-linkedin");

  if (linkedinLink) {
    linkedinLink.href = contact.linkedin;
  }

  const heroHighlights = document.getElementById("hero-highlights");
  if (!heroHighlights) return;

  const highlights = [


  ];

  highlights.forEach((item) => {
    const card = document.createElement("div");
    card.className = "highlight-card component";
    const label = document.createElement("strong");
    label.textContent = item.label;
    const value = document.createElement("span");
    value.textContent = item.value;
    card.appendChild(label);
    card.appendChild(value);
    heroHighlights.appendChild(card);
  });
};

const renderSummary = (data) => {
  const summaryEl = document.getElementById("summary-text");
  if (summaryEl) summaryEl.textContent = data.summary;
};

const renderExperience = (data) => {
  const container = document.getElementById("experience-list");
  if (!container) return;
  data.experience.forEach((exp) => {
    const card = document.createElement("article");
    card.className = "card experience-card component";

    const header = document.createElement("div");
    header.className = "card-header";
    const position = document.createElement("h3");
    position.textContent = exp.position;
    const company = document.createElement("span");
    company.className = "card-subtitle";
    company.textContent = `${exp.company} • ${exp.location}`;
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = exp.period;

    header.appendChild(position);
    header.appendChild(company);
    header.appendChild(badge);

    card.appendChild(header);

    if (exp.responsibilities?.length) {
      const listTitle = document.createElement("strong");
      listTitle.textContent = "Impact Highlights";
      card.appendChild(listTitle);
      card.appendChild(createList(exp.responsibilities));
    }

    if (exp.links?.length) {
      const linksWrap = document.createElement("div");
      linksWrap.className = "project-links";
      exp.links.forEach((link) => {
        const anchor = document.createElement("a");
        anchor.href = link;
        anchor.textContent = new URL(link).hostname.replace("www.", "");
        anchor.target = "_blank";
        anchor.rel = "noopener";
        linksWrap.appendChild(anchor);
      });
      card.appendChild(linksWrap);
    }

    container.appendChild(card);
  });
};

const renderProjects = (data) => {
  const container = document.getElementById("project-list");
  if (!container) return;
  const projects = data.experience.flatMap((exp) => exp.projects || []);

  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "card project-card component";

    const header = document.createElement("div");
    header.className = "card-header";

    const headerText = document.createElement("div");
    headerText.className = "project-header-text";
    if (project.icon) {
      header.classList.add("project-header");

      const iconWrapper = document.createElement("div");
      iconWrapper.className = "project-icon";
      const iconImg = document.createElement("img");
      iconImg.src = project.icon;
      iconImg.alt = `${project.name} icon`;
      iconImg.loading = "lazy";
      iconWrapper.appendChild(iconImg);
      header.appendChild(iconWrapper);
    }

    const title = document.createElement("h3");
    title.textContent = project.name;
    const subtitle = document.createElement("span");
    subtitle.className = "card-subtitle";
    subtitle.textContent = project.description;

    headerText.appendChild(title);
    headerText.appendChild(subtitle);
    header.appendChild(headerText);

    card.appendChild(header);

    if (project.downloads) {
      const downloads = document.createElement("span");
      downloads.className = "badge";
      downloads.textContent = `Downloads: ${project.downloads}`;
      card.appendChild(downloads);
    }

    if (project.contributions?.length) {
      const listTitle = document.createElement("strong");
      listTitle.textContent = "Key Contributions";
      card.appendChild(listTitle);
      card.appendChild(createList(project.contributions));
    }

    if (project.platforms?.length) {
      const meta = document.createElement("div");
      meta.className = "project-meta";
      project.platforms.forEach((platform) => {
        const chip = document.createElement("span");
        chip.className = "chip";
        chip.textContent = platform;
        meta.appendChild(chip);
      });
      card.appendChild(meta);
    }

    if (project.links?.length) {
      const linksWrap = document.createElement("div");
      linksWrap.className = "project-links";
      project.links.forEach((link) => {
        const anchor = document.createElement("a");
        anchor.href = link;
        anchor.target = "_blank";
        anchor.rel = "noopener";
        anchor.textContent = "View";
        linksWrap.appendChild(anchor);
      });
      card.appendChild(linksWrap);
    }

    container.appendChild(card);
  });
};

const renderSkills = (data) => {
  const container = document.getElementById("skills-list");
  if (!container) return;

  Object.entries(data.skills).forEach(([key, value]) => {
    const skillCard = document.createElement("div");
    skillCard.className = "skill-card component";
    const title = document.createElement("h3");
    title.textContent = formatLabel(key);
    const tags = document.createElement("div");
    tags.className = "skill-tags";

    value.forEach((skill) => {
      const tag = document.createElement("span");
      tag.textContent = skill;
      tags.appendChild(tag);
    });

    skillCard.appendChild(title);
    skillCard.appendChild(tags);
    container.appendChild(skillCard);
  });
};

const renderEducation = (data) => {
  const card = document.getElementById("education-card");
  if (!card) return;

  const { degree, institution, period, location } = data.education;

  const title = document.createElement("h3");
  title.textContent = degree;
  const school = document.createElement("strong");
  school.textContent = institution;
  const meta = document.createElement("span");
  meta.className = "education-meta";
  meta.textContent = `${period} • ${location}`;

  card.appendChild(title);
  card.appendChild(school);
  card.appendChild(meta);
};

const renderAwards = (data) => {
  const container = document.getElementById("awards-list");
  if (!container) return;

  data.awards.forEach((award) => {
    const card = document.createElement("div");
    card.className = "awards-card component";
    const title = document.createElement("h3");
    title.textContent = award.name;
    const org = document.createElement("span");
    org.className = "card-subtitle";
    org.textContent = award.organization;
    const projectName = document.createElement("strong");
    projectName.textContent = award.project.name;
    const projectDesc = document.createElement("p");
    projectDesc.textContent = award.project.description;
    projectDesc.style.margin = "0";
    projectDesc.style.color = "var(--text-muted)";

    card.appendChild(title);
    card.appendChild(org);
    card.appendChild(projectName);
    card.appendChild(projectDesc);

    if (award.project.links?.length) {
      const linksWrap = document.createElement("div");
      linksWrap.className = "project-links";
      award.project.links.forEach((link) => {
        const anchor = document.createElement("a");
        anchor.href = link;
        anchor.target = "_blank";
        anchor.rel = "noopener";
        anchor.textContent = "Project Site";
        linksWrap.appendChild(anchor);
      });
      card.appendChild(linksWrap);
    }

    container.appendChild(card);
  });
};

const renderLanguages = (data) => {
  const list = document.getElementById("language-list");
  if (!list) return;

  data.languages.forEach((entry) => {
    const item = document.createElement("li");
    item.className = "language-item component";
    const name = document.createElement("strong");
    name.textContent = entry.language;
    const level = document.createElement("span");
    level.textContent = entry.proficiency;
    item.appendChild(name);
    item.appendChild(level);
    list.appendChild(item);
  });
};

const renderFooter = (data) => {
  const { contact } = data;
  const footerEmail = document.getElementById("footer-email");
  const footerPhone = document.getElementById("footer-phone");
  const footerLocation = document.getElementById("footer-location");

  if (footerEmail) {
    footerEmail.href = `mailto:${contact.email}`;
    footerEmail.textContent = contact.email;
  }
  if (footerPhone) {
    footerPhone.href = `tel:${contact.phone}`.replace(/\s+/g, "");
    footerPhone.textContent = contact.phone;
  }
  if (footerLocation) {
    footerLocation.href = `https://www.google.com/maps/search/${encodeURIComponent(contact.location)}`;
    footerLocation.target = "_blank";
    footerLocation.rel = "noopener";
    footerLocation.textContent = contact.location;
  }
};

const initAnimations = () => {
  if (typeof gsap === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero-intro", {
    opacity: 0,
    y: 50,
    duration: 1.1,
    ease: "power3.out"
  });

  gsap.from(".hero-highlights .highlight-card", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.15,
    delay: 0.2
  });

  gsap.utils.toArray(".section .component").forEach((component) => {
    if (component.closest(".hero")) {
      return;
    }

    if (component.classList.contains("card") || component.classList.contains("language-item")) {
      return;
    }

    gsap.from(component, {
      opacity: 0,
      y: 40,
      duration: 0.9,
      ease: "power2.out",
      scrollTrigger: {
        trigger: component,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });
  });

  gsap.utils.toArray(".card").forEach((card) => {
    gsap.from(card, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });
  });

  gsap.utils.toArray(".language-item").forEach((item) => {
    gsap.from(item, {
      opacity: 0,
      y: 20,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: {
        trigger: item,
        start: "top 90%",
        toggleActions: "play none none reverse"
      }
    });
  });

  ScrollTrigger.refresh();
};

const renderPortfolio = (data) => {
  renderHero(data);
  renderSummary(data);
  renderExperience(data);
  renderProjects(data);
  renderSkills(data);
  renderEducation(data);
  renderAwards(data);
  renderLanguages(data);
  renderFooter(data);
};

document.addEventListener("DOMContentLoaded", () => {
  renderPortfolio(portfolioData);
  initAnimations();
});
