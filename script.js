document.addEventListener("DOMContentLoaded", () => {
    const landing = document.getElementById("landing");
    const gallery = document.getElementById("gallery");
    const themeToggle = document.getElementById("theme-toggle");
    const siteHeader = document.getElementById("site-header");
    let lightMode = false;

    // Landing click to enter gallery (show only first image)
    landing.addEventListener("click", () => {
        landing.style.opacity = 0;
        setTimeout(() => {
            landing.classList.add("hidden");
            gallery.classList.remove("hidden");
            document.getElementById("first-image").classList.remove("hidden");
            document.body.style.overflow = "auto";
            siteHeader.classList.remove("hidden");
            // Scroll to first image immediately
            document.getElementById("first-image").scrollIntoView({ behavior: "auto" });
        }, 1000);
    });

    // First image click to show rest of gallery
    const firstImage = document.getElementById("first-image");
    const restGallery = document.getElementById("rest-gallery");
    const galleryMusic = document.getElementById("gallery-music");
    // Show full gallery immediately after clicking V
    landing.addEventListener("click", () => {
        landing.style.opacity = 0;
        setTimeout(() => {
            landing.classList.add("hidden");
            gallery.classList.remove("hidden");
            document.body.style.overflow = "auto";
            siteHeader.classList.remove("hidden");
            firstImage.classList.add("hidden");
            restGallery.classList.remove("hidden");
            // Scroll to first image immediately
            firstImage.scrollIntoView({ behavior: "auto" });
            if (galleryMusic) {
                galleryMusic.currentTime = 0;
                galleryMusic.volume = 0.5;
                galleryMusic.play();
            }

            // Autoscroll through images every 4 seconds
            const allImages = Array.from(document.querySelectorAll('.image-container'));
            let currentIdx = 0;
            function autoScroll() {
                if (currentIdx < allImages.length) {
                    allImages[currentIdx].scrollIntoView({ behavior: "smooth" });
                    currentIdx++;
                    setTimeout(autoScroll, 2000);
                } else {
                    // After last image, wait 5s and show black page with message
                    setTimeout(() => {
                        const music = document.getElementById('gallery-music');
                        document.body.innerHTML = '<div style="background:black;color:white;display:flex;justify-content:center;align-items:center;height:100vh;width:100vw;font-size:2.5rem;font-family:Cinzel,sans-serif;text-align:center;"><a href="http://www.patience-is-a-virtue.org/" style="color:#fff;text-decoration:underline;" target="_blank">GTFO -</a> Next Update: TBD</div>';
                        if (music) document.body.appendChild(music);
                    }, 5000);
                }
            }
            setTimeout(autoScroll, 2000);
        }, 1000);
    });

    // Theme toggle
    themeToggle.addEventListener("click", () => {
        lightMode = !lightMode;
        document.body.classList.toggle("light", lightMode);
        themeToggle.textContent = lightMode ? "🌙" : "☀";
    });

    // Hide header on landing
    siteHeader.classList.add("hidden");
});
