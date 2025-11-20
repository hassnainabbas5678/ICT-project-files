    const counters = document.querySelectorAll(".counter");
    const speed = 200; // lower = faster

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute("data-target");
                const count = +counter.innerText;
                const increment = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target;
                }
            };

            updateCount();
        });
    };

    // Trigger animation when section is visible
    let started = false;
    window.addEventListener("scroll", () => {
        const section = document.querySelector("#counters");
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 100 && !started) {
            animateCounters();
            started = true;
        }
    });
