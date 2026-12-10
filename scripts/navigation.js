const articles = document.querySelectorAll("main article");
const navLinks = document.querySelectorAll("nav a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
        });

        const id = entry.target.id;
        const activeLink = document.querySelector(`nav a[href="#${id}"]`);

        activeLink.classList.add("active");
      }
    });
  },
  {
    threshold: 0.1,
  }
);

articles.forEach((article) => {
  observer.observe(article);
});
