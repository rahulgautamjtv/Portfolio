// ---------- Mobile menu ----------
const burger = document.getElementById("burger");
const links = document.getElementById("links");
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open"); burger.classList.remove("open");
}));

// ---------- Typing animation for the role ----------
const roles = ["Aspiring Data Analyst", "Python Learner", "Problem Solver"];
const typed = document.getElementById("typed");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let r = 0, c = 0, deleting = false;
function type() {
  const word = roles[r];
  typed.textContent = word.slice(0, c);
  if (!deleting && c === word.length) { deleting = true; return setTimeout(type, 1600); }
  if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; }
  c += deleting ? -1 : 1;
  setTimeout(type, deleting ? 40 : 85);
}
if (reduce) typed.textContent = roles[0]; else type();

// ---------- Reveal sections on scroll ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// ---------- Highlight active nav link ----------
const navLinks = [...links.querySelectorAll("a")];
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();


// Print-ready resume: choose "Save as PDF" in the browser print dialog.
const resumeBtn = document.getElementById("resumeBtn");
if (resumeBtn) {
  resumeBtn.addEventListener("click", () => {
    document.body.classList.add("print-resume");
    window.print();
  });
  window.addEventListener("afterprint", () => document.body.classList.remove("print-resume"));
}
