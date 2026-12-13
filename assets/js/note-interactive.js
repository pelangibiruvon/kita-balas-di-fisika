/* ==========================================================================
   KITA BALAS DI FISIKA — Interactive Study Note Controls (Vanilla JS)
   Works directly via file:/// without a local server or bundler.
   ========================================================================== */

(function () {
  "use strict";

  var GRID_STORAGE_KEY = "kbdf-dot-grid";

  function safeReadStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_err) {
      /* Ignore storage restrictions under strict browser privacy settings */
    }
  }

  function syncToggleAllButton(toggleAllBtn, items) {
    if (!toggleAllBtn) {
      return;
    }
    if (items.length === 0) {
      toggleAllBtn.disabled = true;
      return;
    }
    var allOpen = items.every(function (el) {
      return el.classList.contains("is-open");
    });
    toggleAllBtn.setAttribute("aria-pressed", allOpen ? "true" : "false");
    toggleAllBtn.classList.toggle("is-active", allOpen);
    toggleAllBtn.textContent = allOpen
      ? "🙈 Tutup Semua Jawaban Cornell"
      : "👁️ Buka Semua Jawaban Cornell";
  }

  function setCueState(cue, open) {
    cue.classList.toggle("is-open", open);
    var trigger = cue.querySelector(".cue-trigger");
    if (trigger) {
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    }
  }

  function setCheckpointState(cp, open) {
    cp.classList.toggle("is-open", open);
    var btn = cp.querySelector(".checkpoint-toggle");
    if (btn) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open
        ? "🙈 Tutup Jawaban Checkpoint"
        : "👁️ Cek Jawaban Checkpoint";
    }
  }

  function setupCornellToggles() {
    var cues = Array.prototype.slice.call(document.querySelectorAll(".cornell-cue"));
    var checkpoints = Array.prototype.slice.call(document.querySelectorAll(".card-checkpoint"));
    var allItems = cues.concat(checkpoints);
    var toggleAllBtn = document.getElementById("btn-toggle-all-cues");

    cues.forEach(function (cue) {
      var trigger = cue.querySelector(".cue-trigger");
      if (!trigger) {
        return;
      }
      trigger.addEventListener("click", function () {
        var nextState = !cue.classList.contains("is-open");
        setCueState(cue, nextState);
        syncToggleAllButton(toggleAllBtn, allItems);
      });
    });

    checkpoints.forEach(function (cp) {
      var btn = cp.querySelector(".checkpoint-toggle");
      if (!btn) {
        return;
      }
      btn.addEventListener("click", function () {
        var nextState = !cp.classList.contains("is-open");
        setCheckpointState(cp, nextState);
        syncToggleAllButton(toggleAllBtn, allItems);
      });
    });

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", function () {
        var allOpen = allItems.every(function (el) {
          return el.classList.contains("is-open");
        });
        var nextState = !allOpen;
        cues.forEach(function (cue) {
          setCueState(cue, nextState);
        });
        checkpoints.forEach(function (cp) {
          setCheckpointState(cp, nextState);
        });
        syncToggleAllButton(toggleAllBtn, allItems);
      });
    }

    syncToggleAllButton(toggleAllBtn, allItems);
  }

  function setupDotGridToggle() {
    var sheet = document.querySelector(".note-sheet");
    var gridBtn = document.getElementById("btn-toggle-grid");
    if (!sheet || !gridBtn) {
      return;
    }

    function applyGridState(enabled) {
      sheet.classList.toggle("has-dot-grid", enabled);
      gridBtn.setAttribute("aria-pressed", enabled ? "true" : "false");
      gridBtn.textContent = enabled ? "⠿ Kertas: Dot-Grid" : "⬜ Kertas: Polos";
    }

    var saved = safeReadStorage(GRID_STORAGE_KEY);
    if (saved === "off") {
      applyGridState(false);
    } else if (saved === "on") {
      applyGridState(true);
    } else {
      applyGridState(sheet.classList.contains("has-dot-grid"));
    }

    gridBtn.addEventListener("click", function () {
      var next = !sheet.classList.contains("has-dot-grid");
      applyGridState(next);
      safeWriteStorage(GRID_STORAGE_KEY, next ? "on" : "off");
    });
  }

  function setupPrintButton() {
    var printBtn = document.getElementById("btn-print-pdf");
    if (!printBtn) {
      return;
    }
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  function setupTocJump() {
    var select = document.getElementById("toc-jump");
    if (!select) {
      return;
    }

    var sections = Array.prototype.slice.call(
      document.querySelectorAll("section.subbab-row[data-subbab]")
    );

    if (sections.length === 0) {
      select.style.display = "none";
      return;
    }

    sections.forEach(function (section, index) {
      if (!section.id) {
        section.id = "subbab-" + (index + 1);
      }
      var opt = document.createElement("option");
      opt.value = section.id;
      opt.textContent = section.getAttribute("data-subbab") || "Subbab " + (index + 1);
      select.appendChild(opt);
    });

    select.addEventListener("change", function () {
      var targetId = select.value;
      if (!targetId) {
        return;
      }
      var target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      select.selectedIndex = 0;
    });
  }

  function initKatex() {
    var banner = document.getElementById("offline-math-banner");
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
      if (banner) {
        banner.classList.remove("is-visible");
      }
    } else if (banner) {
      banner.classList.add("is-visible");
    }
  }

  function initNote() {
    setupCornellToggles();
    setupDotGridToggle();
    setupPrintButton();
    setupTocJump();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNote);
  } else {
    initNote();
  }

  if (document.readyState === "complete") {
    initKatex();
  } else {
    window.addEventListener("load", initKatex);
  }
})();
