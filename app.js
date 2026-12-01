(() => {
  const menuToggle = document.querySelector("#menuToggle");
  const siteNav = document.querySelector("#siteNav");
  const closeMenu = () => {
    if (!siteNav || !menuToggle) return;
    siteNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle?.addEventListener("click", () => {
    const open = siteNav?.hidden ?? true;
    if (siteNav) siteNav.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", event => {
    if (siteNav && !siteNav.hidden && !siteNav.contains(event.target) && !menuToggle?.contains(event.target)) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
  document.querySelectorAll("#siteNav a").forEach(link => link.addEventListener("click", closeMenu));

  window.lucide?.createIcons?.();


  const teamSearch = document.querySelector("#teamSearch");
  const teamCards = [...document.querySelectorAll("[data-team-member]")];
  const teamResultCount = document.querySelector("#teamResultCount");
  const teamNoResults = document.querySelector("#teamNoResults");
  teamSearch?.addEventListener("input", () => {
    const query = teamSearch.value.trim().toLocaleLowerCase();
    let visible = 0;
    teamCards.forEach(card => {
      const match = card.dataset.search.toLocaleLowerCase().includes(query);
      card.hidden = !match;
      if (match) visible += 1;
    });
    if (teamResultCount) teamResultCount.textContent = `แสดง ${visible} จาก ${teamCards.length} รายชื่อ`;
    if (teamNoResults) teamNoResults.hidden = visible !== 0;
  });

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
