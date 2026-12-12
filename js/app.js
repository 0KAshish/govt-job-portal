/* ==========================================================================
   SarkariUpdate — Vanilla JavaScript SPA Engine (Heavily Commented)
   --------------------------------------------------------------------------
   Responsibilities:
   1. Intercept clicks on the Sticky Horizontal Navbar (Jobs, Results,
      Admit Card, Answer Key, Syllabus) without reloading the page.
   2. Populate the Fixed Left Sidebar dynamically with post titles matching
      the active category, and support live filtering inside the sidebar.
   3. Clear the Main Content area when switching categories and dynamically
      render full post details when a user clicks a title in the sidebar.
   4. Render the Homepage "Sarkari" 2-column grid (exactly 2 most recent
      Jobs on the left, 2 most recent Results on the right, plus dense
      Admit Cards, Answer Keys, and Syllabus links below).
   5. Handle mobile hamburger drawer open/close and browser Back/Forward.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */

  /**
   * Escapes special HTML characters to prevent XSS when building innerHTML.
   */
  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Formats an ISO date string (YYYY-MM-DD) into a readable label (DD MMM YYYY).
   */
  function formatDate(isoDate) {
    if (!isoDate) return "—";
    var parts = String(isoDate).split("-");
    if (parts.length !== 3) return isoDate;
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var monthIndex = parseInt(parts[1], 10) - 1;
    if (monthIndex < 0 || monthIndex > 11) return isoDate;
    return parts[2] + " " + months[monthIndex] + " " + parts[0];
  }

  /**
   * Reads posts from window.POSTS_DATA (defined in js/data.js) sorted newest-first.
   */
  function getAllPosts() {
    var raw = Array.isArray(window.POSTS_DATA) ? window.POSTS_DATA.slice() : [];
    raw.sort(function (a, b) {
      if (a.publishedDate === b.publishedDate) return 0;
      return a.publishedDate < b.publishedDate ? 1 : -1;
    });
    return raw;
  }

  /**
   * Reads navbar categories from window.CATEGORIES (defined in js/data.js).
   */
  function getCategories() {
    if (Array.isArray(window.CATEGORIES) && window.CATEGORIES.length > 0) {
      return window.CATEGORIES;
    }
    return [
      { id: "Jobs", label: "Jobs", type: "Job" },
      { id: "Results", label: "Results", type: "Result" },
      { id: "Admit Card", label: "Admit Card", type: "Admit Card" },
      { id: "Answer Key", label: "Answer Key", type: "Answer Key" },
      { id: "Syllabus", label: "Syllabus", type: "Syllabus" }
    ];
  }

  /* ------------------------------------------------------------------------
     Mobile Hamburger Drawer Controls
     ------------------------------------------------------------------------ */
  function setMobileSidebarOpen(isOpen) {
    var menuToggle = document.getElementById("menu-toggle");
    document.body.classList.toggle("sidebar-open", isOpen);
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }
  }

  function initMobileDrawer() {
    var menuToggle = document.getElementById("menu-toggle");
    var backdrop = document.getElementById("sidebar-backdrop");

    if (menuToggle) {
      menuToggle.addEventListener("click", function () {
        var currentlyOpen = document.body.classList.contains("sidebar-open");
        setMobileSidebarOpen(!currentlyOpen);
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", function () {
        setMobileSidebarOpen(false);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && document.body.classList.contains("sidebar-open")) {
        setMobileSidebarOpen(false);
        if (menuToggle) menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     JSON-LD Structured Data (SEO)
     ------------------------------------------------------------------------ */
  function updateJsonLd(post) {
    var existing = document.getElementById("post-jsonld");
    if (existing) existing.remove();
    if (!post) return;

    var schema = post.type === "Job"
      ? {
          "@context": "https://schema.org",
          "@type": "JobPosting",
          "title": post.title,
          "description": post.summary,
          "datePosted": post.publishedDate,
          "validThrough": (post.importantDates && post.importantDates.lastDate) || undefined,
          "hiringOrganization": { "@type": "Organization", "name": post.organization },
          "jobLocation": {
            "@type": "Place",
            "address": { "@type": "PostalAddress", "addressRegion": post.state || "All India", "addressCountry": "IN" }
          }
        }
      : {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": post.title,
          "description": post.summary,
          "datePublished": post.publishedDate,
          "author": { "@type": "Organization", "name": "SarkariUpdate" }
        };

    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "post-jsonld";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  /* ------------------------------------------------------------------------
     Core SPA Controller (Homepage Grid <-> Category Sidebar <-> Post Details)
     ------------------------------------------------------------------------ */
  function initPortalSPA() {
    var navbarEl = document.getElementById("category-navbar");
    var sidebarEl = document.getElementById("sidebar");
    var mainBodyEl = document.getElementById("main-content-body");
    var brandHomeBtn = document.getElementById("brand-home-btn");

    // Only run SPA controller on pages containing the SPA containers
    if (!navbarEl || !sidebarEl || !mainBodyEl) return;

    var posts = getAllPosts();
    var categories = getCategories();

    /**
     * Central UI state:
     * - activeCategoryId: null on Homepage, or "Jobs" / "Results" / etc.
     * - activeSlug: null when cleared/homepage, or a post slug string when viewing details.
     * - sidebarFilter: quick text filter inside the left sidebar.
     */
    var state = {
      activeCategoryId: null,
      activeSlug: null,
      sidebarFilter: ""
    };

    function findCategoryByIdOrType(value) {
      if (!value) return null;
      return categories.find(function (c) {
        return c.id.toLowerCase() === value.toLowerCase() || c.type.toLowerCase() === value.toLowerCase();
      }) || null;
    }

    /**
     * Synchronizes URL search params without reloading the browser page.
     */
    function syncUrl(replace) {
      var url = new URL(window.location.href);
      if (state.activeCategoryId) {
        url.searchParams.set("category", state.activeCategoryId);
      } else {
        url.searchParams.delete("category");
      }

      if (state.activeSlug) {
        url.searchParams.set("slug", state.activeSlug);
      } else {
        url.searchParams.delete("slug");
      }

      var snapshot = {
        activeCategoryId: state.activeCategoryId,
        activeSlug: state.activeSlug
      };

      if (replace) {
        window.history.replaceState(snapshot, "", url.toString());
      } else {
        window.history.pushState(snapshot, "", url.toString());
      }
    }

    /**
     * Reads ?category=...&slug=... on initial load or Back/Forward navigation.
     */
    function loadStateFromUrl() {
      var params = new URLSearchParams(window.location.search);
      var rawCat = params.get("category") || mainBodyEl.getAttribute("data-default-category");
      var cat = findCategoryByIdOrType(rawCat);
      var slug = params.get("slug");

      state.activeCategoryId = cat ? cat.id : null;
      state.activeSlug = slug || null;

      // If a slug is present without a category, infer its category from the post type
      if (state.activeSlug && !state.activeCategoryId) {
        var matched = posts.find(function (p) { return p.slug === state.activeSlug; });
        if (matched) {
          var inferred = findCategoryByIdOrType(matched.type);
          if (inferred) state.activeCategoryId = inferred.id;
        }
      }
    }

    /* ======================================================================
       STEP A: Render Sticky Horizontal Category Navbar
       Clicking a link intercepts navigation (preventDefault), updates the
       left Sidebar with that category's titles, and clears the Main Content.
       ====================================================================== */
    function renderNavbar() {
      navbarEl.innerHTML = categories.map(function (cat) {
        var count = posts.filter(function (p) { return p.type === cat.type; }).length;
        var isActive = cat.id === state.activeCategoryId;
        return (
          '<a href="?category=' + encodeURIComponent(cat.id) + '" ' +
          'class="nav-cat-link' + (isActive ? " is-active" : "") + '" ' +
          'data-category-id="' + escapeHtml(cat.id) + '" ' +
          'aria-current="' + (isActive ? "page" : "false") + '">' +
          escapeHtml(cat.label) +
          ' <span class="nav-cat-count">(' + count + ")</span>" +
          "</a>"
        );
      }).join("");

      // Attach click interceptor to every navbar category link
      navbarEl.querySelectorAll(".nav-cat-link[data-category-id]").forEach(function (link) {
        link.addEventListener("click", function (event) {
          event.preventDefault();
          var catId = link.getAttribute("data-category-id");
          switchCategory(catId);
        });
      });
    }

    /**
     * Switches active category:
     * 1. Updates left sidebar with all post titles in this category.
     * 2. Clears main content area (shows empty-selection prompt).
     */
    function switchCategory(catId) {
      state.activeCategoryId = catId;
      state.activeSlug = null;
      state.sidebarFilter = "";
      syncUrl(false);
      renderNavbar();
      renderSidebar();
      renderClearedCategoryPrompt();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    /* ======================================================================
       STEP B: Render Fixed Left Sidebar (Dynamic Post Titles)
       Lists either the active category's posts (when a navbar tab is active)
       or the latest cross-category updates (when on the Homepage).
       ====================================================================== */
    function renderSidebar() {
      var activeCat = findCategoryByIdOrType(state.activeCategoryId);
      var listPosts = activeCat
        ? posts.filter(function (p) { return p.type === activeCat.type; })
        : posts.slice(0, 15);

      var filterText = state.sidebarFilter.trim().toLowerCase();
      var visiblePosts = listPosts.filter(function (p) {
        if (!filterText) return true;
        return (
          p.title.toLowerCase().indexOf(filterText) !== -1 ||
          p.organization.toLowerCase().indexOf(filterText) !== -1
        );
      });

      var headingText = activeCat ? activeCat.label : "Recent Updates";

      var itemsHtml = visiblePosts.map(function (post) {
        var isActive = post.slug === state.activeSlug;
        return (
          "<li>" +
          '<button type="button" class="sidebar-item-btn' + (isActive ? " is-active" : "") + '" ' +
          'data-post-slug="' + escapeHtml(post.slug) + '">' +
          escapeHtml(post.title) +
          '<span class="sidebar-item-meta">' +
          escapeHtml(post.organization) + " &middot; " + escapeHtml(formatDate(post.publishedDate)) +
          "</span>" +
          "</button>" +
          "</li>"
        );
      }).join("");

      if (!itemsHtml) {
        itemsHtml = '<li style="padding: 14px 16px; color: var(--text-subtle); font-size: 0.85rem;">No matching titles found.</li>';
      }

      sidebarEl.innerHTML =
        '<div class="sidebar-mobile-top">' +
        '<span class="brand-wordmark">Sarkari<span>Update</span></span>' +
        '<button type="button" id="sidebar-close-btn" class="btn btn-secondary btn-sm">Close</button>' +
        "</div>" +
        '<div class="sidebar-header">' +
        '<h2 class="sidebar-title">' + escapeHtml(headingText) + "</h2>" +
        '<span class="sidebar-badge">' + visiblePosts.length + " posts</span>" +
        "</div>" +
        '<div class="sidebar-search-box">' +
        '<label class="skip-link" for="sidebar-filter-input">Filter sidebar titles</label>' +
        '<input id="sidebar-filter-input" class="input input-sm" type="search" placeholder="Filter ' + escapeHtml(headingText) + '..." value="' + escapeHtml(state.sidebarFilter) + '" autocomplete="off" />' +
        "</div>" +
        '<ul class="sidebar-list" aria-label="' + escapeHtml(headingText) + ' titles">' +
        itemsHtml +
        "</ul>" +
        '<div class="sidebar-divider-label">Tools &amp; Info</div>' +
        '<ul class="sidebar-list">' +
        '<li><a class="sidebar-nav-link" href="admin.html">Admin Post Generator</a></li>' +
        '<li><a class="sidebar-nav-link" href="about.html">About Us</a></li>' +
        '<li><a class="sidebar-nav-link" href="contact.html">Contact Desk</a></li>' +
        "</ul>";

      // Mobile close button handler
      var closeBtn = document.getElementById("sidebar-close-btn");
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          setMobileSidebarOpen(false);
        });
      }

      // Sidebar live search filter handler
      var filterInput = document.getElementById("sidebar-filter-input");
      if (filterInput) {
        filterInput.addEventListener("input", function () {
          var cursorPos = filterInput.selectionStart;
          state.sidebarFilter = filterInput.value;
          renderSidebar();
          var refreshed = document.getElementById("sidebar-filter-input");
          if (refreshed) {
            refreshed.focus();
            if (typeof cursorPos === "number") {
              refreshed.setSelectionRange(cursorPos, cursorPos);
            }
          }
        });
      }

      // Clicking any post title in the sidebar loads its details into Main Content
      sidebarEl.querySelectorAll(".sidebar-item-btn[data-post-slug]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          openPostDetails(btn.getAttribute("data-post-slug"));
        });
      });
    }

    /* ======================================================================
       STEP C: Clear Main Content Area when Category Tab is Clicked
       ====================================================================== */
    function renderClearedCategoryPrompt() {
      var activeCat = findCategoryByIdOrType(state.activeCategoryId);
      var label = activeCat ? activeCat.label : "Updates";
      var catCount = activeCat ? posts.filter(function (p) { return p.type === activeCat.type; }).length : posts.length;

      document.title = label + " — SarkariUpdate";
      updateJsonLd(null);

      // Clear previous homepage/detail content and display a clean selection prompt
      mainBodyEl.innerHTML =
        '<div class="detail-topbar">' +
        '<nav class="breadcrumb" aria-label="Breadcrumb">' +
        '<button type="button" id="prompt-home-btn">Home</button>' +
        '<span aria-hidden="true">/</span>' +
        "<span>" + escapeHtml(label) + "</span>" +
        "</nav>" +
        '<button type="button" id="prompt-back-home" class="btn btn-secondary btn-sm">&larr; Back to Homepage Grid</button>' +
        "</div>" +
        '<section class="empty-selection-card">' +
        '<p class="hero-kicker">' + escapeHtml(label) + " Directory</p>" +
        "<h1>Select a " + escapeHtml(label) + " post from the left sidebar</h1>" +
        "<p>" +
        "The left sidebar has been updated with all <strong>" + catCount + " " + escapeHtml(label) + "</strong> notifications. " +
        "Click any title in the sidebar to load its important dates, fees, eligibility, and official links right here." +
        "</p>" +
        '<div class="empty-selection-actions">' +
        '<button type="button" id="mobile-open-sidebar-btn" class="btn btn-primary mobile-only-btn">Browse ' + escapeHtml(label) + " List</button>" +
        '<button type="button" id="clear-to-home-btn" class="btn btn-outline">Return to Homepage</button>' +
        "</div>" +
        "</section>";

      var homeBtns = [
        document.getElementById("prompt-home-btn"),
        document.getElementById("prompt-back-home"),
        document.getElementById("clear-to-home-btn")
      ];
      homeBtns.forEach(function (btn) {
        if (btn) {
          btn.addEventListener("click", goToHomepage);
        }
      });

      var mobileOpenBtn = document.getElementById("mobile-open-sidebar-btn");
      if (mobileOpenBtn) {
        mobileOpenBtn.addEventListener("click", function () {
          setMobileSidebarOpen(true);
        });
      }
    }

    /* ======================================================================
       STEP D: Populate Main Content Area with Post Details on Sidebar Click
       ====================================================================== */
    function openPostDetails(slug) {
      var post = posts.find(function (p) { return p.slug === slug; });
      if (!post) return;

      var matchedCat = findCategoryByIdOrType(post.type);
      if (matchedCat && state.activeCategoryId !== matchedCat.id) {
        state.activeCategoryId = matchedCat.id;
      }
      state.activeSlug = post.slug;

      syncUrl(false);
      renderNavbar();
      renderSidebar();
      renderPostDetails(post);
      setMobileSidebarOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function renderPostDetails(post) {
      var cat = findCategoryByIdOrType(post.type) || { id: "Jobs", label: post.type };
      var stateText = post.state ? post.state : "Central Government";

      document.title = post.title + " — SarkariUpdate";
      updateJsonLd(post);

      // Build category-specific detail sections
      var categorySpecificHtml = "";

      if (post.type === "Job") {
        var dates = post.importantDates || {};
        var fee = post.applicationFee || {};
        var age = post.ageLimit || {};
        var vacancies = Array.isArray(post.vacancies) ? post.vacancies : [];

        var vacancyRows = vacancies.map(function (v) {
          return (
            "<tr>" +
            "<td><strong>" + escapeHtml(v.postName) + "</strong></td>" +
            '<td class="tabular-nums">' + escapeHtml(v.totalPosts) + "</td>" +
            "<td>" + escapeHtml(v.eligibility) + "</td>" +
            "</tr>"
          );
        }).join("");

        categorySpecificHtml =
          '<div class="sarkari-grid-2">' +
          '<section class="card" style="margin-bottom:0;" aria-labelledby="job-dates-h">' +
          '<h2 id="job-dates-h">Important Dates</h2>' +
          '<table class="info-table"><tbody>' +
          '<tr><th scope="row">Application Begin</th><td>' + escapeHtml(formatDate(dates.applicationBegin)) + "</td></tr>" +
          '<tr><th scope="row">Last Date to Apply</th><td>' + escapeHtml(formatDate(dates.lastDate)) + "</td></tr>" +
          '<tr><th scope="row">Fee Payment Last Date</th><td>' + escapeHtml(formatDate(dates.feePaymentLastDate)) + "</td></tr>" +
          '<tr><th scope="row">Exam Date</th><td>' + escapeHtml(dates.examDate ? formatDate(dates.examDate) : "To Be Announced") + "</td></tr>" +
          "</tbody></table>" +
          "</section>" +
          '<section class="card" style="margin-bottom:0;" aria-labelledby="job-fee-h">' +
          '<h2 id="job-fee-h">Application Fee &amp; Age Limit</h2>' +
          '<table class="info-table"><tbody>' +
          '<tr><th scope="row">General / OBC Fee</th><td>' + escapeHtml(fee.genObc || "—") + "</td></tr>" +
          '<tr><th scope="row">SC / ST Fee</th><td>' + escapeHtml(fee.scSt || "—") + "</td></tr>" +
          '<tr><th scope="row">Age Calculated As On</th><td>' + escapeHtml(formatDate(age.asOn)) + "</td></tr>" +
          '<tr><th scope="row">Age Limit (Min / Max)</th><td>' + escapeHtml((age.minAge || "—") + " / " + (age.maxAge || "—")) + "</td></tr>" +
          "</tbody></table>" +
          "</section>" +
          "</div>" +
          '<section class="table-card" aria-labelledby="job-vac-h">' +
          '<div class="table-wrap"><table class="updates-table">' +
          '<caption id="job-vac-h">Vacancy Details &amp; Eligibility</caption>' +
          "<thead><tr><th scope=\"col\">Post Name</th><th scope=\"col\">Total Posts</th><th scope=\"col\">Eligibility</th></tr></thead>" +
          "<tbody>" + (vacancyRows || '<tr><td colspan="3">Refer to the official notification PDF.</td></tr>') + "</tbody>" +
          "</table></div>" +
          "</section>" +
          '<section class="card" aria-labelledby="job-links-h">' +
          '<h2 id="job-links-h">Important Links</h2>' +
          '<div class="important-links-row">' +
          (post.applyOnlineURL
            ? '<a class="btn btn-primary" href="' + escapeHtml(post.applyOnlineURL) + '" target="_blank" rel="noopener noreferrer">Apply Online &nearr;</a>'
            : "") +
          (post.officialNotificationURL
            ? '<a class="btn btn-outline" href="' + escapeHtml(post.officialNotificationURL) + '" target="_blank" rel="noopener noreferrer">Download Notification PDF &nearr;</a>'
            : "") +
          "</div>" +
          '<p class="demo-note"><strong>Demo Link Notice:</strong> External links point to <code>example.gov.in</code> demonstration placeholders.</p>' +
          "</section>";
      } else if (post.type === "Result") {
        categorySpecificHtml =
          '<section class="card" aria-labelledby="res-details-h">' +
          '<h2 id="res-details-h">Result Details</h2>' +
          '<table class="info-table"><tbody>' +
          '<tr><th scope="row">Exam Name</th><td>' + escapeHtml(post.examName || post.title) + "</td></tr>" +
          '<tr><th scope="row">Result Date</th><td>' + escapeHtml(formatDate(post.resultDate)) + "</td></tr>" +
          '<tr><th scope="row">Published on Portal</th><td>' + escapeHtml(formatDate(post.publishedDate)) + "</td></tr>" +
          "</tbody></table>" +
          '<div class="important-links-row">' +
          '<a class="btn btn-primary" href="' + escapeHtml(post.resultPdfURL || post.officialNotificationURL) + '" target="_blank" rel="noopener noreferrer">Download Result PDF &nearr;</a>' +
          "</div>" +
          '<p class="demo-note"><strong>Demo Link Notice:</strong> Result PDF link points to <code>example.gov.in</code> for demonstration.</p>' +
          "</section>";
      } else if (post.type === "Admit Card") {
        categorySpecificHtml =
          '<section class="card" aria-labelledby="ac-details-h">' +
          '<h2 id="ac-details-h">Admit Card Schedule</h2>' +
          '<table class="info-table"><tbody>' +
          '<tr><th scope="row">Admit Card Release Date</th><td>' + escapeHtml(formatDate(post.admitCardReleaseDate)) + "</td></tr>" +
          '<tr><th scope="row">Exam Date</th><td>' + escapeHtml(formatDate(post.examDate)) + "</td></tr>" +
          '<tr><th scope="row">Published on Portal</th><td>' + escapeHtml(formatDate(post.publishedDate)) + "</td></tr>" +
          "</tbody></table>" +
          '<div class="important-links-row">' +
          '<a class="btn btn-primary" href="' + escapeHtml(post.downloadLink || post.officialNotificationURL) + '" target="_blank" rel="noopener noreferrer">Download Admit Card &nearr;</a>' +
          "</div>" +
          '<p class="demo-note"><strong>Demo Link Notice:</strong> Admit card download link points to <code>example.gov.in</code> for demonstration.</p>' +
          "</section>";
      } else if (post.type === "Answer Key") {
        categorySpecificHtml =
          '<section class="card" aria-labelledby="ak-details-h">' +
          '<h2 id="ak-details-h">Answer Key &amp; Objection Details</h2>' +
          '<table class="info-table"><tbody>' +
          '<tr><th scope="row">Answer Key Date</th><td>' + escapeHtml(formatDate(post.answerKeyDate)) + "</td></tr>" +
          '<tr><th scope="row">Published on Portal</th><td>' + escapeHtml(formatDate(post.publishedDate)) + "</td></tr>" +
          "</tbody></table>" +
          '<div class="important-links-row">' +
          '<a class="btn btn-primary" href="' + escapeHtml(post.pdfLink || post.officialNotificationURL) + '" target="_blank" rel="noopener noreferrer">Download Answer Key PDF &nearr;</a>' +
          (post.objectionLink
            ? '<a class="btn btn-outline" href="' + escapeHtml(post.objectionLink) + '" target="_blank" rel="noopener noreferrer">Raise Objection Online &nearr;</a>'
            : "") +
          "</div>" +
          '<p class="demo-note"><strong>Demo Link Notice:</strong> Links point to <code>example.gov.in</code> for demonstration.</p>' +
          "</section>";
      } else if (post.type === "Syllabus") {
        categorySpecificHtml =
          '<section class="card" aria-labelledby="syl-details-h">' +
          '<h2 id="syl-details-h">Exam Pattern &amp; Official Syllabus</h2>' +
          '<div class="pattern-box">' + escapeHtml(post.examPattern || "Refer to the official syllabus PDF for subject-wise weightage.") + "</div>" +
          '<div class="important-links-row" style="margin-top: 18px;">' +
          '<a class="btn btn-primary" href="' + escapeHtml(post.syllabusLink || post.officialNotificationURL) + '" target="_blank" rel="noopener noreferrer">Download Syllabus PDF &nearr;</a>' +
          "</div>" +
          '<p class="demo-note"><strong>Demo Link Notice:</strong> Syllabus link points to <code>example.gov.in</code> for demonstration.</p>' +
          "</section>";
      }

      mainBodyEl.innerHTML =
        '<div class="detail-topbar">' +
        '<nav class="breadcrumb" aria-label="Breadcrumb">' +
        '<button type="button" id="detail-home-btn">Home</button>' +
        '<span aria-hidden="true">/</span>' +
        '<button type="button" id="detail-cat-btn">' + escapeHtml(cat.label) + "</button>" +
        '<span aria-hidden="true">/</span>' +
        "<span>" + escapeHtml(post.organization) + "</span>" +
        "</nav>" +
        '<button type="button" id="detail-homepage-btn" class="btn btn-secondary btn-sm">&larr; Homepage Grid</button>' +
        "</div>" +

        '<article class="card">' +
        '<div class="detail-meta-line">' +
        '<span class="tag tag-accent">' + escapeHtml(post.type) + "</span>" +
        "<span>" + escapeHtml(post.organization) + "</span>" +
        '<span aria-hidden="true">&middot;</span>' +
        "<span>" + escapeHtml(stateText) + "</span>" +
        '<span aria-hidden="true">&middot;</span>' +
        '<span class="tabular-nums">Posted: ' + escapeHtml(formatDate(post.publishedDate)) + "</span>" +
        "</div>" +
        "<h1>" + escapeHtml(post.title) + "</h1>" +
        "<p style=\"margin-bottom: 0;\">" + escapeHtml(post.summary) + "</p>" +
        "</article>" +

        categorySpecificHtml;

      var homeBtn = document.getElementById("detail-home-btn");
      var homepageBtn = document.getElementById("detail-homepage-btn");
      var catBtn = document.getElementById("detail-cat-btn");

      if (homeBtn) homeBtn.addEventListener("click", goToHomepage);
      if (homepageBtn) homepageBtn.addEventListener("click", goToHomepage);
      if (catBtn) {
        catBtn.addEventListener("click", function () {
          switchCategory(cat.id);
        });
      }
    }

    /* ======================================================================
       STEP E: Render Homepage ("Sarkari" 2-Column Grid)
       - Top Row (Side-by-Side):
           Left:  Latest Jobs (exact 2 most recent Job posts)
           Right: Latest Results (exact 2 most recent Result posts)
       - Below: Admit Cards & Answer Keys 2-column grid + Syllabus dense table
       ====================================================================== */
    function renderHomepageGrid() {
      document.title = "SarkariUpdate — Government Job, Result & Exam Portal";
      updateJsonLd(null);

      // Strictly pick the 2 most recent Job posts and 2 most recent Result posts
      var latestTwoJobs = posts.filter(function (p) { return p.type === "Job"; }).slice(0, 2);
      var latestTwoResults = posts.filter(function (p) { return p.type === "Result"; }).slice(0, 2);

      // Additional dense sections below
      var admitCards = posts.filter(function (p) { return p.type === "Admit Card"; }).slice(0, 4);
      var answerKeys = posts.filter(function (p) { return p.type === "Answer Key"; }).slice(0, 4);
      var syllabusPosts = posts.filter(function (p) { return p.type === "Syllabus"; }).slice(0, 5);

      function buildSarkariListItems(items, dateFormatter) {
        return items.map(function (item) {
          return (
            "<li>" +
            '<button type="button" class="sarkari-post-link" data-open-slug="' + escapeHtml(item.slug) + '">' +
            '<span class="sarkari-post-title">' + escapeHtml(item.title) + "</span>" +
            '<span class="sarkari-post-meta">' + escapeHtml(item.organization) + " &middot; " + escapeHtml(dateFormatter(item)) + "</span>" +
            "</button>" +
            "</li>"
          );
        }).join("");
      }

      var jobsListHtml = buildSarkariListItems(latestTwoJobs, function (p) {
        var last = p.importantDates && p.importantDates.lastDate;
        return last ? "Last Date: " + formatDate(last) : "Posted: " + formatDate(p.publishedDate);
      });

      var resultsListHtml = buildSarkariListItems(latestTwoResults, function (p) {
        return "Result Date: " + formatDate(p.resultDate || p.publishedDate);
      });

      var admitListHtml = buildSarkariListItems(admitCards, function (p) {
        return "Exam Date: " + formatDate(p.examDate || p.publishedDate);
      });

      var keysListHtml = buildSarkariListItems(answerKeys, function (p) {
        return "Key Date: " + formatDate(p.answerKeyDate || p.publishedDate);
      });

      var syllabusRowsHtml = syllabusPosts.map(function (p) {
        return (
          "<tr>" +
          '<td class="tabular-nums">' + escapeHtml(formatDate(p.publishedDate)) + "</td>" +
          '<td><button type="button" class="table-title-btn" data-open-slug="' + escapeHtml(p.slug) + '">' + escapeHtml(p.title) + "</button></td>" +
          "<td>" + escapeHtml(p.organization) + "</td>" +
          "<td>" + escapeHtml(p.state || "Central Govt") + "</td>" +
          '<td><span class="tag">' + escapeHtml(p.type) + "</span></td>" +
          "</tr>"
        );
      }).join("");

      mainBodyEl.innerHTML =
        '<section class="hero-banner" aria-labelledby="hero-title">' +
        '<p class="hero-kicker">SarkariUpdate Reference Portal</p>' +
        '<h1 id="hero-title">All government job updates in one place</h1>' +
        '<p style="margin-bottom:0;">Browse the Latest Jobs and Results side-by-side below, or click any category in the top navbar to load its full directory into the left sidebar.</p>' +
        '<div class="hero-actions">' +
        '<button type="button" class="btn btn-primary" data-jump-cat="Jobs">Browse All Jobs</button>' +
        '<button type="button" class="btn btn-outline" data-jump-cat="Results">Browse All Results</button>' +
        '<a class="btn btn-secondary" href="admin.html">Open Admin Dashboard</a>' +
        "</div>" +
        "</section>" +

        '<section aria-labelledby="latest-updates-heading">' +
        '<div class="section-heading-row">' +
        '<h2 id="latest-updates-heading">Latest Updates</h2>' +
        '<span class="section-sub">Top 2 recent Jobs &amp; Results, plus Admit Cards, Answer Keys, and Syllabus</span>' +
        "</div>" +

        '<!-- Top Row: 2-Column Side-by-Side Grid (Latest Jobs | Latest Results) -->' +
        '<div class="sarkari-grid-2">' +
        '<div class="sarkari-box">' +
        '<div class="sarkari-box-header">' +
        "<h3>Latest Jobs</h3>" +
        '<button type="button" class="sarkari-box-more" data-jump-cat="Jobs">View All &rarr;</button>' +
        "</div>" +
        '<ul class="sarkari-link-list">' + jobsListHtml + "</ul>" +
        "</div>" +

        '<div class="sarkari-box">' +
        '<div class="sarkari-box-header">' +
        "<h3>Latest Results</h3>" +
        '<button type="button" class="sarkari-box-more" data-jump-cat="Results">View All &rarr;</button>' +
        "</div>" +
        '<ul class="sarkari-link-list">' + resultsListHtml + "</ul>" +
        "</div>" +
        "</div>" +

        '<!-- Second Row: 2-Column Grid (Admit Cards | Answer Keys) -->' +
        '<div class="sarkari-grid-2">' +
        '<div class="sarkari-box">' +
        '<div class="sarkari-box-header">' +
        "<h3>Admit Cards</h3>" +
        '<button type="button" class="sarkari-box-more" data-jump-cat="Admit Card">View All &rarr;</button>' +
        "</div>" +
        '<ul class="sarkari-link-list">' + admitListHtml + "</ul>" +
        "</div>" +

        '<div class="sarkari-box">' +
        '<div class="sarkari-box-header">' +
        "<h3>Answer Keys</h3>" +
        '<button type="button" class="sarkari-box-more" data-jump-cat="Answer Key">View All &rarr;</button>' +
        "</div>" +
        '<ul class="sarkari-link-list">' + keysListHtml + "</ul>" +
        "</div>" +
        "</div>" +

        '<!-- Dense Table for Syllabus Notices -->' +
        '<div class="table-card"><div class="table-wrap">' +
        '<table class="updates-table">' +
        "<caption>Exam Syllabus &amp; Official Pattern Guides</caption>" +
        "<thead><tr>" +
        '<th scope="col">Date</th><th scope="col">Title</th><th scope="col">Organization</th><th scope="col">State</th><th scope="col">Type</th>' +
        "</tr></thead>" +
        "<tbody>" + syllabusRowsHtml + "</tbody>" +
        "</table></div></div>" +
        "</section>";

      // Attach click handlers for opening posts directly from the Sarkari grid
      mainBodyEl.querySelectorAll("[data-open-slug]").forEach(function (el) {
        el.addEventListener("click", function () {
          openPostDetails(el.getAttribute("data-open-slug"));
        });
      });

      // Attach click handlers for "View All" / hero category buttons
      mainBodyEl.querySelectorAll("[data-jump-cat]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          switchCategory(btn.getAttribute("data-jump-cat"));
        });
      });
    }

    /**
     * Returns smoothly to the Homepage 2-column grid without reloading.
     */
    function goToHomepage() {
      state.activeCategoryId = null;
      state.activeSlug = null;
      state.sidebarFilter = "";
      syncUrl(false);
      renderNavbar();
      renderSidebar();
      renderHomepageGrid();
      setMobileSidebarOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    /* ======================================================================
       Master View Router
       ====================================================================== */
    function renderCurrentRoute() {
      renderNavbar();
      renderSidebar();

      if (state.activeSlug) {
        var matchedPost = posts.find(function (p) { return p.slug === state.activeSlug; });
        if (matchedPost) {
          renderPostDetails(matchedPost);
          return;
        }
      }

      if (state.activeCategoryId) {
        renderClearedCategoryPrompt();
        return;
      }

      renderHomepageGrid();
    }

    if (brandHomeBtn) {
      brandHomeBtn.addEventListener("click", goToHomepage);
    }

    // Support browser Back/Forward buttons cleanly
    window.addEventListener("popstate", function () {
      loadStateFromUrl();
      renderCurrentRoute();
    });

    // Boot application
    loadStateFromUrl();
    syncUrl(true);
    renderCurrentRoute();
  }

  /* ------------------------------------------------------------------------
     Contact Form Enhancement (for contact.html)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    var statusBox = document.getElementById("contact-status");
    if (!form || !statusBox) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameInput = document.getElementById("contact-name");
      var emailInput = document.getElementById("contact-email");
      var messageInput = document.getElementById("contact-message");

      var name = nameInput ? nameInput.value.trim() : "";
      var email = emailInput ? emailInput.value.trim() : "";
      var message = messageInput ? messageInput.value.trim() : "";

      if (!name || !email || !message) {
        statusBox.hidden = false;
        statusBox.textContent = "Please complete your name, email address, and message before submitting.";
        return;
      }

      statusBox.hidden = false;
      statusBox.textContent = "Thank you, " + name + ". Your correction or inquiry has been recorded for review.";
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileDrawer();
    initPortalSPA();
    initContactForm();
  });
})();
