const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const activityPhotos = {
  eistf: {
    label: "EISTF · Wave-energy project",
    folder: "EISTF",
    files: [
      "WhatsApp Image 2026-12-08 at 11.27.34 PM.jpeg",
      "WhatsApp Image 2026-12-08 at 11.27.35 PM (1).jpeg",
      "WhatsApp Image 2026-12-08 at 11.27.36 PM (1).jpeg",
      "WhatsApp Image 2026-12-08 at 11.27.37 PM (2).jpeg",
      "WhatsApp Image 2026-12-08 at 11.27.37 PM.jpeg",
      "WhatsApp Image 2026-12-08 at 11.27.38 PM (1).jpeg",
      "WhatsApp Image 2026-12-08 at 11.27.38 PM.jpeg",
      "WhatsApp Image 2026-12-08 at 11.27.41 PM.jpeg",
      "WhatsApp Image 2026-12-08 at 11.27.42 PM (1).jpeg",
      "WhatsApp Image 2026-12-08 at 11.27.42 PM (2).jpeg",
      "WhatsApp Image 2026-12-08 at 11.27.42 PM.jpeg",
      "WhatsApp Image 2026-12-08 at 11.27.46 PM.jpeg",
      "WhatsApp Image 2026-12-08 at 11.35.39 PM.jpeg",
      "WhatsApp Image 2026-12-08 at 11.37.29 PM (1).jpeg",
      "WhatsApp Image 2026-12-08 at 11.37.29 PM.jpeg"
    ]
  },
  mun: {
    label: "Model United Nations",
    folder: "MUN",
    files: [
      "Gemini_Generated_Image_exfd60exfd60exfd.jpeg",
      "WhatsApp Image 2026-12-08 at 11.40.24 PM.jpeg",
      "WhatsApp Image 2026-12-10 at 11.38.14 PM (1).jpeg",
      "WhatsApp Image 2026-12-10 at 11.38.14 PM.jpeg",
      "WhatsApp Image 2026-12-10 at 11.38.16 PM.jpeg",
      "WhatsApp Image 2026-12-10 at 11.38.17 PM (1).jpeg",
      "WhatsApp Image 2026-12-10 at 11.38.17 PM (2).jpeg",
      "WhatsApp Image 2026-12-10 at 11.38.17 PM (4).jpeg",
      "WhatsApp Image 2026-12-10 at 11.38.17 PM.jpeg",
      "WhatsApp Image 2026-12-10 at 11.38.19 PM (1).jpeg",
      "WhatsApp Image 2026-12-10 at 11.38.19 PM (2).jpeg",
      "WhatsApp Image 2026-12-10 at 11.38.19 PM.jpeg"
    ]
  },
  drums: {
    label: "Drums · Live performances",
    folder: "Drums",
    files: ["WhatsApp Image 2026-12-08 at 11.40.24 PM (1).jpeg"]
  }
};

const galleryDialog = document.querySelector(".gallery-dialog");
const galleryImage = document.querySelector(".gallery-image");
const galleryLabel = document.querySelector(".gallery-dialog-label");
const galleryCaption = document.querySelector(".gallery-caption");
const galleryCount = document.querySelector(".gallery-count");
let activePhotos = [];
let activePhotoIndex = 0;

function showGalleryPhoto(index) {
  activePhotoIndex = (index + activePhotos.length) % activePhotos.length;
  const photo = activePhotos[activePhotoIndex];
  galleryImage.src = photo.src;
  galleryImage.alt = photo.alt;
  galleryCaption.textContent = photo.alt;
  galleryCount.textContent = `${activePhotoIndex + 1} / ${activePhotos.length}`;
}

Object.entries(activityPhotos).forEach(([galleryId, gallery]) => {
  const container = document.querySelector(`[data-activity-gallery="${galleryId}"]`);
  if (!container) return;

  const photos = gallery.files.map((file, index) => ({
    src: `images/${gallery.folder}/${file}`,
    alt: `${gallery.label} photo ${index + 1}`
  }));

  photos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.className = "gallery-thumb";
    button.type = "button";
    button.setAttribute("aria-label", `View ${gallery.label} photo ${index + 1}`);

    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    button.append(image);
    button.addEventListener("click", () => {
      activePhotos = photos;
      galleryLabel.textContent = gallery.label;
      showGalleryPhoto(index);
      galleryDialog.showModal();
    });
    container.append(button);
  });
});

if (galleryDialog) {
  galleryDialog.querySelector(".gallery-close").addEventListener("click", () => galleryDialog.close());
  galleryDialog.querySelector(".gallery-previous").addEventListener("click", () => showGalleryPhoto(activePhotoIndex - 1));
  galleryDialog.querySelector(".gallery-next").addEventListener("click", () => showGalleryPhoto(activePhotoIndex + 1));
  galleryDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      galleryDialog.close();
    }
  });
  galleryDialog.addEventListener("click", (event) => {
    if (event.target === galleryDialog) galleryDialog.close();
  });
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".intro-grid, .number-card, .work-card, .timeline-item, .detail-block").forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}