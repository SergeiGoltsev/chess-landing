document.addEventListener('DOMContentLoaded', () => {
    initSliderOne();
    initSliderTwo();
});


// ПЕРВЫЙ СЛАЙДЕР: СЛАЙДЕР ЭТАПЫ

function initSliderOne() {
    const wrapper = document.querySelector('.s1-wrapper');
    const track = document.querySelector('.s1-track');
    const slides = document.querySelectorAll('.s1-slide');
    const prevBtn = document.querySelector('#s1-controls .prev-btn');
    const nextBtn = document.querySelector('#s1-controls .next-btn');
    const dotsContainer = document.querySelector('.pagination-dots');

    let currentIndex = 0;
    let slidesPerPage = 1;
    let maxIndex = slides.length - 1;

    function updateParams() {
        const width = window.innerWidth;

        if (width >= 880) {
            track.style.transform = `translateX(0px)`;
            return;
        } else if (width >= 600 && width < 880) {
            slidesPerPage = 2;
        } else {
            slidesPerPage = 1;
        }

        maxIndex = slides.length - slidesPerPage;
        if (currentIndex > maxIndex) currentIndex = maxIndex;

        resizeSlides();
        moveTrack();
        createDots();
    }

    function resizeSlides() {
        const wrapperWidth = wrapper.clientWidth;
        const gap = 20;

        const slideWidth = (wrapperWidth - (gap * (slidesPerPage - 1))) / slidesPerPage;

        slides.forEach(slide => {
            slide.style.width = `${slideWidth}px`;
        });
    }

    function moveTrack() {
        if (window.innerWidth >= 880) return;
        const slideWidth = slides[0].clientWidth;
        const gap = 20;

        const translateValue = currentIndex * (slideWidth + gap);
        track.style.transform = `translateX(-${translateValue}px)`;

        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= maxIndex;

        const dots = dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentIndex);
        });
    }

    function createDots() {
        dotsContainer.innerHTML = '';
        for (let i = 0; i <= maxIndex; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === currentIndex) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentIndex = i;
                moveTrack();
            });
            dotsContainer.appendChild(dot);
        }
    }

    nextBtn.addEventListener('click', () => {
        if (currentIndex < maxIndex) {
            currentIndex++;
            moveTrack();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            moveTrack();
        }
    });

    window.addEventListener('resize', updateParams);
    updateParams();
}

// ВТОРОЙ СЛАЙДЕР: СЛАЙДЕР УЧАСТНИКИ

function initSliderTwo() {
    const wrapper = document.querySelector('.s2-wrapper');
    const track = document.querySelector('.s2-track');
    const originalSlides = document.querySelectorAll('.s2-slide');
    const prevBtn = document.querySelector('#s2-controls .prev-btn');
    const nextBtn = document.querySelector('#s2-controls .next-btn');
    const numericPage = document.querySelector('.pagination-numeric');

    const totalOriginal = originalSlides.length;
    let slidesPerPage = 3;
    let currentIndex = 0;
    let autoplayTimer = null;

    const gap = 20;
    const cloneCount = 3;

    for (let i = 0; i < cloneCount; i++) {
        const cloneFirst = originalSlides[i].cloneNode(true);
        cloneFirst.classList.add('clone');
        track.appendChild(cloneFirst);

        const cloneLast = originalSlides[totalOriginal - 1 - i].cloneNode(true);
        cloneLast.classList.add('clone');
        track.insertBefore(cloneLast, track.firstChild);
    }

    const allSlides = track.querySelectorAll('.s2-slide');

    function updateParams() {
        const width = window.innerWidth;
        if (width >= 1024) {
            slidesPerPage = 3;
        } else if (width >= 600) {
            slidesPerPage = 2;
        } else {
            slidesPerPage = 1;
        }

        resizeSlides();
        moveTrack(false);
    }

    function resizeSlides() {
        const wrapperWidth = wrapper.clientWidth;

        const slideWidth = (wrapperWidth - (gap * (slidesPerPage - 1))) / slidesPerPage;

        allSlides.forEach(slide => {
            slide.style.width = `${slideWidth}px`;
        });
    }

    function moveTrack(animated = true) {
        const slideWidth = allSlides[0].clientWidth;

        if (animated) {
            track.style.transition = 'transform 0.4s ease-in-out';
        } else {
            track.style.transition = 'none';
        }

        const targetVisualIndex = currentIndex + cloneCount;

        const translateValue = targetVisualIndex * (slideWidth + gap);
        track.style.transform = `translateX(-${translateValue}px)`;

        updatePagination();
    }

    function updatePagination() {
        let displayIndex = currentIndex + 1;
        if (displayIndex > totalOriginal) displayIndex = 1;
        if (displayIndex < 1) displayIndex = totalOriginal;

        const currentStr = String(displayIndex);
        const totalStr = String(totalOriginal);
        numericPage.innerHTML = `${currentStr}<span class="pagination-numeric__total">/&nbsp;${totalStr}</span>`;
    }

    track.addEventListener('transitionend', () => {
        if (currentIndex >= totalOriginal) {
            currentIndex = 0;
            moveTrack(false);
        } else if (currentIndex < 0) {
            currentIndex = totalOriginal - 1;
            moveTrack(false);
        }
    });

    function nextSlide() {
        currentIndex++;
        moveTrack(true);
    }

    function prevSlide() {
        currentIndex--;
        moveTrack(true);
    }

    function startAutoplay() {
        stopAutoplay();
        autoplayTimer = setInterval(nextSlide, 4000);
    }

    function stopAutoplay() {
        if (autoplayTimer) clearInterval(autoplayTimer);
    }

    nextBtn.addEventListener('click', () => {
        nextSlide();
        startAutoplay();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        startAutoplay();
    });

    wrapper.addEventListener('mouseenter', stopAutoplay);
    wrapper.addEventListener('mouseleave', startAutoplay);

    window.addEventListener('resize', updateParams);

    updateParams();
    startAutoplay();
}