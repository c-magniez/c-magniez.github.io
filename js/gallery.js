const galleryItems = [...document.querySelectorAll(".gallery-item")];

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxDescription = lightbox.querySelector(".lightbox-description");

const closeButton = lightbox.querySelector(".lightbox-close");
const prevButton = lightbox.querySelector(".lightbox-prev");
const nextButton = lightbox.querySelector(".lightbox-next");

let currentIndex = 0;
let previousFocus = null;


// --------------------------------------------------------
// Display an image
// --------------------------------------------------------

function showImage(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length;

  const item = galleryItems[currentIndex];
  const image = item.querySelector("img");

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;

  lightboxDescription.textContent =
    item.dataset.description || image.alt;

  // Hide navigation when there is only one image
  prevButton.hidden = galleryItems.length <= 1;
  nextButton.hidden = galleryItems.length <= 1;
}


// --------------------------------------------------------
// Open / close lightbox
// --------------------------------------------------------

function openLightbox(index) {
  previousFocus = document.activeElement;

  showImage(index);

  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

  lightboxImage.src = "";

  if (previousFocus) {
    previousFocus.focus();
  }
}


// --------------------------------------------------------
// Gallery events
// --------------------------------------------------------

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    openLightbox(index);
  });
});

closeButton.addEventListener("click", closeLightbox);

prevButton.addEventListener("click", () => {
  showImage(currentIndex - 1);
});

nextButton.addEventListener("click", () => {
  showImage(currentIndex + 1);
});


// Close when clicking outside the image
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});


// --------------------------------------------------------
// Keyboard navigation
// --------------------------------------------------------

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    showImage(currentIndex - 1);
  }

  if (event.key === "ArrowRight") {
    showImage(currentIndex + 1);
  }
});