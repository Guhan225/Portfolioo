/* ----- NAVIGATION BAR FUNCTION ----- */
function myMenuFunction() {
  var menuBtn = document.getElementById("myNavMenu");

  if (menuBtn.className === "nav-menu") {
    menuBtn.className += " responsive";
  } else {
    menuBtn.className = "nav-menu";
  }
}

/* ----- FADE-IN ON SCROLL (FOR VISIBILITY CLASS) ----- */
const observerFade = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      // Animate skill bars
      if (entry.target.id === "skills") {
        const bars = document.querySelectorAll(".bar-fill");
        bars.forEach(bar => {
          const width = bar.textContent;
          bar.style.width = width;
        });
      }
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll("section").forEach(sec => observerFade.observe(sec));

/* ----- ADD SHADOW ON NAVIGATION BAR WHILE SCROLLING ----- */
window.onscroll = function () { headerShadow() };

function headerShadow() {
  const navHeader = document.getElementById("header");

  if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
    navHeader.style.boxShadow = "0 1px 6px rgba(0, 0, 0, 0.1)";
    navHeader.style.height = "70px";
    navHeader.style.lineHeight = "70px";
  } else {
    navHeader.style.boxShadow = "none";
    navHeader.style.height = "90px";
    navHeader.style.lineHeight = "90px";
  }
}

/* ----- TYPING EFFECT ----- */
var typingEffect = new Typed(".typedText", {
  strings: ["Analyst", "Scientist", "Developer"],
  loop: true,
  typeSpeed: 100,
  backSpeed: 80,
  backDelay: 2000
});

/* ----- SCROLL REVEAL ANIMATION ----- */
const sr = ScrollReveal({
  origin: 'top',
  distance: '80px',
  duration: 2000,
  reset: true
});

/* HOME */
sr.reveal('.featured-text-card', {})
sr.reveal('.featured-name', { delay: 100 })
sr.reveal('.featured-text-info', { delay: 200 })
sr.reveal('.featured-text-btn', { delay: 200 })
sr.reveal('.social_icons', { delay: 200 })
sr.reveal('.featured-image', { delay: 300 })

/* PROJECT BOX */
sr.reveal('.project-box', { interval: 200 })

/* HEADINGS */
sr.reveal('.top-header', {})

/* LEFT / RIGHT REVEAL */
const srLeft = ScrollReveal({
  origin: 'left',
  distance: '80px',
  duration: 2000,
  reset: true
})
srLeft.reveal('.about-info', { delay: 100 })
srLeft.reveal('.contact-info', { delay: 100 })

const srRight = ScrollReveal({
  origin: 'right',
  distance: '80px',
  duration: 2000,
  reset: true
})
srRight.reveal('.skills-box', { delay: 100 })
srRight.reveal('.form-control', { delay: 100 })

/* ----- FIX FOR INTERNSHIP SECTION (ADDED) ----- */
sr.reveal('.column', { interval: 200 });

/* ----- ACTIVE LINK SWITCH ----- */
const sections = document.querySelectorAll('section[id]')

function scrollActive() {
  const scrollY = window.scrollY;

  sections.forEach(current => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 50,
      sectionId = current.getAttribute('id')

    const link = document.querySelector('.nav-menu a[href*=' + sectionId + ']')
    if (!link) return;

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      link.classList.add('active-link')
    } else {
      link.classList.remove('active-link')
    }
  })
}

window.addEventListener('scroll', scrollActive)

/* ----- WHATSAPP REDIRECT ----- */
document.getElementById("sendBtn").addEventListener("click", function () {

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill all fields before sending.");
    return;
  }

  const adminNumber = "918925110226";

  const finalMessage =
    "📩 *New Portfolio Enquiry* %0A%0A" +
    "*Name:* " + name + "%0A" +
    "*Email:* " + email + "%0A" +
    "*Message:* " + message;

  const url = "https://wa.me/" + adminNumber + "?text=" + finalMessage;

  window.open(url, "_blank");
});
