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

  const homeHero = document.querySelector("#campaignHomeHero");
  const backgroundInput = document.querySelector("#heroBackgroundInput");
  const backgroundLayer = document.querySelector("#heroBackgroundLayer");
  const backgroundChoose = document.querySelector("#heroBackgroundChoose");
  const backgroundReset = document.querySelector("#heroBackgroundReset");
  const backgroundStatus = document.querySelector("#heroBackgroundStatus");
  const backgroundKey = "suravision-home-background-v1";
  const announceBackground = message => {
    if (backgroundStatus) backgroundStatus.textContent = message;
  };
  const applyBackground = (dataUrl, save = false) => {
    if (!homeHero || !backgroundLayer) return;
    backgroundLayer.style.backgroundImage = `url("${dataUrl}")`;
    homeHero.classList.add("has-user-background");
    if (backgroundReset) backgroundReset.hidden = false;
    if (save) {
      try {
        localStorage.setItem(backgroundKey, dataUrl);
      } catch {
        announceBackground("บันทึกรูปไม่สำเร็จ กรุณาเลือกรูปที่มีขนาดเล็กลง");
        return;
      }
      announceBackground("ตั้งภาพพื้นหลังไว้ในเบราว์เซอร์นี้แล้ว");
    } else {
      announceBackground("กำลังใช้ภาพพื้นหลังที่บันทึกไว้ในเบราว์เซอร์นี้");
    }
  };
  backgroundChoose?.addEventListener("click", () => backgroundInput?.click());
  backgroundReset?.addEventListener("click", () => {
    if (!homeHero || !backgroundLayer) return;
    try { localStorage.removeItem(backgroundKey); } catch {}
    backgroundLayer.style.backgroundImage = "";
    homeHero.classList.remove("has-user-background");
    backgroundReset.hidden = true;
    if (backgroundInput) backgroundInput.value = "";
    announceBackground("คืนค่าพื้นหลังเดิมแล้ว");
  });
  backgroundInput?.addEventListener("change", () => {
    const file = backgroundInput.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      announceBackground("กรุณาเลือกไฟล์รูปภาพ");
      backgroundInput.value = "";
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      announceBackground("ไฟล์ใหญ่เกินไป กรุณาเลือกรูปไม่เกิน 12 MB");
      backgroundInput.value = "";
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 1800 / image.width, 1100 / image.height);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(objectUrl);
        announceBackground("เปิดรูปนี้ไม่ได้ กรุณาลองเลือกรูปอื่น");
        return;
      }
      context.fillStyle = "#07111f";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
      URL.revokeObjectURL(objectUrl);
      applyBackground(dataUrl, true);
      backgroundInput.value = "";
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      announceBackground("เปิดรูปนี้ไม่ได้ กรุณาลองเลือกรูปอื่น");
      backgroundInput.value = "";
    };
    image.src = objectUrl;
  });
  try {
    const savedBackground = localStorage.getItem(backgroundKey);
    if (savedBackground?.startsWith("data:image/")) applyBackground(savedBackground);
  } catch {}



  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
