const aboutButton = document.getElementById("aboutButton");
const projectButton = document.getElementById("projectButton");
const contactButton = document.getElementById("contactButton");
const aboutMe = document.getElementById("aboutSection");
const projectSection = document.getElementById("projectSection");
const contactMe = document.getElementById("contactMe");
const exploreButton = document.getElementById("exploreButton");
const resumeButton = document.getElementById("resumeButton");
const upButton = document.getElementById("upButton");
const modeButton = document.getElementById("modeButton");
const modeIcon = modeButton.querySelector("i");
const savedPreference = localStorage.getItem("preference");
const reveal = document.querySelectorAll(".reveal");
const words = ["conservation.", "technology.", "wildlife.", "problem-solving."];
const animatedText = document.getElementById("animatedText");

let wordIndex = 0;
let charIndex = 0;

function typeText() {
  charIndex++;
  animatedText.textContent = words[wordIndex].slice(0, charIndex);

  if (charIndex < words[wordIndex].length) {
    setTimeout(typeText, 100);
  } else {
    setTimeout(deleteText, 1500);
  }
};

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches === false) {
  typeText();
};

  function deleteText() {
    charIndex--;
    animatedText.textContent = words[wordIndex].slice(0, charIndex);

    if (charIndex > 0) {
      setTimeout(deleteText, 50);
    } else {
      wordIndex++;
      if (wordIndex >= words.length) {
        wordIndex = 0;
      }

      setTimeout(typeText, 500);
    }
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting === true) {
        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }
    });
  });

  reveal.forEach(function (element) {
    observer.observe(element);
  });



  if (savedPreference === "dark") {
    document.body.classList.add("dark-mode");
    modeIcon.classList.replace("fa-moon", "fa-sun")
  };

  aboutButton.addEventListener("click", function () {
    aboutMe.scrollIntoView({ behavior: "smooth" });
  });

  projectButton.addEventListener("click", function () {
    projectSection.scrollIntoView({ behavior: "smooth" });
  });

  contactButton.addEventListener("click", function () {
    contactMe.scrollIntoView({ behavior: "smooth" });
  });

  exploreButton.addEventListener("click", function () {
    projectSection.scrollIntoView({ behavior: "smooth" });
  });

  resumeButton.addEventListener("click", function () {
    window.open("Resume 2026 SE.pdf", "_blank");
  });

  upButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      upButton.style.display = "block";
    } else {
      upButton.style.display = "none";
    }
  });

  modeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      modeIcon.classList.replace("fa-moon", "fa-sun");
      localStorage.setItem("preference", "dark");
    } else {
      modeIcon.classList.replace("fa-sun", "fa-moon");
      localStorage.setItem("preference", "light");
    }
  });
