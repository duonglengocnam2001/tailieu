const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const searchInput = document.getElementById("searchInput");
const resourceCards = [...document.querySelectorAll(".resource-card")];
const resultCount = document.getElementById("resultCount");

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLocaleLowerCase("vi");
  let visible = 0;

  resourceCards.forEach(card => {
    const content = (card.innerText + " " + card.dataset.search).toLocaleLowerCase("vi");
    const matches = content.includes(keyword);
    card.hidden = !matches;
    if (matches) visible++;
  });

  resultCount.textContent = `${visible} học phần`;
});

document.getElementById("year").textContent = new Date().getFullYear();
