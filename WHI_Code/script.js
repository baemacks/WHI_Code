const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    if (
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

function setImageFallback(img, stem) {
  const candidates = [
    `assets/${stem}.png`,
    `assets/${stem}.png.png`,
    `assets/${stem.replace(/-/g, " ")}.png`,
    `assets/${stem.replace(/-/g, " ")}.png.png`
  ];

  let index = 0;

  img.onerror = () => {
    index++;

    if (index < candidates.length) {
      img.src = candidates[index];
    }
  };

  img.src = candidates[0];
}

document.querySelectorAll("img[data-file]").forEach((img) => {
  setImageFallback(img, img.dataset.file);
});

const projects = [
  {
    image: "whi-pic1",
    title: "Fireplace Feature",
    category: "details",
    label: "RENOVATION PROJECTS"
  },
  {
    image: "whi-pic2",
    title: "Open Living Area",
    category: "living",
    label: "LIVING SPACES"
  },
  {
    image: "whi-pic3",
    title: "Home Theatre",
    category: "living",
    label: "LIVING SPACES"
  },
  {
    image: "whi-pic4",
    title: "Archway Renovation",
    category: "details",
    label: "RENOVATION PROJECTS"
  },
  {
    image: "whi-pic5",
    title: "Dining & Lounge",
    category: "living",
    label: "LIVING SPACES"
  },
  {
    image: "whi-pic6",
    title: "Bright Interior",
    category: "living",
    label: "LIVING SPACES"
  },
  {
    image: "whi-pic7",
    title: "Framing & Structure",
    category: "details",
    label: "RENOVATION PROJECTS"
  },
  {
    image: "whi-pic8",
    title: "Living Room Renovation",
    category: "living",
    label: "LIVING SPACES"
  },
  {
    image: "whi-pic9",
    title: "Floor Preparation",
    category: "details",
    label: "RENOVATION PROJECTS"
  },
  {
    image: "whi-pic10",
    title: "Custom Bar Area",
    category: "living",
    label: "LIVING SPACES"
  },
  {
    image: "whi-pic11",
    title: "Structural Support",
    category: "details",
    label: "RENOVATION PROJECTS"
  },
  {
    image: "whi-pic12",
    title: "Theatre & Bar Lounge",
    category: "living",
    label: "LIVING SPACES"
  },
  {
    image: "whi-pic13",
    title: "Kitchen Area",
    category: "living",
    label: "LIVING SPACES"
  },
  {
    image: "whi-pic14",
    title: "Living Room",
    category: "living",
    label: "LIVING SPACES"
  },
  {
    image: "whi-pic15",
    title: "Bathroom Renovation",
    category: "details",
    label: "RENOVATION PROJECTS"
  }
];

const projectGrid = document.getElementById("projectGrid");
const filters = [...document.querySelectorAll(".filter")];

let visibleProjects = [...projects];
let currentIndex = 0;

function renderProjects(filter = "all") {
  if (!projectGrid) return;

  visibleProjects = projects.filter((project) => {
    return filter === "all" || project.category === filter;
  });

  projectGrid.replaceChildren();

  visibleProjects.forEach((project) => {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "project-card";
    card.setAttribute("aria-label", `View ${project.title}`);

    const imageWrap = document.createElement("div");
    imageWrap.className = "project-image-wrap";

    const img = document.createElement("img");
    img.alt = project.title;
    img.loading = "lazy";
    img.decoding = "async";

    setImageFallback(img, project.image);

    imageWrap.appendChild(img);

    const info = document.createElement("div");
    info.className = "project-info";

    const textGroup = document.createElement("div");

    const label = document.createElement("small");
    label.textContent = project.label;

    const title = document.createElement("strong");
    title.textContent = project.title;

    textGroup.append(label, title);

    const arrow = document.createElement("span");
    arrow.className = "project-arrow";
    arrow.textContent = "↗";
    arrow.setAttribute("aria-hidden", "true");

    info.append(textGroup, arrow);
    card.append(imageWrap, info);

    card.addEventListener("click", () => openLightbox(card));

    projectGrid.appendChild(card);
  });
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((filter) => filter.classList.remove("active"));

    button.classList.add("active");

    renderProjects(button.dataset.filter || "all");
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCount = document.getElementById("lightboxCount");
const closeButton = document.getElementById("lightboxClose");
const previousButton = document.getElementById("lightboxPrev");
const nextButton = document.getElementById("lightboxNext");

function showProject(index) {
  if (!visibleProjects.length || !lightboxImage) return;

  currentIndex =
    (index + visibleProjects.length) % visibleProjects.length;

  const project = visibleProjects[currentIndex];

  setImageFallback(lightboxImage, project.image);

  if (lightboxTitle) {
    lightboxTitle.textContent = project.title;
  }

  if (lightboxCount) {
    lightboxCount.textContent =
      `PROJECT ${String(currentIndex + 1).padStart(2, "0")} / ` +
      `${String(visibleProjects.length).padStart(2, "0")}`;
  }
}

function openLightbox(card) {
  if (!lightbox || !projectGrid) return;

  const cards = [...projectGrid.querySelectorAll(".project-card")];
  const index = cards.indexOf(card);

  if (index < 0) return;

  showProject(index);

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.classList.add("no-scroll");

  if (closeButton) {
    closeButton.focus();
  }
}

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");

  document.body.classList.remove("no-scroll");
}

if (closeButton) {
  closeButton.addEventListener("click", closeLightbox);
}

if (previousButton) {
  previousButton.addEventListener("click", () => {
    showProject(currentIndex - 1);
  });
}

if (nextButton) {
  nextButton.addEventListener("click", () => {
    showProject(currentIndex + 1);
  });
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (!lightbox || !lightbox.classList.contains("open")) return;

  if (event.key === "Escape") closeLightbox();

  if (event.key === "ArrowLeft") {
    showProject(currentIndex - 1);
  }

  if (event.key === "ArrowRight") {
    showProject(currentIndex + 1);
  }
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !service) {
      formStatus.textContent =
        "Please enter your name, phone number, and select a service.";
      return;
    }

    const subject = encodeURIComponent(
      `Renovation quote request - ${service}`
    );

    const body = encodeURIComponent(
      `Hello Wang Home Renovations Inc.,\n\n` +
      `I would like to request a renovation quote.\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email || "Not provided"}\n` +
      `Service: ${service}\n` +
      `Project details: ${message || "Not provided"}\n\n` +
      `Thank you.`
    );

    formStatus.textContent =
      "Your email application will open. Please enter the company's email address before sending.";

    window.location.href =
      `mailto:?subject=${subject}&body=${body}`;
  });
}

renderProjects();