/* ==========================================================================
   KITA BALAS DI FISIKA — Bookshelf Dashboard Logic (Vanilla JS)
   Reads window.STUDY_CATALOG and window.STUDY_REFERENCES from data/catalog.js
   ========================================================================== */

(function () {
  "use strict";

  var currentFilter = "all";
  var searchQuery = "";

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderStats(catalog, references) {
    var notesOnly = catalog.filter(function (item) {
      return !item.isTemplate;
    });
    var totalQa = catalog.reduce(function (sum, item) {
      return sum + (Number(item.qaCount) || 0);
    }, 0);

    var elNotes = document.getElementById("stat-notes");
    var elQa = document.getElementById("stat-qa");
    var elRefs = document.getElementById("stat-refs");

    if (elNotes) {
      elNotes.textContent = String(notesOnly.length);
    }
    if (elQa) {
      elQa.textContent = String(totalQa);
    }
    if (elRefs) {
      elRefs.textContent = String(references.length);
    }
  }

  function getBadgeClass(subject) {
    if (subject === "fisika") return "is-fisika";
    if (subject === "matematika") return "is-matematika";
    if (subject === "lainnya") return "is-lainnya";
    return "is-template";
  }

  function matchesFilters(item) {
    if (currentFilter !== "all" && item.subject !== currentFilter) {
      return false;
    }
    if (!searchQuery) {
      return true;
    }
    var haystack = [
      item.subjectLabel,
      item.chapter,
      item.title,
      item.subtitle,
      (item.tags || []).join(" "),
      (item.references || []).join(" ")
    ]
      .join(" ")
      .toLowerCase();
    return haystack.indexOf(searchQuery) !== -1;
  }

  function renderCatalog(catalog) {
    var grid = document.getElementById("catalog-grid");
    if (!grid) {
      return;
    }

    var filtered = catalog.filter(matchesFilters);

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="empty-state">' +
        "<strong>Belum ada rangkuman yang cocok dengan filter ini.</strong><br />" +
        'Sebutkan saja topik yang ingin kamu pelajari di chat (misal: <em>"Buatin rangkuman Dinamika Hukum Newton"</em>) nanti otomatis muncul di rak buku ini.' +
        "</div>";
      return;
    }

    grid.innerHTML = filtered
      .map(function (item) {
        var tagsHtml = (item.tags || [])
          .map(function (tag) {
            return '<span class="tag-chip">' + escapeHtml(tag) + "</span>";
          })
          .join("");

        var qaCount = Number(item.qaCount) || 0;
        var cardClass = item.isTemplate ? "note-card is-template" : "note-card";

        return (
          '<a class="' +
          cardClass +
          '" href="' +
          escapeHtml(item.path) +
          '">' +
          "<div>" +
          '<div class="card-top">' +
          '<span class="badge-subject ' +
          getBadgeClass(item.subject) +
          '">' +
          escapeHtml(item.subjectLabel) +
          "</span>" +
          '<span class="badge-qa">💬 ' +
          qaCount +
          " Q&amp;A</span>" +
          "</div>" +
          '<p class="card-chapter">' +
          escapeHtml(item.chapter) +
          "</p>" +
          '<h3 class="card-title">' +
          escapeHtml(item.title) +
          "</h3>" +
          '<p class="card-subtitle">' +
          escapeHtml(item.subtitle) +
          "</p>" +
          "</div>" +
          "<div>" +
          '<div class="card-tags">' +
          tagsHtml +
          "</div>" +
          '<div class="card-footer">' +
          "<span>Update: " +
          escapeHtml(item.updatedAt || "-") +
          "</span>" +
          '<span class="card-open">Buka Catatan →</span>' +
          "</div>" +
          "</div>" +
          "</a>"
        );
      })
      .join("");
  }

  function renderReferences(references) {
    var listEl = document.getElementById("reference-list");
    if (!listEl) {
      return;
    }

    listEl.innerHTML = references
      .map(function (ref, index) {
        return (
          '<li class="ref-item">' +
          "<strong>" +
          (index + 1) +
          ". " +
          escapeHtml(ref.citation) +
          "</strong>" +
          '<span class="ref-role">' +
          escapeHtml(ref.role) +
          "</span>" +
          "</li>"
        );
      })
      .join("");
  }

  function initDashboard() {
    var catalog = Array.isArray(window.STUDY_CATALOG) ? window.STUDY_CATALOG : [];
    var references = Array.isArray(window.STUDY_REFERENCES)
      ? window.STUDY_REFERENCES
      : [];

    renderStats(catalog, references);
    renderCatalog(catalog);
    renderReferences(references);

    var pills = Array.prototype.slice.call(document.querySelectorAll(".filter-pill"));
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        currentFilter = pill.getAttribute("data-filter") || "all";
        pills.forEach(function (p) {
          p.classList.toggle("is-active", p === pill);
        });
        renderCatalog(catalog);
      });
    });

    var searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        searchQuery = searchInput.value.trim().toLowerCase();
        renderCatalog(catalog);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDashboard);
  } else {
    initDashboard();
  }
})();
