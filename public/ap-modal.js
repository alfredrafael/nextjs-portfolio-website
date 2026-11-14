/* AP Modal Shortcodes: framework-independent, delegated events (works after Next.js navigation). */
(function () {
  "use strict";
  if (typeof document === "undefined" || window.__apModalInitialized) return;
  window.__apModalInitialized = true;

  var activeModal = null;
  var previousFocus = null;
  var focusableSelector =
    'a[href], area[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

  function getFocusable(modal) {
    return Array.prototype.filter.call(
      modal.querySelectorAll(focusableSelector),
      function (el) {
        return el.getClientRects().length > 0 && !el.closest("[hidden]");
      },
    );
  }

  function closeModal() {
    if (!activeModal) return;
    activeModal.hidden = true;
    document.body.classList.remove("ap-modal-is-open");
    activeModal = null;
    if (
      previousFocus &&
      previousFocus.isConnected &&
      typeof previousFocus.focus === "function"
    ) {
      previousFocus.focus();
    }
    previousFocus = null;
  }

  function openModal(id, trigger) {
    var modal = document.getElementById(id);
    if (!modal || !modal.matches("[data-ap-modal]")) return;
    if (activeModal === modal) return;
    if (activeModal) closeModal();

    // Avoid transformed or clipped ancestors in WordPress themes and Next layouts.
    if (modal.parentElement !== document.body) document.body.appendChild(modal);
    previousFocus = trigger || document.activeElement;
    activeModal = modal;
    modal.hidden = false;
    document.body.classList.add("ap-modal-is-open");
    var focusables = getFocusable(modal);
    if (focusables.length) focusables[0].focus();
    else {
      modal.setAttribute("tabindex", "-1");
      modal.focus();
    }
  }

  document.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-ap-modal-open]");
    if (trigger) {
      // Only prevent navigation when the matching modal actually exists.
      var id = trigger.getAttribute("data-ap-modal-open");
      if (id && document.getElementById(id)) {
        event.preventDefault();
        openModal(id, trigger);
      }
      return;
    }
    if (
      activeModal &&
      event.target.closest("[data-ap-modal-close]") &&
      activeModal.contains(event.target)
    ) {
      event.preventDefault();
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (!activeModal) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== "Tab") return;
    var focusables = getFocusable(activeModal);
    if (!focusables.length) {
      event.preventDefault();
      activeModal.focus();
      return;
    }
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (
      event.shiftKey &&
      (document.activeElement === first ||
        !activeModal.contains(document.activeElement))
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      (document.activeElement === last ||
        !activeModal.contains(document.activeElement))
    ) {
      event.preventDefault();
      first.focus();
    }
  });

  // Optional for external application controls: window.APModal.open('id') / .close()
  window.APModal = {
    open: function (id) {
      openModal(id, document.activeElement);
    },
    close: closeModal,
  };
})();
