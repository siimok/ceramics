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

    function go(step) {
        index = fitInRange(index + step, maximumIndex);
        updateCarousel();
    }

    prevBtn.addEventListener("click", () => go(-1));
    nextBtn.addEventListener("click", () => go(1));
    addSwipe(
        images[0].closest(".carousel-row"),
        images[0].closest(".carousel-row > div:not(.arrow-col)"),
        go,
        (copy, step) => render(copy.querySelectorAll(".carousel-image"), index + step),
    );

    // Shows the photos starting at `start` in the given image elements.
    function render(imgEls, start) {
        imgEls.forEach((imgEl, i) => {
            const key = keys[fitInRange(start + i, maximumIndex)];
            imgEl.src = BASE + dataObj[key];
            imgEl.alt = key;
            imgEl.title = key;
        });
    }

    function updateCarousel() {
        // Preload the photos a swipe or click away, so they slide in already loaded.
        [index - 1, index + 1, index + images.length].forEach((i) => {
            new Image().src = BASE + dataObj[keys[fitInRange(i, maximumIndex)]];
        });
        render(images, index);
    }

    updateCarousel(); // init
}

// --- Helpers ---
function fitInRange(num, max) {
    const size = max + 1;
    return ((num % size) + size) % size;
}

// Swipe navigation on touch screens, as a sliding track: while dragging, the current photo
// follows the finger and a copy showing the next (or previous) photo slides in right beside
// it. Past 50px the track completes the move, a shorter drag springs back.
// go(step) switches the real gallery: 1 = next (swipe left), -1 = previous (swipe right).
// renderNeighbor(copy, step) makes the copy show the photo `step` away.
// Mostly vertical gestures are left alone, so the page still scrolls normally
// (the swipe area has touch-action: pan-y in style.css).
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const SWIPE_GAP = 16; // px between the two photos on the track

function addSwipe(area, target, go, renderNeighbor) {
    let startX = 0;
    let startY = 0;
    let dx = 0;
    let direction = null; // null until the gesture is clearly "x" or "y"
    let animating = false;
    let neighbor = null;  // the copy showing the next/previous photo
    let neighborStep = 0;

    const spacing = () => target.offsetWidth + SWIPE_GAP;

    // The copy sits exactly over the target (its parent is positioned in style.css).
    function showNeighbor(step) {
        if (neighbor && neighborStep === step) return;
        removeNeighbor();
        neighbor = target.cloneNode(true);
        neighbor.removeAttribute("id");
        neighbor.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
        neighbor.setAttribute("aria-hidden", "true");
        neighbor.querySelectorAll("img").forEach((img) => { img.loading = "eager"; });
        Object.assign(neighbor.style, {
            position: "absolute",
            top: `${target.offsetTop}px`,
            left: `${target.offsetLeft}px`,
            width: `${target.offsetWidth}px`,
            height: `${target.offsetHeight}px`,
            margin: "0",
            pointerEvents: "none",
            transform: "",
        });
        renderNeighbor(neighbor, step);
        target.after(neighbor); // right after the target, so :first-child/:last-child styles of its siblings still hold
        neighborStep = step;
    }

    function removeNeighbor() {
        neighbor?.remove();
        neighbor = null;
    }

    // x is the target's offset; the neighbour follows one photo-width (plus gap) beside it.
    function move(x) {
        target.style.transform = x ? `translateX(${x}px)` : "";
        if (neighbor) neighbor.style.transform = `translateX(${x + neighborStep * spacing()}px)`;
    }

    // Resolves when the animation ends, or after its duration at the latest: browsers can
    // pause animations (background tab, power saving), and a swipe must never get stuck.
    function animate(el, from, to, duration) {
        const animation = el.animate(
            [{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }],
            { duration, easing: "ease-out" },
        );
        const timeout = new Promise((resolve) => setTimeout(resolve, duration + 50));
        return Promise.race([animation.finished, timeout]).finally(() => animation.cancel());
    }

    area.addEventListener("touchstart", (event) => {
        if (animating) return;
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
        dx = 0;
        direction = null;
    }, { passive: true });

    area.addEventListener("touchmove", (event) => {
        if (animating) return;
        const moveX = event.touches[0].clientX - startX;
        const moveY = event.touches[0].clientY - startY;
        if (direction === null && Math.max(Math.abs(moveX), Math.abs(moveY)) > 10) {
            direction = Math.abs(moveX) > Math.abs(moveY) ? "x" : "y";
        }
        if (direction !== "x" || reduceMotion.matches) {
            if (direction === "x") dx = moveX;
            return;
        }
        dx = moveX;
        if (dx !== 0) showNeighbor(dx < 0 ? 1 : -1); // next photo on the right, previous on the left
        move(dx);
    }, { passive: true });

    // A cancelled gesture (the browser took over the touch) never changes the photo.
    const end = async (event) => {
        if (animating || direction !== "x") return;
        direction = null;
        const step = dx < 0 ? 1 : -1;
        const complete = event.type === "touchend" && Math.abs(dx) > 50;

        if (reduceMotion.matches || !neighbor) {
            if (complete) go(step);
            return;
        }

        animating = true;
        const s = spacing();
        try {
            if (complete) {
                // Slide the track one photo over: the target leaves, the neighbour lands.
                const out = -step * s;
                target.style.transform = `translateX(${out}px)`;
                neighbor.style.transform = "";
                await Promise.all([
                    animate(target, dx, out, 250),
                    animate(neighbor, dx + step * s, 0, 250),
                ]);
                go(step);  // the real gallery now shows what the neighbour showed
                target.style.transform = "";
            } else {
                move(0);
                await Promise.all([
                    animate(target, dx, 0, 200),
                    animate(neighbor, dx + step * s, step * s, 200),
                ]);
            }
        } finally {
            removeNeighbor();
            target.style.transform = "";
            animating = false;
        }
    };
    area.addEventListener("touchend", end);
    area.addEventListener("touchcancel", end);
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

    addSwipe(slidesWrapper, slidesWrapper, go, (copy, step) => {
        const shown = fitInRange(currentIndex + step, slides.length - 1);
        copy.querySelectorAll(".slide").forEach((slide, i) => {
            slide.style.display = i === shown ? "flex" : "none";
            const img = slide.querySelector("img");
            if (i === shown && img?.dataset.src) img.src = img.dataset.src;
        });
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
