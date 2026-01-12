var typed = new Typed(".text", {
  strings: ["Fullstack Developer", "Frontend Developer", "Backend Developer"],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true,
});

window.onscroll = () => {
  // sticky header
  let header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 100);
};
function scrollToTop() {
  document.body.scrollTop = 0; // for Safari
  document.documentElement.scrollTop = 0;
}

document.querySelector("#to-top").addEventListener("click", scrollToTop);
