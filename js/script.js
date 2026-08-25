/*==================================================
NIDUKA NETHSARA PORTFOLIO
SCRIPT.JS — FINAL CLEAN VERSION
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==================================================
    ELEMENTS
    ==================================================*/

    const body = document.body;
    const header = document.querySelector("header");

    const scrollTopBtn = document.querySelector(".scroll-top");
    const progressBar = document.querySelector(".scroll-progress-bar");

    const hamburger = document.querySelector(".hamburger");
    const mobileMenu = document.querySelector(".mobile-menu");

    const themeToggle = document.getElementById("themeToggle");

    const loader = document.getElementById("loader");

    const contactForm = document.getElementById("contact-form");
    const toast = document.getElementById("toast");

    const reveals = document.querySelectorAll(".reveal");

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav ul li a");

    const filterButtons =
        document.querySelectorAll(".portfolio-filter button");

    const portfolioCards =
        document.querySelectorAll(".portfolio-card");

    const counters =
        document.querySelectorAll(".counter");

    const skillBars =
        document.querySelectorAll(".progress-bar");

    /*==================================================
    REVEAL ANIMATION
    ==================================================*/

    function revealElements() {

        reveals.forEach((element) => {

            const windowHeight = window.innerHeight;
            const revealTop =
                element.getBoundingClientRect().top;

            const revealPoint = 120;

            if (revealTop < windowHeight - revealPoint) {

                element.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", revealElements);
    window.addEventListener("load", revealElements);

    revealElements();


    /*==================================================
    SCROLL TO TOP
    ==================================================*/

    function updateScrollTop() {

        if (!scrollTopBtn) return;

        if (window.scrollY > 500) {

            scrollTopBtn.classList.add("active");

        } else {

            scrollTopBtn.classList.remove("active");

        }

    }

    window.addEventListener("scroll", updateScrollTop);

    if (scrollTopBtn) {

        scrollTopBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /*==================================================
    HEADER SCROLL EFFECT
    ==================================================*/

    let lastScroll = 0;

    function updateHeader() {

        if (!header) return;

        const currentScroll = window.scrollY;

        /* Background */

        if (currentScroll > 80) {

            header.style.background =
                "rgba(8,17,31,.92)";

            header.style.backdropFilter =
                "blur(20px)";

        } else {

            header.style.background =
                "rgba(8,17,31,.75)";

            header.style.backdropFilter =
                "blur(12px)";

        }

        /* Hide / Show */

        if (currentScroll <= 0) {

            header.classList.remove("hide");
            header.classList.add("show");

        } else if (
            currentScroll > lastScroll &&
            currentScroll > 120
        ) {

            header.classList.add("hide");
            header.classList.remove("show");

        } else {

            header.classList.remove("hide");
            header.classList.add("show");

        }

        lastScroll = currentScroll;

    }

    window.addEventListener("scroll", updateHeader);


    /*==================================================
    ACTIVE NAVIGATION
    ==================================================*/

    function updateActiveNavigation() {

        let current = "";

        sections.forEach((section) => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY <
                sectionTop + sectionHeight
            ) {

                current =
                    section.getAttribute("id");

            }

        });

        navLinks.forEach((link) => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                "#" + current
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation
    );


    /*==================================================
    SMOOTH SCROLL
    ==================================================*/

    document
        .querySelectorAll('a[href^="#"]')
        .forEach((anchor) => {

            anchor.addEventListener("click", function (event) {

                const href =
                    this.getAttribute("href");

                if (!href || href === "#") return;

                const target =
                    document.querySelector(href);

                if (!target) return;

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            });

        });


    /*==================================================
    HAMBURGER MENU
    ==================================================*/

    if (hamburger && mobileMenu) {

        hamburger.addEventListener("click", () => {

            hamburger.classList.toggle("active");

            mobileMenu.classList.toggle("active");

        });

        mobileMenu
            .querySelectorAll("a")
            .forEach((link) => {

                link.addEventListener("click", () => {

                    hamburger.classList.remove("active");

                    mobileMenu.classList.remove("active");

                });

            });

    }


    /*==================================================
    DARK / LIGHT MODE
    ==================================================*/

    if (themeToggle) {

        const savedTheme =
            localStorage.getItem("theme");

        if (savedTheme === "light") {

            body.classList.add("light-mode");

            themeToggle.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

        } else {

            themeToggle.innerHTML =
                '<i class="fa-solid fa-moon"></i>';

        }


        themeToggle.addEventListener("click", () => {

            body.classList.toggle("light-mode");

            const isLight =
                body.classList.contains("light-mode");

            if (isLight) {

                localStorage.setItem(
                    "theme",
                    "light"
                );

                themeToggle.innerHTML =
                    '<i class="fa-solid fa-sun"></i>';

            } else {

                localStorage.setItem(
                    "theme",
                    "dark"
                );

                themeToggle.innerHTML =
                    '<i class="fa-solid fa-moon"></i>';

            }

        });

    }


    /*==================================================
    PORTFOLIO FILTER
    ==================================================*/

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            filterButtons.forEach((btn) => {

                btn.classList.remove("active");

            });

            button.classList.add("active");

            const filter =
                button.getAttribute("data-filter");

            portfolioCards.forEach((card) => {

                const category =
                    (
                        card.getAttribute(
                            "data-category"
                        ) || ""
                    ).toLowerCase();

                const shouldShow =
                    filter === "all" ||
                    category === filter;

                if (shouldShow) {

                    card.style.display = "block";

                    requestAnimationFrame(() => {

                        card.classList.remove(
                            "filter-hide"
                        );

                        card.classList.add(
                            "filter-show"
                        );

                    });

                } else {

                    card.classList.remove(
                        "filter-show"
                    );

                    card.classList.add(
                        "filter-hide"
                    );

                    setTimeout(() => {

                        if (
                            card.classList.contains(
                                "filter-hide"
                            )
                        ) {

                            card.style.display =
                                "none";

                        }

                    }, 300);

                }

            });

        });

    });


    /*==================================================
    SKILL BAR ANIMATION
    ==================================================*/

    function animateSkills() {

        skillBars.forEach((bar) => {

            let targetWidth = "0%";

            if (bar.classList.contains("gd")) {

                targetWidth = "90%";

            } else if (
                bar.classList.contains("photo")
            ) {

                targetWidth = "80%";

            } else if (
                bar.classList.contains("html")
            ) {

                targetWidth = "70%";

            } else if (
                bar.classList.contains("js")
            ) {

                targetWidth = "30%";

            }

            bar.style.width = "0%";

            setTimeout(() => {

                bar.style.width =
                    targetWidth;

            }, 300);

        });

    }

    window.addEventListener(
        "load",
        animateSkills
    );


    /*==================================================
    HERO IMAGE 3D EFFECT
    ==================================================*/

    const heroImage =
        document.querySelector(".hero-image img");

    if (heroImage && window.innerWidth > 991) {

        heroImage.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    heroImage.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;

                const rotateY =
                    ((x / rect.width) - 0.5) * 10;

                const rotateX =
                    ((y / rect.height) - 0.5) * -10;

                heroImage.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     scale(1.03)`;

            }
        );

        heroImage.addEventListener(
            "mouseleave",
            () => {

                heroImage.style.transform =
                    "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

            }
        );

    }


    /*==================================================
    PREMIUM LOADER
    ==================================================*/

    window.addEventListener("load", () => {

        document.body.style.opacity = "1";

        if (loader) {

            setTimeout(() => {

                loader.classList.add("hide");

            }, 1200);

        }

    });


    /*==================================================
    AUTO COPYRIGHT YEAR
    ==================================================*/

    const copyright =
        document.querySelector(".copyright");

    if (copyright) {

        copyright.innerHTML =
            `© ${new Date().getFullYear()} Niduka Nethsara. All Rights Reserved.`;

    }


    /*==================================================
    ANIMATED COUNTERS
    ==================================================*/

    let counterStarted = false;

    function startCounters() {

        if (counterStarted) return;

        const stats =
            document.querySelector(".stats-container");

        if (!stats) return;

        const top =
            stats.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            counterStarted = true;

            counters.forEach((counter) => {

                const target =
                    Number(counter.dataset.target);

                if (!target) return;

                let count = 0;

                const speed =
                    target / 80;

                function updateCounter() {

                    count += speed;

                    if (count < target) {

                        counter.innerText =
                            Math.floor(count);

                        requestAnimationFrame(
                            updateCounter
                        );

                    } else {

                        counter.innerText =
                            target + "+";

                    }

                }

                updateCounter();

            });

        }

    }

    window.addEventListener(
        "scroll",
        startCounters
    );

    window.addEventListener(
        "load",
        startCounters
    );


    /*==================================================
    SCROLL PROGRESS BAR
    ==================================================*/

    function updateProgressBar() {

        if (!progressBar) return;

        const scrollTop =
            window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (documentHeight <= 0) {

            progressBar.style.width = "0%";

            return;

        }

        const progress =
            (scrollTop / documentHeight) * 100;

        progressBar.style.width =
            `${Math.min(progress, 100)}%`;

    }

    window.addEventListener(
        "scroll",
        updateProgressBar
    );


    /*==================================================
    EMAILJS CONTACT FORM
    ==================================================*/

    if (
        typeof emailjs !== "undefined" &&
        contactForm
    ) {

        emailjs.init({
            publicKey:
                "Wxpy-1Pl1fwNoIuAg"
        });


        contactForm.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();

                const button =
                    contactForm.querySelector(
                        "button"
                    );

                if (!button) return;

                const originalText =
                    button.innerHTML;

                button.innerHTML =
                    "Sending...";

                button.disabled = true;


                emailjs.sendForm(

                    "service_zpv4b05",

                    "template_1xcxmfg",

                    contactForm

                )
                .then(() => {

                    showToast();

                    contactForm.reset();

                })
                .catch((error) => {

                    console.error(
                        "EmailJS Error:",
                        error
                    );

                    alert(
                        "❌ Failed to send message. Please try again."
                    );

                })
                .finally(() => {

                    button.innerHTML =
                        originalText;

                    button.disabled = false;

                });

            }
        );

    }


    /*==================================================
    TOAST
    ==================================================*/

    function showToast() {

        if (!toast) return;

        toast.classList.add("show");

        setTimeout(() => {

            toast.classList.remove("show");

        }, 3000);

    }


    /*==================================================
    PROJECT GALLERY LIGHTBOX
    ==================================================*/

    const lightbox =
        document.getElementById("lightbox");

    const lightboxImg =
        document.getElementById("lightbox-img");

    const lightboxClose =
        document.querySelector(".lightbox-close");

    const lightboxPrev =
        document.querySelector(".lightbox-prev");

    const lightboxNext =
        document.querySelector(".lightbox-next");

    const lightboxCounter =
        document.querySelector(".lightbox-counter");


    let currentGallery = [];

    let currentGalleryIndex = 0;

    let zoom = 1;


    /*==================================================
    RESET ZOOM
    ==================================================*/

    function resetZoom() {

        zoom = 1;

        if (lightboxImg) {

            lightboxImg.style.transform =
                "scale(1)";

        }

    }


    /*==================================================
    SHOW GALLERY IMAGE
    ==================================================*/

    function showGalleryImage() {

        if (
            !lightboxImg ||
            currentGallery.length === 0
        ) {

            return;

        }

        resetZoom();

        const image =
            currentGallery[currentGalleryIndex];

        lightboxImg.classList.remove("loaded");

        lightboxImg.src = image;

        lightboxImg.alt =
            `Project image ${currentGalleryIndex + 1}`;


        lightboxImg.onload = () => {

            lightboxImg.classList.add("loaded");

        };


        if (lightboxCounter) {

            lightboxCounter.textContent =
                `${currentGalleryIndex + 1} / ${currentGallery.length}`;

        }


        /* Arrows */

        const multipleImages =
            currentGallery.length > 1;

        if (lightboxPrev) {

            lightboxPrev.style.display =
                multipleImages ? "flex" : "none";

        }

        if (lightboxNext) {

            lightboxNext.style.display =
                multipleImages ? "flex" : "none";

        }

    }


    /*==================================================
    OPEN PROJECT GALLERY
    ==================================================*/

    function openProjectGallery(card) {

        if (
            !lightbox ||
            !lightboxImg ||
            !card
        ) {

            return;

        }

        const galleryData =
            card.getAttribute("data-gallery");

        if (!galleryData) {

            console.warn(
                "No gallery images found for this project."
            );

            return;

        }


        currentGallery =
            galleryData
                .split(",")
                .map((image) => image.trim())
                .filter(Boolean);


        if (currentGallery.length === 0) {

            return;

        }


        currentGalleryIndex = 0;

        resetZoom();

        showGalleryImage();

        lightbox.classList.add("active");

        document.body.style.overflow =
            "hidden";

    }


    /*==================================================
    NEXT IMAGE
    ==================================================*/

    function nextGalleryImage() {

        if (currentGallery.length <= 1) return;

        currentGalleryIndex++;

        if (
            currentGalleryIndex >=
            currentGallery.length
        ) {

            currentGalleryIndex = 0;

        }

        showGalleryImage();

    }


    /*==================================================
    PREVIOUS IMAGE
    ==================================================*/

    function previousGalleryImage() {

        if (currentGallery.length <= 1) return;

        currentGalleryIndex--;

        if (currentGalleryIndex < 0) {

            currentGalleryIndex =
                currentGallery.length - 1;

        }

        showGalleryImage();

    }


    /*==================================================
    CLOSE GALLERY
    ==================================================*/

    function closeProjectGallery() {

        if (!lightbox) return;

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

        resetZoom();

        if (lightboxImg) {

            lightboxImg.src = "";

            lightboxImg.classList.remove(
                "loaded"
            );

        }

        currentGallery = [];

        currentGalleryIndex = 0;

    }


    /*==================================================
    VIEW PROJECT BUTTON
    ==================================================*/

    portfolioCards.forEach((card) => {

        const viewButton =
            card.querySelector(".view-project");

        if (viewButton) {

            viewButton.addEventListener(
                "click",
                (event) => {

                    event.preventDefault();

                    event.stopPropagation();

                    openProjectGallery(card);

                }
            );

        }

    });


    /*==================================================
    MAIN PROJECT IMAGE CLICK
    ==================================================*/

    portfolioCards
        .forEach((card) => {

            const image =
                card.querySelector("img");

            if (!image) return;

            image.addEventListener(
                "click",
                () => {

                    openProjectGallery(card);

                }
            );

        });


    /*==================================================
    LIGHTBOX NEXT / PREVIOUS
    ==================================================*/

    if (lightboxNext) {

        lightboxNext.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                nextGalleryImage();

            }
        );

    }


    if (lightboxPrev) {

        lightboxPrev.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                previousGalleryImage();

            }
        );

    }


    /*==================================================
    LIGHTBOX CLOSE
    ==================================================*/

    if (lightboxClose) {

        lightboxClose.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                closeProjectGallery();

            }
        );

    }


    /*==================================================
    CLICK OUTSIDE LIGHTBOX
    ==================================================*/

    if (lightbox) {

        lightbox.addEventListener(
            "click",
            (event) => {

                if (
                    event.target === lightbox
                ) {

                    closeProjectGallery();

                }

            }
        );

    }


    /*==================================================
    LIGHTBOX ZOOM
    ==================================================*/

    if (lightboxImg) {

        /* Double click */

        lightboxImg.addEventListener(
            "dblclick",
            (event) => {

                event.preventDefault();

                zoom =
                    zoom === 1 ? 2 : 1;

                lightboxImg.style.transform =
                    `scale(${zoom})`;

            }
        );


        /* Mouse wheel */

        if (lightbox) {

            lightbox.addEventListener(
                "wheel",
                (event) => {

                    if (
                        !lightbox.classList.contains(
                            "active"
                        )
                    ) {

                        return;

                    }

                    event.preventDefault();

                    if (event.deltaY < 0) {

                        zoom += 0.2;

                    } else {

                        zoom -= 0.2;

                    }

                    zoom =
                        Math.max(
                            1,
                            Math.min(4, zoom)
                        );

                    lightboxImg.style.transform =
                        `scale(${zoom})`;

                },
                { passive: false }
            );

        }

    }


    /*==================================================
    MOBILE TOUCH SWIPE
    ==================================================*/

    if (lightboxImg) {

        let touchStartX = 0;

        let touchEndX = 0;


        lightboxImg.addEventListener(
            "touchstart",
            (event) => {

                touchStartX =
                    event.changedTouches[0]
                        .screenX;

            },
            { passive: true }
        );


        lightboxImg.addEventListener(
            "touchend",
            (event) => {

                touchEndX =
                    event.changedTouches[0]
                        .screenX;

                const distance =
                    touchEndX - touchStartX;

                if (Math.abs(distance) < 50) {

                    return;

                }

                if (distance < 0) {

                    nextGalleryImage();

                } else {

                    previousGalleryImage();

                }

            },
            { passive: true }
        );

    }


    /*==================================================
    KEYBOARD CONTROLS
    ==================================================*/

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                !lightbox ||
                !lightbox.classList.contains(
                    "active"
                )
            ) {

                return;

            }

            if (event.key === "Escape") {

                closeProjectGallery();

            }

            if (event.key === "ArrowRight") {

                event.preventDefault();

                nextGalleryImage();

            }

            if (event.key === "ArrowLeft") {

                event.preventDefault();

                previousGalleryImage();

            }

        }
    );


    /*==================================================
    CUSTOM CURSOR
    ==================================================*/

    if (window.innerWidth > 991) {

        const cursorDot =
            document.querySelector(".cursor-dot");

        const cursorOutline =
            document.querySelector(
                ".cursor-outline"
            );

        if (
            cursorDot &&
            cursorOutline
        ) {

            document.addEventListener(
                "mousemove",
                (event) => {

                    cursorDot.style.left =
                        `${event.clientX}px`;

                    cursorDot.style.top =
                        `${event.clientY}px`;

                    requestAnimationFrame(() => {

                        cursorOutline.style.left =
                            `${event.clientX}px`;

                        cursorOutline.style.top =
                            `${event.clientY}px`;

                    });

                }
            );


            document
                .querySelectorAll(
                    "a, button, .portfolio-card, .service-card"
                )
                .forEach((item) => {

                    item.addEventListener(
                        "mouseenter",
                        () => {

                            cursorOutline.classList.add(
                                "hover"
                            );

                        }
                    );

                    item.addEventListener(
                        "mouseleave",
                        () => {

                            cursorOutline.classList.remove(
                                "hover"
                            );

                        }
                    );

                });

        }

    }


    /*==================================================
    CONSOLE MESSAGE
    ==================================================*/

    console.log(
        "%cWelcome to Niduka Nethsara Portfolio",
        "color:#00c2ff;font-size:18px;font-weight:bold;"
    );

    console.log(
        "%cDesigned with ❤️ using HTML, CSS & JavaScript",
        "color:#ffffff;font-size:14px;"
    );

});