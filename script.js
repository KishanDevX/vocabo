const lvl1_btn = document.querySelector("#lvl1");
const lvl2_btn = document.querySelector("#lvl2");
const lvl3_btn = document.querySelector("#lvl3");

[lvl1_btn, lvl2_btn, lvl3_btn].forEach((button, index) => {
  button.addEventListener("click", () => {
    window.location.href = `src/pages/lvl${index + 1}.html`;
  });
});
