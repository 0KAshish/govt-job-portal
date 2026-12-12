/* ==========================================================================
   SarkariUpdate — Admin Dashboard Dynamic Form Logic (js/admin.js)
   --------------------------------------------------------------------------
   Responsibilities:
   1. Step 1: Listen to "Select Post Category" dropdown changes.
   2. Step 2: Show/hide category-specific fieldsets (Job, Result, Admit Card,
      Answer Key, Syllabus) while keeping Common Fields always visible.
   3. Step 3: Build a clean JSON object matching js/data.js on "Generate Post"
      and copy it to clipboard via "Copy to Clipboard".
   4. Persist active edits and named drafts in browser localStorage.
   ========================================================================== */

(function () {
  "use strict";

  var ACTIVE_DRAFT_KEY = "sarkari_admin_active_draft_v2";
  var SAVED_DRAFTS_KEY = "sarkari_admin_saved_drafts_v2";

  var form = document.getElementById("admin-post-form");
  if (!form) return;

  // Step 1: Category selector
  var categorySelect = document.getElementById("post-category");

  // Common Fields (always visible)
  var titleEl = document.getElementById("post-title");
  var orgEl = document.getElementById("post-org");
  var stateEl = document.getElementById("post-state");
  var pubDateEl = document.getElementById("post-published-date");
  var summaryEl = document.getElementById("post-summary");

  // Step 2: Dynamic Fieldset Containers (one per category)
  var dynamicGroups = {
    "Job": document.getElementById("fields-job"),
    "Result": document.getElementById("fields-result"),
    "Admit Card": document.getElementById("fields-admit-card"),
    "Answer Key": document.getElementById("fields-answer-key"),
    "Syllabus": document.getElementById("fields-syllabus")
  };

  // Job-specific inputs
  var jobAppBeginEl = document.getElementById("job-app-begin");
  var jobLastDateEl = document.getElementById("job-last-date");
  var jobFeeLastDateEl = document.getElementById("job-fee-last-date");
  var jobExamDateEl = document.getElementById("job-exam-date");
  var jobFeeGenEl = document.getElementById("job-fee-gen");
  var jobFeeScEl = document.getElementById("job-fee-sc");
  var jobAgeAsOnEl = document.getElementById("job-age-ason");
  var jobMinAgeEl = document.getElementById("job-min-age");
  var jobMaxAgeEl = document.getElementById("job-max-age");
  var jobNotifUrlEl = document.getElementById("job-notif-url");
  var jobApplyUrlEl = document.getElementById("job-apply-url");
  var jobVacanciesEl = document.getElementById("job-vacancies");

  // Result-specific inputs
  var resultDateEl = document.getElementById("result-date");
  var resultExamNameEl = document.getElementById("result-exam-name");
  var resultPdfLinkEl = document.getElementById("result-pdf-link");

  // Admit Card-specific inputs
  var acReleaseDateEl = document.getElementById("ac-release-date");
  var acExamDateEl = document.getElementById("ac-exam-date");
  var acDownloadLinkEl = document.getElementById("ac-download-link");

  // Answer Key-specific inputs
  var akDateEl = document.getElementById("ak-date");
  var akObjectionLinkEl = document.getElementById("ak-objection-link");
  var akPdfLinkEl = document.getElementById("ak-pdf-link");

  // Syllabus-specific inputs
  var sylLinkEl = document.getElementById("syl-link");
  var sylPatternEl = document.getElementById("syl-pattern");

  // Step 3: Output & Draft Controls
  var jsonOutputEl = document.getElementById("json-output");
  var copyBtn = document.getElementById("copy-json-btn");
  var copyStatusEl = document.getElementById("copy-status");
  var adminStatusEl = document.getElementById("admin-status");
  var saveDraftBtn = document.getElementById("save-draft-btn");
  var clearFormBtn = document.getElementById("clear-form-btn");
  var fillSampleBtn = document.getElementById("fill-sample-btn");
  var clearDraftsBtn = document.getElementById("clear-drafts-btn");
  var draftsListEl = document.getElementById("drafts-list");

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugify(text) {
    return String(text || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function showBanner(el, text) {
    if (!el) return;
    el.hidden = false;
    el.textContent = text;
  }

  /* ------------------------------------------------------------------------
     Step 2: Toggle Dynamic Fields Based on Selected Post Category
     ------------------------------------------------------------------------ */
  function toggleCategoryFields() {
    var selectedCategory = categorySelect.value;

    Object.keys(dynamicGroups).forEach(function (catKey) {
      var groupEl = dynamicGroups[catKey];
      if (!groupEl) return;
      var isMatch = catKey === selectedCategory;
      groupEl.hidden = !isMatch;
      // Disable hidden inputs so native form validation only checks visible fields
      groupEl.disabled = !isMatch;
    });
  }

  /* ------------------------------------------------------------------------
     Serialize & Restore Form State (for localStorage drafts)
     ------------------------------------------------------------------------ */
  function collectAllFormInputs() {
    return {
      type: categorySelect.value,
      title: titleEl.value.trim(),
      organization: orgEl.value.trim(),
      state: stateEl.value.trim(),
      publishedDate: pubDateEl.value,
      summary: summaryEl.value.trim(),

      jobAppBegin: jobAppBeginEl.value,
      jobLastDate: jobLastDateEl.value,
      jobFeeLastDate: jobFeeLastDateEl.value,
      jobExamDate: jobExamDateEl.value.trim(),
      jobFeeGen: jobFeeGenEl.value.trim(),
      jobFeeSc: jobFeeScEl.value.trim(),
      jobAgeAsOn: jobAgeAsOnEl.value,
      jobMinAge: jobMinAgeEl.value.trim(),
      jobMaxAge: jobMaxAgeEl.value.trim(),
      jobNotifUrl: jobNotifUrlEl.value.trim(),
      jobApplyUrl: jobApplyUrlEl.value.trim(),
      jobVacancies: jobVacanciesEl.value.trim(),

      resultDate: resultDateEl.value,
      resultExamName: resultExamNameEl.value.trim(),
      resultPdfLink: resultPdfLinkEl.value.trim(),

      acReleaseDate: acReleaseDateEl.value,
      acExamDate: acExamDateEl.value,
      acDownloadLink: acDownloadLinkEl.value.trim(),

      akDate: akDateEl.value,
      akObjectionLink: akObjectionLinkEl.value.trim(),
      akPdfLink: akPdfLinkEl.value.trim(),

      sylLink: sylLinkEl.value.trim(),
      sylPattern: sylPatternEl.value.trim()
    };
  }

  function applyFormInputs(d) {
    categorySelect.value = d.type || "Job";
    titleEl.value = d.title || "";
    orgEl.value = d.organization || "";
    stateEl.value = d.state || "";
    pubDateEl.value = d.publishedDate || new Date().toISOString().slice(0, 10);
    summaryEl.value = d.summary || "";

    jobAppBeginEl.value = d.jobAppBegin || "";
    jobLastDateEl.value = d.jobLastDate || "";
    jobFeeLastDateEl.value = d.jobFeeLastDate || "";
    jobExamDateEl.value = d.jobExamDate || "";
    jobFeeGenEl.value = d.jobFeeGen || "";
    jobFeeScEl.value = d.jobFeeSc || "";
    jobAgeAsOnEl.value = d.jobAgeAsOn || "";
    jobMinAgeEl.value = d.jobMinAge || "";
    jobMaxAgeEl.value = d.jobMaxAge || "";
    jobNotifUrlEl.value = d.jobNotifUrl || "";
    jobApplyUrlEl.value = d.jobApplyUrl || "";
    jobVacanciesEl.value = d.jobVacancies || "";

    resultDateEl.value = d.resultDate || "";
    resultExamNameEl.value = d.resultExamName || "";
    resultPdfLinkEl.value = d.resultPdfLink || "";

    acReleaseDateEl.value = d.acReleaseDate || "";
    acExamDateEl.value = d.acExamDate || "";
    acDownloadLinkEl.value = d.acDownloadLink || "";

    akDateEl.value = d.akDate || "";
    akObjectionLinkEl.value = d.akObjectionLink || "";
    akPdfLinkEl.value = d.akPdfLink || "";

    sylLinkEl.value = d.sylLink || "";
    sylPatternEl.value = d.sylPattern || "";

    toggleCategoryFields();
  }

  /* ------------------------------------------------------------------------
     Parse Vacancy Lines ("Post Name | Total Posts | Eligibility")
     ------------------------------------------------------------------------ */
  function parseVacancyLines(rawText) {
    if (!rawText) return [];
    return rawText
      .split(/\r?\n/)
      .map(function (line) { return line.trim(); })
      .filter(Boolean)
      .map(function (line) {
        var cols = line.split("|").map(function (c) { return c.trim(); });
        if (cols.length >= 3) {
          return { postName: cols[0], totalPosts: cols[1], eligibility: cols[2] };
        }
        if (cols.length === 2) {
          return { postName: cols[0], totalPosts: cols[1], eligibility: "Refer to official notification PDF." };
        }
        return { postName: cols[0], totalPosts: "As Notified", eligibility: "Refer to official notification PDF." };
      });
  }

  /* ------------------------------------------------------------------------
     Step 3: Build Category-Specific JSON Object Matching js/data.js
     ------------------------------------------------------------------------ */
  function buildDataJsObject(input) {
    var base = {
      slug: slugify(input.title) || "new-government-update",
      title: input.title,
      organization: input.organization,
      state: input.state ? input.state : null,
      type: input.type,
      publishedDate: input.publishedDate,
      summary: input.summary || (input.organization + " published " + input.title + ".")
    };

    if (input.type === "Job") {
      return Object.assign(base, {
        officialNotificationURL: input.jobNotifUrl || "https://example.gov.in/notification.pdf",
        applyOnlineURL: input.jobApplyUrl || null,
        importantDates: {
          applicationBegin: input.jobAppBegin || input.publishedDate,
          lastDate: input.jobLastDate || "—",
          feePaymentLastDate: input.jobFeeLastDate || input.jobLastDate || "—",
          examDate: input.jobExamDate || "To Be Announced"
        },
        applicationFee: {
          genObc: input.jobFeeGen || "Rs. 0",
          scSt: input.jobFeeSc || "Rs. 0"
        },
        ageLimit: {
          asOn: input.jobAgeAsOn || input.publishedDate,
          minAge: input.jobMinAge || "18 Years",
          maxAge: input.jobMaxAge || "As per norms"
        },
        vacancies: parseVacancyLines(input.jobVacancies)
      });
    }

    if (input.type === "Result") {
      return Object.assign(base, {
        resultDate: input.resultDate || input.publishedDate,
        examName: input.resultExamName || input.title,
        resultPdfURL: input.resultPdfLink || "https://example.gov.in/result.pdf"
      });
    }

    if (input.type === "Admit Card") {
      return Object.assign(base, {
        admitCardReleaseDate: input.acReleaseDate || input.publishedDate,
        examDate: input.acExamDate || "To Be Announced",
        downloadLink: input.acDownloadLink || "https://example.gov.in/admit-card"
      });
    }

    if (input.type === "Answer Key") {
      return Object.assign(base, {
        answerKeyDate: input.akDate || input.publishedDate,
        objectionLink: input.akObjectionLink || null,
        pdfLink: input.akPdfLink || "https://example.gov.in/answer-key.pdf"
      });
    }

    // Syllabus
    return Object.assign(base, {
      syllabusLink: input.sylLink || "https://example.gov.in/syllabus.pdf",
      examPattern: input.sylPattern || "Refer to the official syllabus PDF for marking scheme and subjects."
    });
  }

  /* ------------------------------------------------------------------------
     LocalStorage Drafts Persistence
     ------------------------------------------------------------------------ */
  function saveActiveDraft() {
    try {
      localStorage.setItem(ACTIVE_DRAFT_KEY, JSON.stringify(collectAllFormInputs()));
    } catch (e) {}
  }

  function restoreActiveDraft() {
    try {
      var raw = localStorage.getItem(ACTIVE_DRAFT_KEY);
      if (raw) {
        applyFormInputs(JSON.parse(raw));
        return;
      }
    } catch (e) {}
    pubDateEl.value = new Date().toISOString().slice(0, 10);
    toggleCategoryFields();
  }

  function readSavedDrafts() {
    try {
      var raw = localStorage.getItem(SAVED_DRAFTS_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeSavedDrafts(list) {
    try {
      localStorage.setItem(SAVED_DRAFTS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function renderDrafts() {
    var drafts = readSavedDrafts();
    if (drafts.length === 0) {
      draftsListEl.innerHTML =
        '<li style="color: var(--text-subtle); font-size: 0.85rem;">No saved drafts yet. Click "Save Draft" to store locally.</li>';
      return;
    }

    draftsListEl.innerHTML = drafts.map(function (d, idx) {
      return (
        '<li class="draft-item">' +
        "<div>" +
        '<div style="font-weight: 600; font-size: 0.9rem;">' + escapeHtml(d.title || "Untitled Draft") + "</div>" +
        '<div class="form-hint">' + escapeHtml(d.type) + " · " + escapeHtml(d.organization || "—") + " · " + escapeHtml(d.savedAt || "") + "</div>" +
        "</div>" +
        '<div class="form-actions">' +
        '<button type="button" class="btn btn-outline btn-sm" data-load-idx="' + idx + '">Load</button>' +
        '<button type="button" class="btn btn-secondary btn-sm" data-del-idx="' + idx + '">Delete</button>' +
        "</div>" +
        "</li>"
      );
    }).join("");

    draftsListEl.querySelectorAll("[data-load-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.getAttribute("data-load-idx"), 10);
        var list = readSavedDrafts();
        if (list[i]) {
          applyFormInputs(list[i]);
          saveActiveDraft();
          showBanner(adminStatusEl, "Loaded draft: " + (list[i].title || "Untitled Draft"));
        }
      });
    });

    draftsListEl.querySelectorAll("[data-del-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.getAttribute("data-del-idx"), 10);
        var list = readSavedDrafts();
        list.splice(i, 1);
        writeSavedDrafts(list);
        renderDrafts();
        showBanner(adminStatusEl, "Draft deleted.");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  categorySelect.addEventListener("change", function () {
    toggleCategoryFields();
    saveActiveDraft();
  });

  form.addEventListener("input", saveActiveDraft);
  form.addEventListener("change", saveActiveDraft);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = collectAllFormInputs();

    if (!data.title || !data.organization || !data.publishedDate) {
      showBanner(adminStatusEl, "Please complete Post Title, Organization, and Published Date.");
      return;
    }

    var generatedObj = buildDataJsObject(data);
    jsonOutputEl.value = JSON.stringify(generatedObj, null, 2);
    copyStatusEl.hidden = true;
    showBanner(adminStatusEl, "Generated " + data.type + " JSON object ready for js/data.js.");
  });

  copyBtn.addEventListener("click", function () {
    var text = jsonOutputEl.value.trim();
    if (!text) {
      showBanner(copyStatusEl, "Generate a post first before copying.");
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showBanner(copyStatusEl, "Copied to Clipboard!");
      }).catch(function () {
        jsonOutputEl.select();
        document.execCommand("copy");
        showBanner(copyStatusEl, "Copied to Clipboard!");
      });
    } else {
      jsonOutputEl.select();
      document.execCommand("copy");
      showBanner(copyStatusEl, "Copied to Clipboard!");
    }
  });

  saveDraftBtn.addEventListener("click", function () {
    var data = collectAllFormInputs();
    if (!data.title && !data.organization) {
      showBanner(adminStatusEl, "Enter a Title or Organization before saving a draft.");
      return;
    }
    var drafts = readSavedDrafts();
    data.savedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    drafts.unshift(data);
    writeSavedDrafts(drafts.slice(0, 15));
    renderDrafts();
    showBanner(adminStatusEl, "Draft saved locally in localStorage.");
  });

  clearFormBtn.addEventListener("click", function () {
    applyFormInputs({ type: categorySelect.value });
    jsonOutputEl.value = "";
    try { localStorage.removeItem(ACTIVE_DRAFT_KEY); } catch (e) {}
    showBanner(adminStatusEl, "Form cleared.");
  });

  fillSampleBtn.addEventListener("click", function () {
    var currentType = categorySelect.value;
    var samples = {
      "Job": {
        type: "Job",
        title: "SSC Selection Post Phase XIV Recruitment 2027",
        organization: "SSC",
        state: "",
        publishedDate: "2026-12-11",
        summary: "Staff Selection Commission invites applications for Matriculation, 10+2, and Graduate Selection Posts.",
        jobAppBegin: "2026-12-12",
        jobLastDate: "2027-01-10",
        jobFeeLastDate: "2027-01-11",
        jobExamDate: "March 2027",
        jobFeeGen: "Rs. 100",
        jobFeeSc: "Rs. 0 (Exempted)",
        jobAgeAsOn: "2027-01-01",
        jobMinAge: "18 Years",
        jobMaxAge: "30 Years",
        jobNotifUrl: "https://example.gov.in/ssc/notifications/phase-14.pdf",
        jobApplyUrl: "https://example.gov.in/ssc/apply/phase-14",
        jobVacancies: "Technical Assistant | 640 | 10+2 with Science\nJunior Investigator | 410 | Bachelor's Degree in Economics/Stats"
      },
      "Result": {
        type: "Result",
        title: "IBPS RRB Officer Scale-I Final Result 2026",
        organization: "IBPS",
        state: "",
        publishedDate: "2026-12-11",
        summary: "IBPS released the provisional allotment and Mains/Interview combined score for RRB Scale-I.",
        resultDate: "2026-12-10",
        resultExamName: "IBPS CRP RRB-XV Officer Scale-I",
        resultPdfLink: "https://example.gov.in/ibps/results/rrb-scale1-2026.pdf"
      },
      "Admit Card": {
        type: "Admit Card",
        title: "UPSC CDS (I) 2027 Examination e-Admit Card",
        organization: "UPSC",
        state: "",
        publishedDate: "2026-12-11",
        summary: "UPSC released e-Admit Cards for Combined Defence Services Examination (I) 2027.",
        acReleaseDate: "2027-04-05",
        acExamDate: "2027-04-18",
        acDownloadLink: "https://example.gov.in/upsc/admit-card/cds-1-2027"
      },
      "Answer Key": {
        type: "Answer Key",
        title: "SSC CGL Tier-I Provisional Answer Key 2026",
        organization: "SSC",
        state: "",
        publishedDate: "2026-12-11",
        summary: "SSC uploaded candidate response sheets and tentative answer keys with an objection window.",
        akDate: "2026-12-11",
        akObjectionLink: "https://example.gov.in/ssc/objections/cgl-2026",
        akPdfLink: "https://example.gov.in/ssc/answer-key/cgl-2026.pdf"
      },
      "Syllabus": {
        type: "Syllabus",
        title: "UPPSC RO / ARO Prelims & Mains Syllabus 2026",
        organization: "UPPSC",
        state: "Uttar Pradesh",
        publishedDate: "2026-12-11",
        summary: "Complete syllabus for Review Officer & Assistant Review Officer General Studies and Hindi.",
        sylLink: "https://example.gov.in/uppsc/syllabus/ro-aro-2026.pdf",
        sylPattern: "Prelims: Paper I General Studies (140 MCQs, 140 Marks) + Paper II General Hindi (60 MCQs, 60 Marks). Total 200 Marks with 1/3 negative marking."
      }
    };

    applyFormInputs(samples[currentType] || samples["Job"]);
    saveActiveDraft();
    showBanner(adminStatusEl, "Loaded sample data for " + currentType + ". Click \"Generate Post\" to output JSON.");
  });

  clearDraftsBtn.addEventListener("click", function () {
    writeSavedDrafts([]);
    renderDrafts();
    showBanner(adminStatusEl, "All saved drafts cleared.");
  });

  restoreActiveDraft();
  renderDrafts();
})();
