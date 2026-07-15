const swiper = new Swiper(".heroSwiper", {
  loop: true,

  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  effect: "fade",
  speed: 1000,
document.querySelectorAll(".header").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.parentElement;
    document.querySelectorAll(".item").forEach((i) => {
      if (i !== item) i.classList.remove("active");
    });
    item.classList.toggle("active");
  });
});
