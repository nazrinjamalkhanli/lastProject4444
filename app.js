(function() {
  "use strict";

  const ptsEl = document.getElementById('ptsStat');
  const rebEl = document.getElementById('rebStat');
  const refreshBtn = document.getElementById('refreshStatsBtn');

  function generateRandomStats() {
    const wnbaPpg = (24 + Math.random() * 10).toFixed(1);
    const nbaRpg = (12 + Math.random() * 4).toFixed(1);
    return { ppg: wnbaPpg, rpg: nbaRpg };
  }

  function updateStats() {
    const stats = generateRandomStats();
    if (ptsEl) ptsEl.textContent = stats.ppg;
    if (rebEl) rebEl.textContent = stats.rpg;
  }

  updateStats();

  if (refreshBtn) {
    refreshBtn.addEventListener('click', function(e) {
      e.preventDefault();
      refreshBtn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> updating';
      setTimeout(() => {
        updateStats();
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt" style="margin-right: 8px;"></i> refresh stats';
      }, 500);
    });
  }

  // ===== NAV FILTER FEATURE =====
  // Məqsəd: NBA / WNBA / Home düymələrinə klikləyəndə
  // .blog-grid içindəki kartları filtərləmək

  // 1. Bütün nav linklərini seçirik (NodeList qaytarır)
  const navLinks = document.querySelectorAll('.nav-links a');

  // 2. Bütün blog kartlarını seçirik
  const blogCards = document.querySelectorAll('.blog-card');

  // 3. Hər nav linkinə klik listener qoşuruq
  navLinks.forEach(function (link) {
  link.addEventListener('click', function (e) {
    // href="#" səhifəni yuxarı atlatmasın deyə bunu dayandırırıq
    e.preventDefault();

      // hansı filter seçildi? (data-filter attribute-dan oxuyuruq)
      const selectedFilter = this.dataset.filter;

      // "Features" və "Podcast" hələ hazır deyil - keçici olaraq heç nə etmirik
      // (gələcəkdə bunlara ayrı səhifə/məzmun lazım olacaq)
      if (selectedFilter === 'Features' || selectedFilter === 'Podcast') {
        console.log(selectedFilter + ' bölməsi hələ hazır deyil');
        return; // funksiyadan çıxırıq, aşağıdakı kod işləməsin
      }

      // 4. active class-ı köçürürük: əvvəlki hamısından silinir, klik olunana əlavə olunur
      navLinks.forEach(function (l) {
        l.classList.remove('active');
      });
      this.classList.add('active');

      // 5. Hər kartı yoxla
      blogCards.forEach(function (card) {
        // kartın içindəki .league span-ının mətnini oxuyuruq
        const leagueSpan = card.querySelector('.league');
        if (!leagueSpan) return; // əgər kartda .league yoxdursa, keç

        const cardLeague = leagueSpan.textContent.trim();

        // "all" seçilibsə HAMISINI göstər
        // yoxsa yalnız uyğun league-i göstər
        if (selectedFilter === 'all' || cardLeague === selectedFilter) {
          card.style.display = ''; // default göstərilmə vəziyyətinə qaytarır
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  console.log('🏀 HoopFeed stats active');
  console.log('🏀 Nav filter aktivdir');
})();