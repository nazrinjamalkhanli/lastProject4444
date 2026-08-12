(function () {
  "use strict";

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'), 10);
  const article = articlesData.find(function (a) { return a.id === id; });

  const container = document.getElementById('articleContent');

  if (!article) {
    container.innerHTML = '<p style="text-align:center; padding: 3rem 0;">Məqalə tapılmadı. <a href="index.html" style="color:purple;">Ana səhifəyə qayıt</a></p>';
    return;
  }

  document.title = article.title + " | HoopFeed";

  document.getElementById('articleLeague').textContent = article.league;
  document.getElementById('articleDate').textContent = article.date;
  document.getElementById('articleReadTime').textContent = article.readTime;
  document.getElementById('articleTitle').textContent = article.title;
  document.getElementById('articleHero').style.backgroundImage = "url('" + article.image + "')";

  const bodyEl = document.getElementById('articleBody');
  bodyEl.innerHTML = article.content.map(function (p) {
    return '<p>' + p + '</p>';
  }).join('');
})();
