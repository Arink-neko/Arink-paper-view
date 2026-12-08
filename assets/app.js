(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("digest-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  function isDarkNow() {
    const attr = root.getAttribute("data-theme");
    if (attr === "dark") return true;
    if (attr === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function syncThemeBtn() {
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = isDarkNow() ? "浅色" : "暗色";
  }

  document.addEventListener("click", function (e) {
    if (e.target && e.target.id === "themeToggle") {
      const next = isDarkNow() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("digest-theme", next);
      syncThemeBtn();
    }
  });

  function copyText(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("已复制 GB/T 7714 引用");
      }).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast("已复制 GB/T 7714 引用");
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove("show"); }, 2000);
  }

  window.addEventListener("DOMContentLoaded", function () {
    syncThemeBtn();

    const dateSelect = document.getElementById("dateSelect");
    if (dateSelect) {
      dateSelect.addEventListener("change", function () {
        if (this.value) window.location.href = this.value;
      });
    }

    document.addEventListener("click", function (e) {
      const target = e.target.closest(".copy-cite-btn");
      if (target) {
        copyText(target.getAttribute("data-cite") || "");
      }
    });

    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightboxImg");
    if (lb && lbImg) {
      document.addEventListener("click", function (e) {
        if (e.target && e.target.classList.contains("zoomable-img")) {
          lbImg.src = e.target.src;
          lb.classList.add("open");
        }
      });
      lb.addEventListener("click", function () {
        lb.classList.remove("open");
      });
    }

    // 历史归档页搜索
    const searchInput = document.getElementById("archiveSearchInput");
    const resultsBox = document.getElementById("archiveSearchResults");
    const daysList = document.getElementById("archiveDaysList");
    if (searchInput && resultsBox) {
      let allItems = [];
      fetch("data/archive.json")
        .then(function (r) { return r.json(); })
        .then(function (data) { allItems = data.items || []; })
        .catch(function () {});

      let activeTier = "ALL";
      document.querySelectorAll(".filter-chip[data-tier]").forEach(function (chip) {
        chip.addEventListener("click", function () {
          document.querySelectorAll(".filter-chip[data-tier]").forEach(function (c) { c.classList.remove("active"); });
          chip.classList.add("active");
          activeTier = chip.getAttribute("data-tier") || "ALL";
          runSearch();
        });
      });

      function esc(s) {
        return (s || "").replace(/[&<>"']/g, function (m) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
        });
      }

      function renderLatin(s) {
        return esc(s).replace(/\*([A-Za-z][A-Za-z0-9.\- ]{1,60})\*/g, "<em>$1</em>");
      }

      function runSearch() {
        const q = (searchInput.value || "").trim().toLowerCase();
        if (!q && activeTier === "ALL") {
          resultsBox.style.display = "none";
          if (daysList) daysList.style.display = "";
          return;
        }
        const matched = allItems.filter(function (it) {
          if (activeTier !== "ALL" && it.tier !== activeTier) return false;
          if (!q) return true;
          const hay = (
            (it.title_zh || "") + " " + (it.title_en || "") + " " +
            (it.journal || "") + " " + (it.affiliations || "") + " " +
            (it.summary || "") + " " + (it.tags || []).join(" ")
          ).toLowerCase();
          return hay.indexOf(q) !== -1;
        });

        if (daysList) daysList.style.display = "none";
        resultsBox.style.display = "";
        if (!matched.length) {
          resultsBox.innerHTML = '<div class="empty-state">未找到匹配的历史文献</div>';
          return;
        }
        resultsBox.innerHTML = matched.slice(0, 60).map(function (it) {
          const citeBtn = it.gbt7714
            ? '<button class="btn copy-cite-btn" type="button" data-cite="' + esc(it.gbt7714) + '">引用</button>'
            : "";
          return (
            '<article class="entry">' +
              '<div class="entry-meta">' +
                '<span class="sec-tag">' + esc(it.tier) + '</span>' +
                '<span class="journal">' + esc(it.journal || "") + '</span>' +
                '<span>' + esc(it.digest_date || "") + '</span>' +
              '</div>' +
              '<div class="entry-title-zh" style="font-size:16.5px">' + renderLatin(it.title_zh || it.title_en) + '</div>' +
              '<div class="entry-title-en">' + renderLatin(it.title_en || "") + '</div>' +
              '<p class="prose" style="font-size:14.5px">' + renderLatin(it.summary || "") + '</p>' +
              '<div class="action-bar">' +
                '<a class="btn btn-read" href="' + esc(it.url || "#") + '" target="_blank" rel="noopener">阅读原文</a>' +
                citeBtn +
                '<a class="btn" href="days/' + esc(it.digest_date) + '.html">当日日报</a>' +
              '</div>' +
            '</article>'
          );
        }).join("");
      }

      searchInput.addEventListener("input", runSearch);
    }
  });
})();
