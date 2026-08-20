/* =====================================================
   PORTFOLIO JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* =====================================================
     MOBILE MENU
  ===================================================== */

  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const navLinkItems = document.querySelectorAll(".nav-link");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      navLinks.classList.toggle("open");

      const icon = menuBtn.querySelector("i");

      if (icon) {
        icon.classList.toggle(
          "fa-bars",
          !navLinks.classList.contains("open")
        );

        icon.classList.toggle(
          "fa-xmark",
          navLinks.classList.contains("open")
        );
      }
    });
  }

  navLinkItems.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navLinks) {
        navLinks.classList.remove("open");
      }

      if (menuBtn) {
        const icon = menuBtn.querySelector("i");

        if (icon) {
          icon.classList.remove("fa-xmark");
          icon.classList.add("fa-bars");
        }
      }
    });
  });


  /* =====================================================
     SCROLL EFFECTS
  ===================================================== */

  const header = document.querySelector("header");
  const progressBar = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");

  function handleScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 40);
    }

    if (progressBar) {
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      let progress = 0;

      if (scrollHeight > 0) {
        progress = (window.scrollY / scrollHeight) * 100;
      }

      progress = Math.max(0, Math.min(100, progress));
      progressBar.style.width = progress + "%";
    }

    if (backToTop) {
      backToTop.classList.toggle("show", window.scrollY > 500);
    }

    updateActiveLink();
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }


  /* =====================================================
     ACTIVE NAVIGATION
  ===================================================== */

  const sections = document.querySelectorAll("section[id]");

  function updateActiveLink() {
    let currentSection = "";

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 160;
      const sectionBottom =
        section.offsetTop + section.offsetHeight - 160;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionBottom
      ) {
        currentSection = section.id;
      }
    });

    navLinkItems.forEach(function (link) {
      link.classList.remove("active");

      if (
        currentSection &&
        link.getAttribute("href") === "#" + currentSection
      ) {
        link.classList.add("active");
      }
    });
  }


  /* =====================================================
     SCROLL REVEAL
  ===================================================== */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add("visible");
    });
  }


  /* =====================================================
     PROJECT FILTER
  ===================================================== */

  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter =
        (button.getAttribute("data-filter") || "all").toLowerCase();

      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      projectCards.forEach(function (card) {
        const categories =
          (card.getAttribute("data-category") || "").toLowerCase();

        const categoryList = categories
          .split(/[\s,|/]+/)
          .filter(Boolean);

        const shouldShow =
          filter === "all" ||
          categoryList.includes(filter);

        if (shouldShow) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });


  /* =====================================================
     PROJECT DATA
  ===================================================== */

  const projectData = {

    kidwise: {
      category: "ARTIFICIAL INTELLIGENCE / WEB APPLICATION",
      title: "KidWise AI",
      description:
        "KidWise AI is an AI-focused project designed to explore intelligent digital solutions for children and learning-related experiences.",
      tech: [
        "Artificial Intelligence",
        "Web Technologies",
        "UI/UX"
      ],
      extra: "Status: In Progress."
    },

    realestate: {
      category: "WEB DEVELOPMENT · 2025",
      title: "Real Estate Project",
      description:
        "A modern responsive real estate web application designed for browsing properties and presenting property information through an engaging digital interface.",
      tech: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Tailwind CSS"
      ],
      extra: "Focused on responsive design and modern web development."
    },

    edusity: {
      category: "FULL-STACK WEB DEVELOPMENT · 2024",
      title: "Edusity Project",
      description:
        "An educational web platform developed with an interactive frontend and a PHP and MySQL backend.",
      tech: [
        "PHP",
        "MySQL",
        "JavaScript",
        "HTML",
        "CSS"
      ],
      extra: "Focused on educational content and database-driven functionality."
    },

    bank: {
      category: "DATABASE APPLICATION · 2024",
      title: "Bank Management System",
      description:
        "A database-driven banking management system designed to manage records and support structured banking operations.",
      tech: [
        "Oracle Database",
        "SQL",
        "Database Design"
      ],
      extra: "Focused on database operations and record management."
    },

    library: {
      category: "WEB + DATABASE APPLICATION",
      title: "Library Management System",
      description:
        "A comprehensive library management system designed for managing books, users, records, and administrative operations.",
      tech: [
        "HTML",
        "CSS",
        "JavaScript",
        "PHP",
        "SQL",
        "Firebase"
      ],
      extra:
        "Includes book management, user records, and structured library operations."
    },

    nutrichef: {
      category: "AI + MOBILE APPLICATION + UI/UX",
      title: "NutriChef AI",
      description:
        "An intelligent mobile application concept combining recipes, fitness, nutrition, calorie tracking, and meal planning.",
      tech: [
        "Artificial Intelligence",
        "Mobile Application",
        "UI/UX",
        "Figma"
      ],
      extra:
        "Features include nutrition tracking, recipes, calorie management, and meal planning."
    },

    career: {
      category: "AI / UI/UX / WEB",
      title: "Career Compass AI",
      description:
        "An AI-powered project concept designed to help users explore career directions through an intelligent and user-friendly digital experience.",
      tech: [
        "Artificial Intelligence",
        "UI/UX",
        "Web",
        "Figma"
      ],
      extra:
        "Includes career exploration concepts, wireframes, and interactive design ideas."
    },

    path: {
      category: "ARTIFICIAL INTELLIGENCE · 2023",
      title: "Minimum Path in AI",
      description:
        "An academic Artificial Intelligence project exploring minimum path concepts, algorithms, and structured problem solving.",
      tech: [
        "Artificial Intelligence",
        "Algorithms",
        "Problem Solving"
      ],
      extra:
        "Focused on algorithmic problem solving and AI concepts."
    },

    research: {
      category: "RESEARCH / ARTIFICIAL INTELLIGENCE",
      title: "Human vs AI Decision-Making",
      description:
        "A research project investigating and comparing human and AI decision-making through scenario-based survey data collection and analysis.",
      tech: [
        "Google Forms",
        "Excel",
        "Python",
        "Pandas",
        "Google Colab"
      ],
      extra:
        "Uses survey-based data collection and data analysis to study decision-making patterns."
    },

    magazine: {
      category: "DIGITAL DESIGN · 2024",
      title: "Digital Magazine",
      description:
        "A digital design project focused on visual communication, layout design, typography, and content presentation.",
      tech: [
        "Canva",
        "Typography",
        "Visual Design",
        "Layout Design"
      ],
      extra:
        "Focused on creating visually engaging digital content."
    },

    carrental: {
      category: "WEB APPLICATION / DATABASE SYSTEM",
      title: "Car Rental System",
      description:
        "A digital car rental management system designed to manage vehicles, customers, bookings, and rental-related operations.",
      tech: [
        "Web Development",
        "Database",
        "UI/UX",
        "Responsive Design"
      ],
      extra:
        "Focused on vehicle management, customer records, bookings, and rental operations."
    },

    hotel: {
      category: "MANAGEMENT SYSTEM / DATABASE APPLICATION",
      title: "Hotel Management System",
      description:
        "A management application designed to handle hotel records, customer information, bookings, and operational activities.",
      tech: [
        "Database",
        "Web Development",
        "Software Development"
      ],
      extra:
        "Focused on hotel records, customer management, and booking operations."
    },

    voting: {
      category: "DIGITAL SYSTEM / ACADEMIC PROJECT",
      title: "Voting Machine",
      description:
        "A digital voting system concept designed to demonstrate structured voting processes, election management, and result handling.",
      tech: [
        "Programming",
        "Logic",
        "Digital System"
      ],
      extra:
        "Focused on voting workflows and structured result management."
    },

    yacht: {
      category: "WEB DESIGN / UI/UX",
      title: "Yacht Project",
      description:
        "A modern premium website concept focused on strong visual presentation, responsive design, and an engaging user experience.",
      tech: [
        "Web Design",
        "UI/UX",
        "Responsive Design",
        "Frontend Development"
      ],
      extra:
        "Focused on premium visuals and a modern responsive website experience."
    }
  };


  /* =====================================================
     PROJECT MODAL
  ===================================================== */

  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription =
    document.getElementById("modalDescription");
  const modalTech = document.getElementById("modalTech");
  const modalExtra = document.getElementById("modalExtra");
  const modalOverlay =
    document.querySelector(".modal-overlay");
  const projectButtons =
    document.querySelectorAll(".project-btn");

  function closeModal() {
    if (modal) {
      modal.classList.remove("show");
    }

    document.body.classList.remove("modal-open");
  }

  projectButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const projectName =
        button.getAttribute("data-project");

      const project = projectData[projectName];

      if (!project) {
        console.warn(
          'Project "' + projectName + '" was not found.'
        );
        return;
      }

      if (
        !modal ||
        !modalCategory ||
        !modalTitle ||
        !modalDescription ||
        !modalTech ||
        !modalExtra
      ) {
        console.error("Modal elements are missing.");
        return;
      }

      modalCategory.textContent = project.category;
      modalTitle.textContent = project.title;
      modalDescription.textContent = project.description;
      modalExtra.textContent = project.extra;

      modalTech.innerHTML = "";

      project.tech.forEach(function (technology) {
        const tech = document.createElement("span");

        tech.textContent = technology;
        tech.className = "tech-tag";

        modalTech.appendChild(tech);
      });

      modal.classList.add("show");
      document.body.classList.add("modal-open");
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", closeModal);
  }

  document.addEventListener("keydown", function (event) {
    if (
      event.key === "Escape" &&
      modal &&
      modal.classList.contains("show")
    ) {
      closeModal();
    }
  });


  
// ================= EMAILJS CONTACT FORM =================

emailjs.init({
    publicKey: "Ev07pYulD9m6-Ug4q"
});

const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const submitButton = contactForm.querySelector(".form-submit");

        submitButton.disabled = true;
        submitButton.innerHTML = `
            Sending...
            <i class="fa-solid fa-spinner fa-spin"></i>
        `;

        emailjs.sendForm(
            "service_ln33prk",
            "template_udf6lsf",
            contactForm
        )
        .then(() => {

            formSuccess.style.display = "block";

            contactForm.reset();

            submitButton.disabled = false;
            submitButton.innerHTML = `
                Send Message
                <i class="fa-solid fa-paper-plane"></i>
            `;

        })
        .catch((error) => {

            console.error("EmailJS Error:", error);

            alert("Sorry! Your message could not be sent. Please try again.");

            submitButton.disabled = false;
            submitButton.innerHTML = `
                Send Message
                <i class="fa-solid fa-paper-plane"></i>
            `;
        });
    });
}

  /* =====================================================
     INITIALIZE
  ===================================================== */

  handleScroll();
});