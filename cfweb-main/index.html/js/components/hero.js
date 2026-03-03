import { featuredStreams } from "../data/streams.js";

export function initHeroCarousel(streams = featuredStreams) {
    let currentStreamIndex = 0;

    const heroBackground = document.getElementById("heroBackground");
    const heroStatus = document.getElementById("heroStatus");
    const heroGame = document.getElementById("heroGame");
    const heroTitle = document.getElementById("heroTitle");
    const team1 = document.getElementById("team1");
    const team2 = document.getElementById("team2");
    const heroViewers = document.getElementById("heroViewers");
    const heroTime = document.getElementById("heroTime");
    const featuredStreamsContainer = document.getElementById("featuredStreams");
    const heroIndicators = document.getElementById("heroIndicators");

    function updateHero(index) {
        const stream = streams[index];
        if (!stream) return;

        if (heroBackground) heroBackground.style.backgroundImage = `url(${stream.thumbnail})`;
        if (heroStatus) {
            heroStatus.textContent = stream.status;
            heroStatus.className = stream.status === "LIVE" ? "badge live-badge" : "badge";
        }
        if (heroGame) heroGame.textContent = stream.game;
        if (heroTitle) heroTitle.textContent = stream.title;
        if (team1) team1.textContent = stream.team1.name;
        if (team2) team2.textContent = stream.team2.name;
        if (heroViewers) heroViewers.textContent = stream.viewers;
        if (heroTime) heroTime.textContent = stream.timeLeft;

        if (heroIndicators) {
            const indicators = heroIndicators.querySelectorAll(".hero-indicator");
            indicators.forEach((indicator, i) => indicator.classList.toggle("active", i === index));
        }
    }

    function renderFeaturedStreams() {
        if (!featuredStreamsContainer) return;

        featuredStreamsContainer.innerHTML = streams.map((stream, index) => `
        <div class="featured-stream-card ${index === currentStreamIndex ? "active" : ""}" data-index="${index}">
            <div class="featured-stream-thumb">
                <img src="${stream.thumbnail}" alt="${stream.title}">
                ${stream.status === "LIVE" ? '<span class="badge live-badge" style="position: absolute; top: 0.25rem; left: 0.25rem; font-size: 0.625rem;">LIVE</span>' : ""}
            </div>
            <div class="featured-stream-info">
                <div class="featured-stream-title">${stream.title}</div>
                <div class="featured-stream-meta">${stream.team1.name} vs ${stream.team2.name}</div>
                <div class="featured-stream-meta">👁️ ${stream.viewers} • ${stream.timeLeft}</div>
            </div>
        </div>
        `).join("");

        // Click handlers
        const cards = featuredStreamsContainer.querySelectorAll(".featured-stream-card");
        cards.forEach((card, index) => {
            card.addEventListener("click", () => {
                currentStreamIndex = index;
                updateHero(index);
                renderFeaturedStreams();
            });
        });
    }

    function renderHeroIndicators() {
        if (!heroIndicators) return;

        heroIndicators.innerHTML = streams.map((_, index) => `
        <button class="hero-indicator ${index === currentStreamIndex ? "active" : ""}" data-index="${index}"></button>
        `).join("");

        const indicators = heroIndicators.querySelectorAll(".hero-indicator");
        indicators.forEach((indicator, index) => {
            indicator.addEventListener("click", () => {
                currentStreamIndex = index;
                updateHero(index);
                renderFeaturedStreams();
                renderHeroIndicators();
            });
        });
    }

    // Auto-rotate hero
    setInterval(() => {
        currentStreamIndex = (currentStreamIndex + 1) % streams.length;
        updateHero(currentStreamIndex);
        renderFeaturedStreams();
        renderHeroIndicators();
    }, 5000);

    // Initialize hero
    updateHero(0);
    renderFeaturedStreams();
    renderHeroIndicators();
}