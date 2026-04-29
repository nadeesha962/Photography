const nav = document.querySelector(".custom-nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

const navLinks = document.querySelectorAll(".nav-link");
const menuToggle = document.getElementById("navbarNav");
const bsCollapse = new bootstrap.Collapse(menuToggle, {
  toggle: false,
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (menuToggle.classList.contains("show")) {
      bsCollapse.hide();
    }
  });
});

const blogGrid = document.getElementById("blog-posts");

if (blogGrid) {
  const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=3";

  async function fetchBlogPosts() {
    try {
      const response = await fetch(API_URL);
      const posts = await response.json();

      blogGrid.innerHTML = "";

      posts.forEach((post) => {
        const date = new Date();
        const formattedDate = date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });

        const colDiv = document.createElement("div");
        colDiv.classList.add("col-md-4");

        const card = document.createElement("div");
        card.classList.add("blog__card");

        card.innerHTML = `
          <h5>${formattedDate}</h5>
          <h4>${post.title.charAt(0).toUpperCase() + post.title.slice(1)}</h4>
          <p>${post.body.substring(0, 100)}...</p>
        `;

        colDiv.appendChild(card);
        blogGrid.appendChild(colDiv);
      });

      ScrollReveal().reveal(".blog__card", {
        distance: "50px",
        origin: "bottom",
        duration: 1000,
        interval: 200,
      });
    } catch (error) {
      console.error("Error fetching posts:", error);
      blogGrid.innerHTML =
        "<p style='color:red; text-align:center;' class='col-12'>Failed to load posts.</p>";
    }
  }

  fetchBlogPosts();
}

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".header__image", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".header__content", {
  ...scrollRevealOption,
  origin: "left",
  delay: 200,
});

ScrollReveal().reveal(".about__content", {
  ...scrollRevealOption,
  origin: "left",
});
ScrollReveal().reveal(".about__image", {
  ...scrollRevealOption,
  origin: "right",
});

ScrollReveal().reveal(".gallery__col", {
  ...scrollRevealOption,
  interval: 200,
});
