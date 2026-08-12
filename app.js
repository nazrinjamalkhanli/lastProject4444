(function () {
  "use strict";

  /* ===== STATS WIDGET ===== */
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
    refreshBtn.addEventListener('click', function (e) {
      e.preventDefault();
      refreshBtn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> updating';
      setTimeout(() => {
        updateStats();
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt" style="margin-right: 8px;"></i> refresh stats';
      }, 500);
    });
  }




  /* == NAV FILTER (NBA / WNBA / Home) ===== */
  const navLinks = document.querySelectorAll('.nav-links a');
  const blogCards = document.querySelectorAll('.blog-card');








  
 navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      const selectedFilter = this.dataset.filter;

      navLinks.forEach(function (l) {
        l.classList.remove('active');
      });
      this.classList.add('active');

      // Home-a aid əlavə bölmələr (video, populyar, skorlar və s.)
      const extraSections = document.querySelectorAll(
        '.video-section, .popular-section, .scores-section, .upcoming-section, .quote-section, .newsletter-section, .stats-widget, .featured-grid'
      );
      extraSections.forEach(function (section) {
        section.style.display = (selectedFilter === 'all') ? '' : 'none';
      });

      // "View all" linki yalnız Home-da görünsün
      const blogViewAllLink = document.getElementById('blogViewAllLink');
      if (blogViewAllLink) {
        blogViewAllLink.style.display = (selectedFilter === 'all') ? '' : 'none';
      }

      // Blog grid: Home, WNBA, NBA seçilərkən görünsün, Features/Podcast-da gizlənsin
      const showBlog = (selectedFilter === 'all' || selectedFilter === 'WNBA' || selectedFilter === 'NBA');
      const blogGrid = document.querySelector('.blog-grid');
      const blogGridTitle = document.getElementById('blogGridTitle');
      if (blogGrid) blogGrid.style.display = showBlog ? '' : 'none';
      if (blogGridTitle) blogGridTitle.style.display = showBlog ? '' : 'none';

      let visibleCount = 0;
      blogCards.forEach(function (card) {
        const leagueSpan = card.querySelector('.league');
        if (!leagueSpan) return;

        const cardLeague = leagueSpan.textContent.trim();

        if (showBlog && (selectedFilter === 'all' || cardLeague === selectedFilter)) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (showBlog) {
        showEmptyMessage(visibleCount, selectedFilter);
      } else {
        const emptyMsg = document.getElementById('emptyFilterMsg');
        if (emptyMsg) emptyMsg.style.display = 'none';
      }

      // Features və Podcast bölmələri
        const featuresSection = document.querySelector('.features-section');
        const podcastSection = document.querySelector('.podcast-section');
       if (featuresSection) featuresSection.style.display = (selectedFilter === 'Features') ? 'block' : 'none';
        if (podcastSection) podcastSection.style.display = (selectedFilter === 'Podcast') ? 'block' : 'none';
    });
  });



























  function showEmptyMessage(count, filter) {
    let emptyMsg = document.getElementById('emptyFilterMsg');

    if (count === 0) {
      if (!emptyMsg) {
        emptyMsg = document.createElement('p');
        emptyMsg.id = 'emptyFilterMsg';
        emptyMsg.style.textAlign = 'center';
        emptyMsg.style.color = '#64748b';
        emptyMsg.style.padding = '2rem 0';
        emptyMsg.style.gridColumn = '1 / -1';
        document.querySelector('.blog-grid').appendChild(emptyMsg);
      }
      emptyMsg.textContent = `Hazırda "${filter}" bölməsində məqalə yoxdur.`;
      emptyMsg.style.display = '';
    } else if (emptyMsg) {
      emptyMsg.style.display = 'none';
    }
  }













  /* ===== NEWSLETTER FORM ===== */
  const newsletterForm = document.querySelector('.newsletter-form');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault(); // səhifənin reload olmasının qarşısını alır
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const email = emailInput.value.trim();

      if (email) {
        const btn = newsletterForm.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = '✓ Subscribed!';
        btn.disabled = true;
        emailInput.value = '';

        setTimeout(() => {
          btn.textContent = originalText;
          btn.disabled = false;
        }, 2500);
      }
    });
  }

 

  console.log('🏀 HoopFeed stats active');
  console.log('🏀 Nav filter aktivdir');
})();