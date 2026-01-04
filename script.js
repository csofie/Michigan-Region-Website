const carousels = []
let globalTimer = null
const ROTATION_INTERVAL = 5000

function syncCarousels() {
    if (globalTimer) clearInterval(globalTimer);

    globalTimer = setInterval(() => {
        carousels.forEach((c) => {
            if(!c.paused) c.nextSlide();
        });
    }, ROTATION_INTERVAL);
}

function Carousel(rootSelector, slideSelector, dotSelector) {

    // root = carousel container 
    const root = document.querySelector(rootSelector); 
    if(!root) return; // just incase

    const slides = root.querySelectorAll(slideSelector);
    const dots = root.querySelectorAll(dotSelector);

    let current_index = 0;
    let timer = null;

    // displays selected slide
    function showSlide(index) {
        slides.forEach((s) => s.classList.remove("active"));
        dots.forEach((d) => d.classList.remove("active"));

        // only adds active key word back to the chosen slide 
        slides[index].classList.add("active");
        dots[index].classList.add("active");

        current_index = index;
    }

    // move carousel forward by one slide
    function nextSlide() {
        // % slides.length allows the infinite slide loop to occur; wraps back to index 0.
        const next_index = (current_index + 1) % slides.length;
        showSlide(next_index);
    }

    const carouselObj = {nextSlide, paused:false};
    carousels.push(carouselObj);
    showSlide(0); // start state

    // if user clicks on a specific slide, show it. Also restart auto rotate from that spot
    dots.forEach((dot, dot_index) => {
        dot.addEventListener("click", () => {
            showSlide(dot_index);
            syncCarousels();
        });
    });

    // stop rotation on hover
    root.addEventListener("mouseenter", () => {
        carouselObj.paused = true;
    });
    root.addEventListener("mouseleave", () => {
        carouselObj.paused = false;
        syncCarousels();
    });
}

//home page
Carousel(".carousel", ".slide", ".dot")
Carousel(".quote-carousel", ".quote-slide", ".quote-dot")

//summer page
Carousel(".summer-carousel", ".slide", ".dot")
Carousel(".summer-quote-carousel", ".quote-slide", ".quote-dot")

syncCarousels();