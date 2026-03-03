import { renderCountdown } from "../utils/countdown.js";
import { upcomingTournaments } from "../data/tournaments.js";

export function renderTournaments() {
    const featuredContainer = document.getElementById("featuredTournament");
    const gridContainer = document.getElementById("tournamentsGrid");

    const featured = upcomingTournaments.find((t) => t.featured);
    if (featured && featuredContainer) {
        const countdownId = `countdown-${featured.id}`;
        featuredContainer.innerHTML = `
      <div class="featured-tournament-card">
        <div class="featured-tournament-content">
          <div class="featured-tournament-image">
            <img src="${featured.thumbnail}" alt="${featured.name}">
            <div style="position: absolute; top: 1rem; left: 1rem;">
              <span class="badge" style="background: hsl(var(--accent));">Featured</span>
            </div>
            <div style="position: absolute; bottom: 1rem; left: 1rem; right: 1rem;">
              <h3 style="font-family: 'Orbitron', monospace; font-size: 1.5rem; font-weight: 700; color: white; margin-bottom: 0.5rem;">${featured.name}</h3>
              <span class="badge game-badge" style="color: white; border-color: rgba(255,255,255,0.5);">${featured.game}</span>
            </div>
          </div>
          <div class="featured-tournament-info">
            <div>
              <div class="tournament-details">
                <h4 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1rem;">Tournament Details</h4>
                <div class="tournament-detail">📍 ${featured.location}</div>
                <div class="tournament-detail">💰 Prize Pool: ${featured.prizePool}</div>
                <div class="tournament-detail">👥 ${featured.teams} Teams</div>
                <div class="tournament-detail">🏆 ${featured.format}</div>
              </div>
              <div>
                <h4 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1rem;">Starts In</h4>
                <div class="countdown" id="${countdownId}"></div>
              </div>
            </div>
            <div style="display: flex; gap: 0.75rem;">
              <button class="btn btn-primary" style="flex: 1;">🔔 Set Reminder</button>
              <button class="btn btn-outline" style="flex: 1;">📅 View Schedule</button>
            </div>
          </div>
        </div>
      </div>
    `;
        setTimeout(() => {
            const countdownEl = document.getElementById(countdownId);
            if (countdownEl) {
                renderCountdown(countdownEl, featured.startDate);
            }
        }, 100);
    }

    const others = upcomingTournaments.filter(
        (t) => !t.featured || t.id !== featured.id
    );
    if (gridContainer) {
        gridContainer.innerHTML = others
            .map((tournament) => {
                const daysLeft = Math.floor(
                    (tournament.startDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
                );
                return `
        <div class="tournament-card">
          <div class="tournament-thumb">
            <img src="${tournament.thumbnail}" alt="${tournament.name}">
            <div style="position: absolute; top: 0.75rem; left: 0.75rem;">
              <span class="badge" style="background: rgba(0,0,0,0.7); color: white;">${tournament.status}</span>
            </div>
            <div style="position: absolute; bottom: 0.75rem; left: 0.75rem; right: 0.75rem;">
              <h3 style="font-weight: 700; color: white; margin-bottom: 0.25rem; line-clamp: 2; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${tournament.name}</h3>
              <span class="badge game-badge" style="color: white; border-color: rgba(255,255,255,0.5); font-size: 0.75rem;">${tournament.game}</span>
            </div>
          </div>
          <div class="tournament-card-content">
            <div class="tournament-card-meta">
              <div class="tournament-card-meta-item">📍 ${tournament.location}</div>
              <div class="tournament-card-meta-item">💰 ${tournament.prizePool}</div>
              <div class="tournament-card-meta-item">👥 ${tournament.teams} Teams</div>
            </div>
            <div style="margin-bottom: 1rem;">
              <div style="font-size: 0.75rem; color: hsl(var(--muted-foreground)); margin-bottom: 0.5rem;">Starts in:</div>
              <div style="display: inline-block; background: hsl(var(--primary) / 0.1); border-radius: var(--radius); padding: 0.25rem 0.5rem; font-size: 0.75rem;">
                <span style="font-weight: 700; color: hsl(var(--primary));">${daysLeft}</span>
                <span style="color: hsl(var(--muted-foreground)); margin-left: 0.25rem;">days</span>
              </div>
            </div>
            <div class="tournament-actions">
              <button class="btn btn-outline btn-sm" style="flex: 1; font-size: 0.75rem;">🔔 Remind</button>
              <button class="btn btn-outline btn-sm" style="flex: 1; font-size: 0.75rem;">Details</button>
            </div>
          </div>
        </div>
      `;
            })
            .join("");
    }
}