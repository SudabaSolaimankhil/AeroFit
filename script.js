document.querySelectorAll(".header").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.parentElement;
    document.querySelectorAll(".item").forEach((i) => {
      if (i !== item) i.classList.remove("active");
    });
    item.classList.toggle("active");
  });
});
