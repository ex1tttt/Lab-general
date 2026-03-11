const toggle = document.getElementById('themeToggle');
const headerLogo = document.getElementById('logo');
const footerLogo = document.querySelector('footer img');

toggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');

  headerLogo.src = isDark ? 'photo/icons/LABLogoWhite.svg' : 'photo/icons/LABLogoBlack.svg';
  footerLogo.src = isDark ? 'photo/icons/LABLogoWhite.svg' : 'photo/icons/LABLogoBlack.svg'; 

  toggle.innerHTML = isDark
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><rect width="24" height="24" fill="none"/><path fill="#fff" d="M9.5 2q2.075 0 3.9.788t3.175 2.137T18.713 8.1T19.5 12t-.788 3.9t-2.137 3.175t-3.175 2.138T9.5 22q-1.325 0-2.588-.337T4.5 20.65Q6.825 19.3 8.163 17T9.5 12T8.162 7T4.5 3.35q1.15-.675 2.413-1.012T9.5 2"/></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><rect width="24" height="24" fill="none"/><path fill="currentColor" d="M12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10m0-6a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V2a1 1 0 0 1 1-1m0 18a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1M1 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H2a1 1 0 0 1-1-1m18 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1M7.047 16.953a1 1 0 0 1 0 1.414l-1.41 1.41a1 1 0 1 1-1.414-1.414l1.41-1.41a1 1 0 0 1 1.414 0m12.73-12.73a1 1 0 0 1 0 1.414l-1.41 1.41a1 1 0 1 1-1.414-1.414l1.41-1.41a1 1 0 0 1 1.414 0m-2.824 12.73a1 1 0 0 1 1.414 0l1.41 1.41a1 1 0 1 1-1.414 1.414l-1.41-1.41a1 1 0 0 1 0-1.414M4.223 4.223a1 1 0 0 1 1.414 0l1.41 1.41a1 1 0 0 1-1.414 1.414l-1.41-1.41a1 1 0 0 1 0-1.414"/></svg>`;
});

// Lightbox functionality
const images = document.querySelectorAll('.image_grid img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.lightbox .close');

let scale = 1;
let posX = 0, posY = 0;
let startX = 0, startY = 0;
let isDragging = false;

function updateTransform() {
  lightboxImg.style.transform = `translate(${posX}px, ${posY}px) scale(${scale})`;
}

images.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = img.src;
    scale = 1;
    posX = 0; posY = 0;
    updateTransform();
  });
});

closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});

lightboxImg.addEventListener('wheel', (e) => {
  e.preventDefault();
  const zoomIntensity = 0.1;
  if (e.deltaY < 0) {
    scale = Math.min(scale + zoomIntensity, 4); 
  } else {
    scale = Math.max(1, scale - zoomIntensity); 
    if (scale === 1) { posX = 0; posY = 0; } 
  }
  updateTransform();
});

lightboxImg.addEventListener('mousedown', (e) => {
  if (scale > 1) {
    isDragging = true;
    startX = e.clientX - posX;
    startY = e.clientY - posY;
    lightboxImg.style.cursor = 'grabbing';
  }
});

document.addEventListener('mouseup', () => {
  isDragging = false;
  lightboxImg.style.cursor = 'grab';
});

document.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  posX = e.clientX - startX;
  posY = e.clientY - startY;
  updateTransform();
});

// Carousel functionality
document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".carousel-track");
  const leftBtn = document.querySelector(".carousel-btn.left");
  const rightBtn = document.querySelector(".carousel-btn.right");

  if (!track) return;

  const originalLogos = [...track.children];
  track.innerHTML = '';

  const numSets = 20;
  for (let i = 0; i < numSets; i++) {
    originalLogos.forEach(logo => {
      const clone = logo.cloneNode(true);
      clone.draggable = false;        // prevent drag
      clone.style.userSelect = 'none'; // no text/image selection
      track.appendChild(clone);
    });
  }

  let currentTranslate = 0;
  let animationId;
  let isPaused = false;

  setTimeout(() => {
    initializeCarousel();
  }, 100);

  function initializeCarousel() {
    let singleSetWidth = 0;
    for (let i = 0; i < originalLogos.length; i++) {
      const logo = track.children[i];
      singleSetWidth += logo.offsetWidth + 40; // include gap
    }

    currentTranslate = -singleSetWidth * 10;

    function updatePosition() {
      track.style.transform = `translateX(${currentTranslate}px)`;
    }

    function smoothReset() {
      const resetThreshold = singleSetWidth * 5;
      const centerPosition = -singleSetWidth * 10;

      if (currentTranslate > centerPosition + resetThreshold) {
        currentTranslate -= singleSetWidth;
      } else if (currentTranslate < centerPosition - resetThreshold) {
        currentTranslate += singleSetWidth;
      }
    }

    function animate() {
      if (!isPaused) {
        currentTranslate -= 0.8;
        smoothReset();
        updatePosition();
      }
      animationId = requestAnimationFrame(animate);
    }

    // Hover pause & zoom effect
    const allImages = track.querySelectorAll('img');
    allImages.forEach(img => {
      img.addEventListener('mouseenter', () => {
        isPaused = true;
        img.style.transition = 'transform 0.4s ease';
        img.style.transform = 'scale(1.1)';
      });

      img.addEventListener('mouseleave', () => {
        isPaused = false;
        img.style.transform = 'scale(1)';
      });

      img.addEventListener('dragstart', e => e.preventDefault()); // prevent dragging
    });

    // Button scroll
    function scrollLeft() {
      if (isPaused) return;
      isPaused = true;
      const startPos = currentTranslate;
      const targetPos = currentTranslate + (singleSetWidth / 3);
      const duration = 600;
      const startTime = performance.now();

      function smoothScroll(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 2);

        currentTranslate = startPos + (targetPos - startPos) * easeProgress;
        smoothReset();
        updatePosition();

        if (progress < 1) {
          requestAnimationFrame(smoothScroll);
        } else {
          setTimeout(() => { isPaused = false; }, 800);
        }
      }
      requestAnimationFrame(smoothScroll);
    }

    function scrollRight() {
      if (isPaused) return;
      isPaused = true;
      const startPos = currentTranslate;
      const targetPos = currentTranslate - (singleSetWidth / 3);
      const duration = 600;
      const startTime = performance.now();

      function smoothScroll(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 2);

        currentTranslate = startPos + (targetPos - startPos) * easeProgress;
        smoothReset();
        updatePosition();

        if (progress < 1) {
          requestAnimationFrame(smoothScroll);
        } else {
          setTimeout(() => { isPaused = false; }, 800);
        }
      }
      requestAnimationFrame(smoothScroll);
    }

    if (leftBtn) leftBtn.addEventListener("click", scrollLeft);
    if (rightBtn) rightBtn.addEventListener("click", scrollRight);

    updatePosition();
    animate();
  }
});

// Example event list (you can add multiple events here)
const events = [
  {
    title: "Odkryj siebie",
    date: "2025-09-26T10:00:00",
    location: "Kino DCF Wrocław, ul. J. Piłsudskiego 64A",
    details: "Poczęstunek | Prelekcja | Panel dyskusyjny | Q&A | Strefa konsultacji",
    link: "#"
  }
];

const now = new Date();
const upcoming = events.find(e => new Date(e.date) > now);
const container = document.getElementById("upcomingEvent");

// Helper: capitalize first letter
function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

if (upcoming) {
  const eventDate = new Date(upcoming.date);

  // Format full date with capitalized weekday
  let formattedDate = eventDate.toLocaleDateString("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  formattedDate = capitalizeFirst(formattedDate);

  container.innerHTML = `
    <h4>${upcoming.title}</h4>
    <p><strong>${formattedDate}</strong></p>
    <p>Godzina: ${eventDate.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" })}</p>
    <p>${upcoming.location}</p>
    <div class="countdown" id="countdown"></div>
    <p>${upcoming.details}</p>
    <a href="#contact" class="cta_btn">Kup bilet</a>
  `;

  // Countdown logic
  function updateCountdown() {
    const eventTime = eventDate.getTime();
    const now = new Date().getTime();
    const diff = eventTime - now;

    if (diff <= 0) {
      document.getElementById("countdown").innerHTML =
        "<span>Wydarzenie trwa lub już się zakończyło 🎉</span>";
      clearInterval(interval);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("countdown").innerHTML = `
      <div><span>${days}</span>Dni</div>
      <div><span>${hours}</span>Godz</div>
      <div><span>${minutes}</span>Min</div>
      <div><span>${seconds}</span>Sek</div>
    `;
  }

  updateCountdown();
  const interval = setInterval(updateCountdown, 1000);
} else {
  container.innerHTML = `<div class="no_event">Brak nadchodzących wydarzeń 🚀</div>`;
}
