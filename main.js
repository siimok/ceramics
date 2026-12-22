import './consent.js';


// Image paths are relative to the site base (vite.config.js `base`).
const BASE = import.meta.env.BASE_URL;

// The build-time year is the fallback; keep the footer current without a rebuild.
const copyrightYear = document.getElementById("copyright-year");
if (copyrightYear) copyrightYear.textContent = new Date().getFullYear();

const Products = {
    "Kantkoba": "products/kantkoba.png",
    "Külg": "products/kulg.png",
    "Ümarnurk": "products/umarnurk.png",
    "Kantnurk": "products/kantnurk.png",
    "Karniis": "products/karniis.png",
    "Keraamiline tahmatops": "products/keraamiline-tahmatops.jpg",
    "Sokkel": "products/sokkel.png",
};

// Partners' work, same photos as in the gallery (gallery.js); thumbnails are sharp enough here.
const Finished = {
    "Pottsepp Marko Freirik. Valge ümarnurkadega glasuurpottahi": "gallery-thumbnails/glazed/marko-freirik-ahi.jpg",
    "Pottsepp Koldehunt OÜ. Valge kahhelpliit reljeefse taimemustriga": "gallery-thumbnails/stove/koldehunt-pliit.jpg",
    "Pottsepp Tulevana OÜ. Valge kahhelkamin laia nurgaklaasiga": "gallery-thumbnails/glazed/tulevana-kamin.jpg",
    "Pottsepp Lõõritaja OÜ. Lihtpottidest ahi ja pliit": "gallery-thumbnails/unglazed/L7.jpg",
    "Projekteerinud M. Ollino, pottsepp V. Kolla. Valge glasuurpottahi elutoas": "gallery-thumbnails/glazed/40.jpg",
    "Pottsepp Saaremaa Pottsepp OÜ. Valge ümarnurkadega kahhelahi": "gallery-thumbnails/stove/saaremaa-pottsepp-ahi.jpg",
    "Projekteerinud M. Ollino, pottsepp V. Kolla. Valge kahhelpliit küpsetusahjuga": "gallery-thumbnails/stove/PL15.jpg",
    "Pottsepp Kena kolle OÜ. Valge kahhelpliit musta küpsetusahjuga": "gallery-thumbnails/stove/kena-kolle-pliit.jpg",
    "Pottsepp Disainikütteseadmed OÜ. Lihtpottidest kamin palkmaja elutoas": "gallery-thumbnails/unglazed/L9.jpg",
    "Pottsepp Saaremaa Pottsepp OÜ. Valge kahhelpliit soemüüriga": "gallery-thumbnails/glazed/saaremaa-pottsepp-pliit.jpg",
    "Pottsepp O. Toom. Valge glasuurpottahi maalitud kahlitega": "gallery-thumbnails/glazed/7.jpg",
    "Pottsepp Ahinik OÜ. Valge kahhelpliit messingist piirdega": "gallery-thumbnails/stove/ahinik-pliit.jpg",
    "Pottsepp Leease OÜ. Valge kahhelpliit messingist käsipuuga": "gallery-thumbnails/stove/PL12.jpg",
    "Pottsepp Kena kolle OÜ. Valge kahhelpliit roostevabast terasest ahjuustega": "gallery-thumbnails/stove/kena-kolle-pliit-2.jpg",
}

function createCarousel(dataObj, prefix) {
    const keys = Object.keys(dataObj);
    const maximumIndex = keys.length - 1;
    let index = 0;

    // Buttons
    const prevBtn = document.getElementById(`${prefix}-prev`);
    const nextBtn = document.getElementById(`${prefix}-next`);

    if(!prevBtn) return;

    // Images (assume always 3 visible)
    const images = [
        document.getElementById(`${prefix}-image-1`),
        document.getElementById(`${prefix}-image-2`),
        document.getElementById(`${prefix}-image-3`)
    ];

    prevBtn.addEventListener("click", () => {
        index = fitInRange(index - 1, maximumIndex);
        updateCarousel();
    });

    nextBtn.addEventListener("click", () => {
        index = fitInRange(index + 1, maximumIndex);
        updateCarousel();
    });

    function updateCarousel() {
        images.forEach((imgEl, i) => {
            const key = keys[fitInRange(index + i, maximumIndex)];
            imgEl.src = BASE + dataObj[key];
            imgEl.alt = key;
            imgEl.title = key;
        });
    }

    updateCarousel(); // init
}

// --- Helpers ---
function fitInRange(num, max) {
    const size = max + 1;
    return ((num % size) + size) % size;
}

createCarousel(Products, "products");
createCarousel(Finished, "finished");


// altPrefix describes what the photo shows; title (caption) is shown under the image.
function createSlideshow(containerId, altPrefix = "", slidesData = []) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const slidesWrapper = container.querySelector('.slides');
    const arrowLeft = container.querySelector('.slideshow-prev');
    const arrowRight = container.querySelector('.slideshow-next');

    // Insert dynamic slides after the hard-coded first slide
    slidesData.forEach(item => {
        const slide = document.createElement('div');
        slide.classList.add('slide');

        const img = document.createElement('img');
        img.dataset.src = BASE + item.imageUrl;  // loaded when the slide is shown
        img.alt = [altPrefix, item.title].filter(Boolean).join(". ");

        const title = document.createElement('div');
        title.classList.add('slide-title');
        title.textContent = item.title;

        slide.appendChild(img);
        slide.appendChild(title);

        slidesWrapper.appendChild(slide);
    });

    // Select all slides
    const slides = slidesWrapper.querySelectorAll('.slide');
    let currentIndex = 0;

    function loadImage(index) {
        const img = slides[index].querySelector('img');
        if (img && img.dataset.src) {
            img.src = img.dataset.src;
            delete img.dataset.src;
        }
    }

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.style.display = i === index ? 'flex' : 'none';
        });
        // Load the shown image, plus its neighbours so the next click is instant
        loadImage(index);
        loadImage(fitInRange(index + 1, slides.length - 1));
        loadImage(fitInRange(index - 1, slides.length - 1));
    }

    function go(step) {
        currentIndex = fitInRange(currentIndex + step, slides.length - 1);
        showSlide(currentIndex);
    }

    // Initial display
    showSlide(currentIndex);

    // Arrow navigation
    arrowLeft.addEventListener('click', () => go(-1));
    arrowRight.addEventListener('click', () => go(1));

    // Swipe navigation on touch screens
    let touchStartX = null;
    let touchStartY = null;
    slidesWrapper.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].clientX;
        touchStartY = event.changedTouches[0].clientY;
    }, { passive: true });
    slidesWrapper.addEventListener('touchend', (event) => {
        if (touchStartX === null) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        touchStartX = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
            go(dx < 0 ? 1 : -1);
        }
    });
}

createSlideshow("product-slideshow", "", [
    { title: "Kantkoba", imageUrl: "products/kantkoba.png" },
    { title: "Ümarnurk", imageUrl: "products/umarnurk.png" },
    { title: "Kantnurk", imageUrl: "products/kantnurk.png" },
    { title: "Karniis", imageUrl: "products/karniis.png" },
    { title: "Keraamiline tahmatops", imageUrl: "products/keraamiline-tahmatops.jpg" },
    { title: "Sokkel", imageUrl: "products/sokkel.png" },
]);

createSlideshow("with-images-slideshow", "Piltidega ahjupott", [
    { title: "Lilleline muster", imageUrl: "with-images/lilled.jpg" },
    { title: "Vein ja viinamarjad", imageUrl: "with-images/korv.jpg" },
    { title: "Viljapead", imageUrl: "with-images/viljapea.jpg" },
    { title: "Suurtihane", imageUrl: "with-images/lind.jpg" },
    { title: "Linnud ja õunad", imageUrl: "with-images/lind2.jpg" },
    { title: "Kaks roosi", imageUrl: "with-images/lilled2.jpg" },
    { title: "Kibuvits", imageUrl: "with-images/lilled3.jpg" },
    { title: "Ingel (Poiss)", imageUrl: "with-images/mutoloogia.jpg" },
    { title: "Ingel (Tüdruk)", imageUrl: "with-images/mutoloogia2.jpg" },
    { title: "Veski 1", imageUrl: "with-images/veski.jpg" },
    { title: "Veski 2", imageUrl: "with-images/veski2.jpg" },
    { title: "Veski 3", imageUrl: "with-images/veski3.jpg" },
    { title: "Veski 4", imageUrl: "with-images/veski4.jpg" },
    { title: "Hobused 1", imageUrl: "with-images/hobused.jpg" },
    { title: "Hobused 2", imageUrl: "with-images/hobused2.jpg" },
    { title: "Hobused 3", imageUrl: "with-images/hobused3.jpg" },
    { title: "Väike sinine kimp", imageUrl: "with-images/lilled4.jpg" },
    { title: "Suured sinised lilled", imageUrl: "with-images/lilled5.jpg" },
]);


createSlideshow("glazed-slideshow");
createSlideshow("unglazed-slideshow");
createSlideshow("stove-slideshow");

/* Mobile nav over the hero: solid once the hero photo has scrolled up under the nav (see style.css). */
const siteNav = document.querySelector("nav");
const heroText = document.querySelector(".hero .hero-text");
if (siteNav && heroText) {
    // The paragraph starts right where the photo ends.
    const updateNav = () => {
        siteNav.classList.toggle("nav-solid", heroText.getBoundingClientRect().top <= siteNav.offsetHeight);
    };
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    window.addEventListener("resize", updateNav);
}

/*Mobile menu toggle*/

const hamburgerButton = document.getElementById("hamburger-button");
const mobileMenu = document.getElementById("mobile-menu");

hamburgerButton.addEventListener("click", () => {
    const open = hamburgerButton.getAttribute("aria-expanded") !== "true";
    hamburgerButton.setAttribute("aria-expanded", String(open));
    mobileMenu.style.display = open ? "flex" : "none";
});
