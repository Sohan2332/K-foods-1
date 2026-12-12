
// Breakfast slideshow: cycles through the four dishes every 3 seconds.
const breakfastSlides = [
  { name: "Poha", image: "https://media.assettype.com/gulfnews%2Fimport%2F2021%2F12%2F09%2FPoha_17d9e338278_medium.jpg?ar=40%3A21&auto=format%2Ccompress&enlarge=true&mode=crop&ogImage=true&overlay=false&overlay_position=bottom&overlay_width=100&w=1200", alt: "Poha with peanuts, curry leaves and lemon" },
  { name: "Upma", image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/recipe_pics_v2/medium/upittu_rava_upma.jpg", alt: "Vegetable upma with peas and cashews" },
  { name: "Idli", image: "https://rgonuzemdlvliqvpketn.supabase.co/storage/v1/object/public/menu-items/breakfast/idly-93ed3888.png", alt: "Soft idli served with chutney and sambar" },
  { name: "Sabudana Khichdi", image: "https://images.herzindagi.info/image/2024/Mar/bhog-recipes-mahashivratri-2024-Sabudana-Khichdi.jpg", alt: "Sabudana khichdi with peanuts and curry leaves" }
];
const breakfastImage = document.querySelector(".breakfast-slide");
const breakfastCaption = document.querySelector("#breakfastCaption");
const breakfastDots = [...document.querySelectorAll(".slide-dot")];
const breakfastCarousel = document.querySelector(".breakfast-carousel");
let breakfastIndex = 0;
let breakfastTimer;

function showBreakfastSlide(index) {
  breakfastIndex = (index + breakfastSlides.length) % breakfastSlides.length;
  const slide = breakfastSlides[breakfastIndex];
  breakfastImage.style.opacity = "0.25";
  window.setTimeout(() => {
    breakfastImage.src = slide.image;
    breakfastImage.alt = slide.alt;
    breakfastCaption.textContent = slide.name;
    breakfastImage.style.opacity = "1";
  }, 140);
  breakfastDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === breakfastIndex);
    dot.setAttribute("aria-pressed", String(i === breakfastIndex));
  });
}
function startBreakfastAutoPlay() {
  window.clearInterval(breakfastTimer);
  breakfastTimer = window.setInterval(() => showBreakfastSlide(breakfastIndex + 1), 3000);
}
breakfastCarousel.querySelector(".slide-prev").addEventListener("click", () => {
  showBreakfastSlide(breakfastIndex - 1);
  startBreakfastAutoPlay();
});
breakfastCarousel.querySelector(".slide-next").addEventListener("click", () => {
  showBreakfastSlide(breakfastIndex + 1);
  startBreakfastAutoPlay();
});
breakfastDots.forEach(dot => {
  dot.addEventListener("click", () => {
    showBreakfastSlide(Number(dot.dataset.index));
    startBreakfastAutoPlay();
  });
});
breakfastCarousel.addEventListener("mouseenter", () => window.clearInterval(breakfastTimer));
breakfastCarousel.addEventListener("mouseleave", startBreakfastAutoPlay);
breakfastCarousel.addEventListener("focusin", () => window.clearInterval(breakfastTimer));
breakfastCarousel.addEventListener("focusout", startBreakfastAutoPlay);
showBreakfastSlide(0);
startBreakfastAutoPlay();

// IMPORTANT: Replace this with K-Foods' WhatsApp number in international format,
// without +, spaces or dashes. Example for India: 919876543210.
const WHATSAPP_NUMBER = "91XXXXXXXXX";

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-meal]").forEach(link => {
  link.addEventListener("click", () => {
    const meal = link.dataset.meal;
    document.querySelector("#meal").value = meal;
  });
});

document.querySelector("#enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.querySelector("#name").value.trim();
  const phone = document.querySelector("#phone").value.trim();
  const meal = document.querySelector("#meal").value;
  const requirement = document.querySelector("#requirement").value.trim();
  const message = [
    "Hello K-Foods! I would like to make an enquiry.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Interested in: ${meal}`,
    `Requirement: ${requirement || "Not specified"}`,
    "",
    "Please share the details. Thank you!"
  ].join("\n");

  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Please add the K-Foods WhatsApp number in script.js first. Then submit the enquiry again.");
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});
document.querySelector("#year").textContent = new Date().getFullYear();
