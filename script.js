(function() {
    // Video robustness: Some browsers need a play attempt after page load.
    const videoEl = document.querySelector('.poster-video');
    if (videoEl) {
        // ensure video plays (autoplay might be blocked, but we try again)
        const playPromise = videoEl.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                // Autoplay was prevented. We can optionally add a mute hint.
                // But since it's a poster background, we can set muted again and play.
                videoEl.muted = true;
                videoEl.play().catch(e => console.log("still blocked, but poster visible"));
            });
        }
        
        // optional: subtle zoom transition on the video? we avoid to keep it clean.
    }

    // Extra: dynamically adjust overlay based on time? not needed.
    // but we can add an event listener to restart video if it ends (it loops anyway)
    
    // FOR BETTER DEMO: because Coverr links might have CORS or hotlinking limits,
    // but we use their direct files which are public. In case they fail, we provide
    // a secondary inline backup (fallback color keeps the design intact).
    // This is a promotional poster – video background is style, but not mandatory.
    // We could embed a local base64 short video, but that would be huge. 
    // For reliability, we will detect if video errors and then set a solid background gradient.
    videoEl.addEventListener('error', (e) => {
        console.warn('video source error — keeping fallback green overlay');
        videoEl.style.display = 'none'; // hide video, overlay remains greenish.
        // The overlay + poster background still look fine.
    });

    // Also we add a tiny dynamic text animation to make it feel alive
    // (just for fun, toggles a class on button hover using JS)
    const btn = document.querySelector('.btn');
    const title = document.querySelector('.main-title');
    if (btn && title) {
        btn.addEventListener('mouseenter', () => {
            title.style.transition = 'text-shadow 0.2s';
            title.style.textShadow = '0 0 30px #b5ffb5, 0 0 70px #44dd88';
        });
        btn.addEventListener('mouseleave', () => {
            title.style.textShadow = ''; // revert to animation
        });
    }

    // contact page "show more" toggle
    const showBtn = document.querySelector('.showmore-btn');
    if (showBtn) {
        showBtn.addEventListener('click', (e) => {
            const card = document.querySelector('.profile-card');
            if (!card) return;
            card.classList.toggle('expanded');
            e.target.textContent = card.classList.contains('expanded') ? 'Show less' : 'Show more';
        });
    }
})();
