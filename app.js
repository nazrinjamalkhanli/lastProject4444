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
  const blogViewAllLink = document.getElementById('blogViewAllLink');
  let blogExpanded = false;








  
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
        const isExtra = card.classList.contains('extra-item');

        if (showBlog && (selectedFilter === 'all' || cardLeague === selectedFilter) && (!isExtra || blogExpanded)) {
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



























  /* ===== BLOG "VIEW ALL" (blog-grid içindəki .extra-item kartları açır) ===== */
  if (blogViewAllLink) {
    blogViewAllLink.addEventListener('click', function (e) {
      e.preventDefault();
      blogExpanded = !blogExpanded;

      const activeLink = document.querySelector('.nav-links a.active');
      const selectedFilter = activeLink ? activeLink.dataset.filter : 'all';

      let visibleCount = 0;
      blogCards.forEach(function (card) {
        const leagueSpan = card.querySelector('.league');
        if (!leagueSpan) return;
        const cardLeague = leagueSpan.textContent.trim();
        const isExtra = card.classList.contains('extra-item');
        const matchesFilter = (selectedFilter === 'all' || cardLeague === selectedFilter);

        if (matchesFilter && (!isExtra || blogExpanded)) {
          card.style.display = '';
          visibleCount++;
        } else if (isExtra) {
          card.style.display = 'none';
        }
      });

      showEmptyMessage(visibleCount, selectedFilter);

      blogViewAllLink.innerHTML = blogExpanded
        ? 'Show less <i class="fas fa-arrow-up"></i>'
        : 'View all <i class="fas fa-arrow-right"></i>';
    });
  }

  /* ===== GENERİK "VIEW ALL" / "FULL SCHEDULE" TOGGLE (Popular, Upcoming) ===== */
  function setupExpandableSection(linkId, gridSelector, expandedText, collapsedText) {
    const link = document.getElementById(linkId);
    const grid = document.querySelector(gridSelector);
    if (!link || !grid) return;

    let expanded = false;

    link.addEventListener('click', function (e) {
      e.preventDefault();
      expanded = !expanded;

      const extras = grid.querySelectorAll('.extra-item');
      extras.forEach(function (item) {
        item.style.display = expanded ? '' : 'none';
      });

      link.innerHTML = expanded
        ? collapsedText + ' <i class="fas fa-arrow-up"></i>'
        : expandedText + ' <i class="fas fa-arrow-right"></i>';
    });
  }

  setupExpandableSection('popularViewAllLink', '.popular-grid', 'View all', 'Show less');
  setupExpandableSection('fullScheduleLink', '.upcoming-grid', 'Full Schedule', 'Show less');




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



/* ===== DARK MODE TOGGLE ===== */
  const darkModeToggle = document.getElementById('darkModeToggle');

  function applyDarkMode(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
    if (darkModeToggle) {
      darkModeToggle.innerHTML = isDark
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
    }
  }

  const savedTheme = localStorage.getItem('hoopfeed-theme');
  applyDarkMode(savedTheme === 'dark');

  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', function () {
      const isDark = !document.body.classList.contains('dark-mode');
      applyDarkMode(isDark);
      localStorage.setItem('hoopfeed-theme', isDark ? 'dark' : 'light');
    });
  }


  





  



/* ===== PODCAST AUDIO PLAYER ===== */
  const podcastAudio = document.getElementById('podcastAudioPlayer');
  const featuredCover = document.getElementById('featuredCover');
  const featuredPlayBtn = document.getElementById('featuredPlayBtn');
  const featuredTitle = document.getElementById('featuredTitle');
  const featuredMeta = document.getElementById('featuredMeta');
  const featuredDesc = document.getElementById('featuredDesc');
  const featuredTag = document.getElementById('featuredTag');

  function allPlayButtons() {
    return document.querySelectorAll('.podcast-play');
  }

  function resetAllIcons() {
    allPlayButtons().forEach(function (btn) {
      btn.classList.remove('is-playing');
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
      }
    });
  }

  function syncIcons() {
    resetAllIcons();
    if (podcastAudio.paused || !podcastAudio.src) return;
    allPlayButtons().forEach(function (btn) {
      if (btn.dataset.audio && podcastAudio.src.indexOf(btn.dataset.audio) !== -1) {
        btn.classList.add('is-playing');
        const icon = btn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-play');
          icon.classList.add('fa-pause');
        }
      }
    });
  }

  function bringToFeatured(episode, audioSrc) {
    if (!episode) return;
    const cover = episode.dataset.cover;
    const title = episode.dataset.title;
    const meta = episode.dataset.meta;

    if (featuredCover && cover) {
      featuredCover.style.backgroundImage = "url('" + cover + "')";
    }
    if (featuredTitle && title) featuredTitle.textContent = title;
    if (featuredMeta && meta) featuredMeta.textContent = meta;
    if (featuredDesc) featuredDesc.style.display = 'none';
    if (featuredTag) featuredTag.textContent = 'Now Playing';
    if (featuredPlayBtn && audioSrc) featuredPlayBtn.dataset.audio = audioSrc;
  }

  if (podcastAudio) {
    allPlayButtons().forEach(function (btn) {
      btn.addEventListener('click', function () {
        const src = btn.dataset.audio;
        if (!src) return;

        const isThisPlaying = !podcastAudio.paused && podcastAudio.src.indexOf(src) !== -1;

        if (isThisPlaying) {
          podcastAudio.pause();
          syncIcons();
          return;
        }

        const episode = btn.closest('.podcast-episode');
        if (episode) {
          bringToFeatured(episode, src);
        }

        podcastAudio.src = src;
        podcastAudio.play();
        syncIcons();
      });
    });

    podcastAudio.addEventListener('ended', function () {
      resetAllIcons();
    });
  }







