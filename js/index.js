
document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.querySelector(".zain-navbar");

    function handleNavbarScroll() {
        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", handleNavbarScroll, {
        passive: true
    });

    handleNavbarScroll();
    const counters = document.querySelectorAll(
        "#zainAchievements .counter"
    );

    const animateCounter = (counter) => {

        const target = Number(counter.dataset.target);
        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress = 1 - Math.pow(1 - progress, 4);

            const currentValue = Math.floor(
                easedProgress * target
            );

            counter.textContent = currentValue.toLocaleString("en-US");

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString("en-US");
            }
        }

        requestAnimationFrame(updateCounter);
    };

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                counters.forEach(counter => {
                    animateCounter(counter);
                });

                observer.disconnect();
            }

        });

    }, {
        threshold: 0.35
    });

    const section = document.querySelector("#zainAchievements");

    if (section) {
        observer.observe(section);
    }
 document.getElementById("zainFooterYear").textContent =
        new Date().getFullYear();
});
