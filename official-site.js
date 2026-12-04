const track = document.querySelector("#showcaseTrack");
const cards = track ? Array.from(track.querySelectorAll(".showcase-card")) : [];
const dots = document.querySelector("#carouselDots");

if (track && dots && cards.length) {
    const dotButtons = cards.map((card, index) => {
        const button = document.createElement("button");
        button.className = "carousel-dot";
        button.type = "button";
        button.setAttribute("aria-label", `Show screenshot ${index + 1}`);
        button.setAttribute("aria-current", index === 0 ? "true" : "false");
        button.addEventListener("click", () => {
            const left = card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
            track.scrollTo({ left, behavior: "smooth" });
        });
        dots.appendChild(button);
        return button;
    });

    let updateScheduled = false;
    const updateActiveDot = () => {
        updateScheduled = false;
        const trackLeft = track.getBoundingClientRect().left;
        const closestIndex = cards.reduce((closest, card, index) => {
            const currentDistance = Math.abs(card.getBoundingClientRect().left - trackLeft);
            const closestDistance = Math.abs(cards[closest].getBoundingClientRect().left - trackLeft);
            return currentDistance < closestDistance ? index : closest;
        }, 0);

        dotButtons.forEach((button, index) => {
            button.setAttribute("aria-current", index === closestIndex ? "true" : "false");
        });
    };

    track.addEventListener("scroll", () => {
        if (!updateScheduled) {
            updateScheduled = true;
            window.requestAnimationFrame(updateActiveDot);
        }
    }, { passive: true });

    document.querySelectorAll(".carousel-button").forEach((button) => {
        button.addEventListener("click", () => {
            const direction = Number(button.dataset.direction);
            const trackLeft = track.getBoundingClientRect().left;
            const closestIndex = cards.reduce((closest, card, index) => {
                const currentDistance = Math.abs(card.getBoundingClientRect().left - trackLeft);
                const closestDistance = Math.abs(cards[closest].getBoundingClientRect().left - trackLeft);
                return currentDistance < closestDistance ? index : closest;
            }, 0);
            const nextIndex = Math.max(0, Math.min(cards.length - 1, closestIndex + direction));
            const nextLeft = cards[nextIndex].getBoundingClientRect().left - trackLeft + track.scrollLeft;
            track.scrollTo({ left: nextLeft, behavior: "smooth" });
        });
    });
}
