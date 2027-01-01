(function () {
  const DATA = window.ARC331_DATA;

  const state = {
    mode: "lectures", // lectures | underlined | quizbank
    activeSectionId: DATA.sections[0].id,
    quizFilter: "underlined", // underlined | all | images
    searchQuery: "",
    completed: JSON.parse(localStorage.getItem("arc331_completed") || "{}"),
    dark: localStorage.getItem("arc331_dark") === "1",
    blindCaptions: false,
    highlightUnderlined: true,
    quizAnswers: {} // key -> selected index
  };

  // Extra image recognition questions for the Image Quiz mode
  const EXTRA_IMAGE_QUESTIONS = [
    {
      sectionTitle: "المدرسة التعبيرية",
      question: "تعرف على هذا المسقط والقطاع المعماري:",
      image: "assets/images/p04_img3_94.jpeg",
      isUnderlinedTopic: true,
      options: [
        "برج إينشتين (المرصد الفلكي) — إيريك مندلسون",
        "فيلا سافوي — لوكوربوزييه",
        "فيلا الشلالات — فرانك لويد رايت",
        "متحف جوجنهايم — فرانك لويد رايت"
      ],
      answer: 0,
      explanation: "المساقط الأفقية والقطاعات لبرج إينشتين في بوتسدام بألمانيا."
    },
    {
      sectionTitle: "مدرسة الطراز دي ستيل",
      question: "ما اسم هذا المبنى والمعماري والمدرسة التي يمثلها؟",
      image: "assets/images/p05_img5_100.jpeg",
      isUnderlinedTopic: true,
      options: [
        "منزل شرويدر — غيريت ريتفيلد — مدرسة دي ستيل",
        "فيلا سافوي — لوكوربوزييه — الوظيفية",
        "مبنى الباوهاوس — والتر جروبيوس — الباوهاوس",
        "البيت الشرنقة — ديفيد جرين — الأرشيجرام"
      ],
      answer: 0,
      explanation: "منزل ريتفيلد شرويدر بأوتريخت (1924) — نموذج تطبيقي لمبادئ De Stijl."
    },
    {
      sectionTitle: "العمارة الإنشائية البنيوية",
      question: "تعرف على هذا المشروع والمعماري:",
      image: "assets/images/p07_img3_108.jpeg",
      isUnderlinedTopic: true,
      options: [
        "برج تاتلين (Tatlin Tower) — فلاديمير تاتلين 1920",
        "السحابة الحديدية (The Cloud-iron) — ليسيتسكي 1925",
        "برج ناغاكين الكبسولي — كيشو كوروكاوا",
        "المدينة اللولبية — كيشو كوروكاوا"
      ],
      answer: 0,
      explanation: "برج تاتلين 1920: هيكل لولبي حلزوني يشبه خريطة DNA بارتفاع 400م (لم يُنفذ)."
    },
    {
      sectionTitle: "مدرسة الباوهاوس",
      question: "تعرف على هذا المبنى:",
      image: "assets/images/p09_img3_118.jpeg",
      isUnderlinedTopic: false,
      options: [
        "مقر مدرسة الباوهاوس في ديساو — والتر جروبيوس (1926)",
        "المعهد البيولوجي سالك — لويس كان",
        "قصر العدل في شانديجار — لوكوربوزييه",
        "مبنى سيجرام — ميس فان دي روه"
      ],
      answer: 0,
      explanation: "مباني مدرسة الباوهاوس بديساو-ألمانيا (1926) — تصنيف الوظائف في كتل."
    },
    {
      sectionTitle: "العمارة العضوية",
      question: "تعرف على هذا المبنى ومعماريّه:",
      image: "assets/images/p15_img3_147.jpeg",
      isUnderlinedTopic: true,
      options: [
        "فيلا الشلالات (Fallingwater) — فرانك لويد رايت",
        "فيلا سافوي — لوكوربوزييه",
        "منزل شرويدر — غيريت ريتفيلد",
        "هابيتات 67 — موشيه صفدي"
      ],
      answer: 0,
      explanation: "فيلا الشلالات (Edgar Kaufmann House) — فرانك لويد رايت (1934-1937)."
    },
    {
      sectionTitle: "العمارة العضوية",
      question: "ما اسم هذا المتحف ومعماريّه؟",
      image: "assets/images/p15_img6_150.jpeg",
      isUnderlinedTopic: true,
      options: [
        "متحف جوجنهايم — فرانك لويد رايت (نيويورك 1959)",
        "كنيسة رونشامب — لوكوربوزييه",
        "معرض إكسبو 70 — كيشو كوروكاوا",
        "مبنى الفن والعمارة بجامعة يال — بول رودلف"
      ],
      answer: 0,
      explanation: "متحف جوجنهايم في نيويورك (1959) لفرانك لويد رايت — أصبح نموذجاً لتصميم المتاحف."
    },
    {
      sectionTitle: "الوحشية الجديدة",
      question: "تعرف على هذا المبنى ومعماريّه:",
      image: "assets/images/p21_img3_186.jpeg",
      isUnderlinedTopic: true,
      options: [
        "قصر العدل (Palace of Justice) — شانديجار، الهند — لوكوربوزييه 1951",
        "المبنى السكني في مارسيليا — لوكوربوزييه",
        "المعهد البيولوجي سالك — لويس كان",
        "جامعة يال — بول رودلف"
      ],
      answer: 0,
      explanation: "قصر العدل في شانديجار بالهند (1951) للوكوربوزييه — يعكس رموز الوحشية الجديدة."
    },
    {
      sectionTitle: "مجموعة الأرشيجرام",
      question: "ما اسم هذا المشروع ومن صممه؟",
      image: "assets/images/p24_plugin_city_full.png",
      isUnderlinedTopic: true,
      options: [
        "Plug-in City — بيتر كوك (1964)",
        "Drive-in House — مايكل ويب",
        "المدينة المتحركة Walking City — رون هيرون",
        "أركوسانتي — باولو سوليري"
      ],
      answer: 0,
      explanation: "Plug-in City لبيتر كوك عام 1964 — المدينة ذات النمو الذاتي والوحدات الموديولية المنزلقة."
    },
    {
      sectionTitle: "مجموعة الميتابوليزم",
      question: "تعرف على هذا المبنى ومعماريّه:",
      image: "assets/images/p34_img3_260.jpeg",
      isUnderlinedTopic: true,
      options: [
        "برج ناغاكين الكبسولي — كيشو كوروكاوا (طوكيو 1972)",
        "هابيتات 67 — موشيه صفدي",
        "الحضارة البحرية Marine City — كيكوتيك",
        "مبنى سيجرام — ميس فان دي روه"
      ],
      answer: 0,
      explanation: "برج ناغاكين الكبسولي بطوكيو (1972) لكيشو كوروكاوا — 140 كبسولة على برجين (11 و13 طابق)."
    }
  ];

  // DOM refs
  const sidebar = document.getElementById("sidebar");
  const sidebarNav = document.getElementById("sidebarNav");
  const viewContainer = document.getElementById("viewContainer");
  const searchInput = document.getElementById("searchInput");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  function applyTheme() {
    document.body.classList.toggle("dark", state.dark);
    document.body.classList.toggle("blind-captions", state.blindCaptions);
    document.body.classList.toggle("highlight-underlined", state.highlightUnderlined);
  }

  function updateProgress() {
    const total = DATA.sections.length;
    const done = DATA.sections.filter((s) => state.completed[s.id]).length;
    const pct = Math.round((done / total) * 100);
    progressText.textContent = `${done}/${total} (${pct}%)`;
    progressFill.style.width = `${pct}%`;
  }

  function renderSidebar() {
    const q = state.searchQuery.trim().toLowerCase();
    let html = "";
    for (const period of DATA.periods) {
      const secs = DATA.sections.filter((s) => {
        if (s.periodId !== period.id) return false;
        if (!q) return true;
        return (
          s.title.toLowerCase().includes(q) ||
          s.lecture.toLowerCase().includes(q) ||
          JSON.stringify(s.blocks).toLowerCase().includes(q)
        );
      });
      if (!secs.length) continue;
      html += `<div class="nav-period">${period.shortTitle}</div>`;
      for (const s of secs) {
        const active = state.mode === "lectures" && state.activeSectionId === s.id;
        const done = state.completed[s.id];
        html += `
          <button class="nav-item ${active ? "active" : ""}" data-sec="${s.id}">
            <span>${s.title}</span>
            ${done ? `<span class="nav-check">✔</span>` : ""}
          </button>`;
      }
    }
    sidebarNav.innerHTML = html || `<p style="padding:12px;color:var(--text-muted);font-size:0.85rem;">لا توجد نتائج مطابقة للبحث.</p>`;

    sidebarNav.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = "lectures";
        state.activeSectionId = btn.dataset.sec;
        syncModeTabs();
        renderSidebar();
        renderView();
        sidebar.classList.remove("open");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function syncModeTabs() {
    document.querySelectorAll(".mode-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.mode === state.mode);
    });
  }

  function renderRichItem(item) {
    if (typeof item === "string") return escapeHtml(item);
    let html = "";
    if (item.text) html += escapeHtml(item.text);
    if (item.highlight) {
      html += item.highlightUnderlined
        ? `<span class="underlined-topic">${escapeHtml(item.highlight)}</span><span class="exam-badge">تحته خط</span>`
        : `<strong>${escapeHtml(item.highlight)}</strong>`;
    }
    if (item.rest) html += escapeHtml(item.rest);
    if (item.highlight2) {
      html += item.highlight2Underlined
        ? `<span class="underlined-topic">${escapeHtml(item.highlight2)}</span><span class="exam-badge">تحته خط</span>`
        : `<strong>${escapeHtml(item.highlight2)}</strong>`;
    }
    if (item.rest2) html += escapeHtml(item.rest2);
    if (item.sub && item.sub.length) {
      html += `<ul class="verbatim-sublist">${item.sub.map((s) => `<li>${renderRichItem(s)}</li>`).join("")}</ul>`;
    }
    return html;
  }

  function renderBlock(b) {
    if (b.type === "heading") {
      const cls = b.underlined ? "underlined-topic" : "";
      const badge = b.underlined ? `<span class="exam-badge">مهم للامتحان (تحته خط)</span>` : "";
      return `<h2 class="sub-heading" style="font-size:1.25rem;color:var(--accent);"><span class="${cls}">${escapeHtml(b.text).replace(/\n/g, "<br>")}</span>${badge}</h2>`;
    }
    if (b.type === "subheading") {
      if (b.underlinedParts) {
        const p = b.underlinedParts;
        return `<h3 class="sub-heading">${escapeHtml(p.before)}<span class="underlined-topic">${escapeHtml(p.underlined)}</span>${escapeHtml(p.after)}<span class="exam-badge">تحته خط</span></h3>`;
      }
      const cls = b.underlined ? "underlined-topic" : "";
      const badge = b.underlined ? `<span class="exam-badge">تحته خط</span>` : "";
      return `<h3 class="sub-heading"><span class="${cls}">${escapeHtml(b.text)}</span>${badge}</h3>`;
    }
    if (b.type === "p") {
      return `<p class="verbatim-p">${escapeHtml(b.text)}</p>`;
    }
    if (b.type === "bullets") {
      return `<ul class="verbatim-list">${b.items.map((it) => `<li>${renderRichItem(it)}</li>`).join("")}</ul>`;
    }
    if (b.type === "numbered") {
      const startAttr = b.start ? ` start="${b.start}"` : "";
      return `<ol class="verbatim-list"${startAttr}>${b.items.map((it) => `<li>${renderRichItem(it)}</li>`).join("")}</ol>`;
    }
    if (b.type === "table") {
      const ths = b.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
      const trs = b.rows
        .map(
          (r) =>
            `<tr class="${r.highlightRed ? "red-highlight" : ""}">${r.cells
              .map((c) => `<td>${escapeHtml(c).replace(/\n/g, "<br>")}</td>`)
              .join("")}</tr>`
        )
        .join("");
      return `<div class="table-wrap"><table class="lecture-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
    }
    if (b.type === "figures") {
      const cards = b.items
        .map(
          (fig) => `
        <div class="figure-card ${b.wide ? "wide" : ""}" data-src="${fig.src}" data-cap="${escapeHtml(fig.caption)}">
          <img src="${fig.src}" alt="${escapeHtml(fig.caption)}" loading="lazy" />
          <div class="figure-caption">${escapeHtml(fig.caption)}</div>
        </div>`
        )
        .join("");
      return `<div class="figures-grid">${cards}</div>`;
    }
    return "";
  }

  function renderQuizItems(questions, prefix) {
    return questions
      .map((q, idx) => {
        const key = `${prefix}_${idx}`;
        const chosen = state.quizAnswers[key];
        const answered = chosen !== undefined;
        return `
          <div class="q-item">
            ${q.isUnderlinedTopic ? `<div class="q-tag">⭐ سؤال على عنوان تحته خط (محتمل في الامتحان)</div>` : ""}
            ${q.sectionTitle ? `<div class="q-tag" style="background:var(--blue-soft);color:var(--blue);border-color:transparent;">${escapeHtml(q.sectionTitle)}</div>` : ""}
            <div class="q-text">${idx + 1}. ${escapeHtml(q.question)}</div>
            ${q.image ? `<img class="q-img" src="${q.image}" alt="صورة السؤال" />` : ""}
            <div class="q-options">
              ${q.options
                .map((opt, oi) => {
                  let cls = "q-opt";
                  if (answered) {
                    if (oi === q.answer) cls += " correct";
                    else if (oi === chosen) cls += " wrong";
                  }
                  return `<button class="${cls}" data-qkey="${key}" data-oi="${oi}" ${answered ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
                })
                .join("")}
            </div>
            ${answered ? `<div class="q-feedback"><strong>الشرح:</strong> ${escapeHtml(q.explanation)}</div>` : ""}
          </div>
        `;
      })
      .join("");
  }

  function bindQuizAndLightbox() {
    viewContainer.querySelectorAll(".q-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.qkey;
        const oi = Number(btn.dataset.oi);
        state.quizAnswers[key] = oi;
        renderView();
      });
    });

    viewContainer.querySelectorAll(".figure-card").forEach((card) => {
      card.addEventListener("click", () => {
        lightboxImg.src = card.dataset.src;
        lightboxCaption.textContent = card.dataset.cap;
        lightbox.classList.remove("hidden");
      });
    });
  }

  function renderLectureView() {
    const idx = DATA.sections.findIndex((s) => s.id === state.activeSectionId);
    const sec = DATA.sections[idx] || DATA.sections[0];
    const period = DATA.periods.find((p) => p.id === sec.periodId);
    const isDone = !!state.completed[sec.id];

    const prevSec = idx > 0 ? DATA.sections[idx - 1] : null;
    const nextSec = idx < DATA.sections.length - 1 ? DATA.sections[idx + 1] : null;

    let html = `
      <article class="section-card">
        <div class="section-header">
          <div>
            <span class="period-tag">${escapeHtml(period.shortTitle)} • ${escapeHtml(sec.lecture)}</span>
            <h2 class="section-title">${escapeHtml(sec.title)}</h2>
          </div>
          <button id="markDoneBtn" class="mark-done-btn ${isDone ? "done" : ""}">
            ${isDone ? "✔ تمت المذاكرة" : "تحديد كمُذاكَر"}
          </button>
        </div>

        <div class="section-body">
          ${sec.blocks.map(renderBlock).join("")}
        </div>

        ${
          sec.quiz && sec.quiz.length
            ? `<section class="quiz-box">
                <h3>📝 اختبر نفسك على هذا القسم</h3>
                ${renderQuizItems(sec.quiz, sec.id)}
              </section>`
            : ""
        }
      </article>

      <div class="nav-footer">
        ${prevSec ? `<button class="nav-page-btn" data-jump="${prevSec.id}">→ السابق: ${escapeHtml(prevSec.title)}</button>` : `<span></span>`}
        ${nextSec ? `<button class="nav-page-btn" data-jump="${nextSec.id}">التالي: ${escapeHtml(nextSec.title)} ←</button>` : `<span></span>`}
      </div>
    `;

    viewContainer.innerHTML = html;

    document.getElementById("markDoneBtn").addEventListener("click", () => {
      state.completed[sec.id] = !state.completed[sec.id];
      localStorage.setItem("arc331_completed", JSON.stringify(state.completed));
      updateProgress();
      renderSidebar();
      renderView();
    });

    viewContainer.querySelectorAll("[data-jump]").forEach((b) => {
      b.addEventListener("click", () => {
        state.activeSectionId = b.dataset.jump;
        renderSidebar();
        renderView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    bindQuizAndLightbox();
  }

  function collectUnderlinedTopics() {
    const list = [];
    for (const sec of DATA.sections) {
      for (const b of sec.blocks) {
        if ((b.type === "heading" || b.type === "subheading") && b.underlined) {
          list.push({ text: b.text, secId: sec.id, secTitle: sec.title, lecture: sec.lecture });
        }
        if (b.underlinedParts) {
          list.push({ text: b.underlinedParts.underlined, secId: sec.id, secTitle: sec.title, lecture: sec.lecture });
        }
        if (b.items) {
          for (const it of b.items) {
            if (typeof it === "object") {
              if (it.highlightUnderlined && it.highlight) {
                list.push({ text: it.highlight, secId: sec.id, secTitle: sec.title, lecture: sec.lecture });
              }
              if (it.highlight2Underlined && it.highlight2) {
                list.push({ text: it.highlight2, secId: sec.id, secTitle: sec.title, lecture: sec.lecture });
              }
            }
          }
        }
      }
    }
    return list;
  }

  function renderUnderlinedView() {
    const items = collectUnderlinedTopics();
    let html = `
      <div class="section-card">
        <div class="section-header">
          <div>
            <span class="period-tag">توجيه د. دينا سامي</span>
            <h2 class="section-title">⭐ العناوين والمصطلحات اللي تحتها خط (محتملة في الامتحان)</h2>
          </div>
        </div>
        <p style="color:var(--text-muted);margin-top:0;">
          دي كل العناوين والمصطلحات اللي الدكتورة حاطة تحتها خط في ملف الامتحان (${items.length} موضوع). اضغط على أي عنوان للانتقال مباشرة للشرح الكامل والصور الخاصة به.
        </p>
        ${items
          .map(
            (it, i) => `
          <div class="underlined-card">
            <div>
              <div style="font-weight:700;font-size:1rem;">${i + 1}. <span class="underlined-topic">${escapeHtml(it.text)}</span></div>
              <div class="underlined-card-meta">${escapeHtml(it.secTitle)} • ${escapeHtml(it.lecture)}</div>
            </div>
            <button class="go-btn" data-sec="${it.secId}">عرض الشرح ←</button>
          </div>`
          )
          .join("")}
      </div>
    `;
    viewContainer.innerHTML = html;

    viewContainer.querySelectorAll(".go-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.mode = "lectures";
        state.activeSectionId = b.dataset.sec;
        syncModeTabs();
        renderSidebar();
        renderView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function renderQuizBankView() {
    const allSectionQs = [];
    for (const sec of DATA.sections) {
      for (const q of sec.quiz || []) {
        allSectionQs.push({ ...q, sectionTitle: sec.title });
      }
    }
    const allQs = [...allSectionQs, ...EXTRA_IMAGE_QUESTIONS];

    let filtered = allQs;
    if (state.quizFilter === "underlined") {
      filtered = allQs.filter((q) => q.isUnderlinedTopic);
    } else if (state.quizFilter === "images") {
      filtered = allQs.filter((q) => !!q.image);
    }

    const prefix = `bank_${state.quizFilter}`;
    let answeredCount = 0;
    let correctCount = 0;
    filtered.forEach((q, idx) => {
      const a = state.quizAnswers[`${prefix}_${idx}`];
      if (a !== undefined) {
        answeredCount++;
        if (a === q.answer) correctCount++;
      }
    });

    let html = `
      <div class="section-card">
        <div class="section-header">
          <div>
            <span class="period-tag">مراجعة تفاعلية</span>
            <h2 class="section-title">📝 بنك الأسئلة والامتحان التفاعلي</h2>
          </div>
          <button id="resetQuizBtn" class="mark-done-btn">🔄 إعادة الاختبار</button>
        </div>

        <div class="filter-bar">
          <button class="filter-btn ${state.quizFilter === "underlined" ? "active" : ""}" data-qf="underlined">⭐ أسئلة العناوين اللي تحتها خط فقط (${allQs.filter((q) => q.isUnderlinedTopic).length})</button>
          <button class="filter-btn ${state.quizFilter === "all" ? "active" : ""}" data-qf="all">📚 المنهج كله (${allQs.length})</button>
          <button class="filter-btn ${state.quizFilter === "images" ? "active" : ""}" data-qf="images">🖼️ اختبار التعرف على الصور والاسكتشات (${allQs.filter((q) => !!q.image).length})</button>
        </div>

        <div style="margin-bottom:16px;padding:10px 14px;background:var(--surface-2);border-radius:10px;font-weight:700;">
          النتيجة الحالية: ${correctCount} / ${filtered.length} (تمت الإجابة على ${answeredCount} سؤال)
        </div>

        ${renderQuizItems(filtered, prefix)}
      </div>
    `;

    viewContainer.innerHTML = html;

    viewContainer.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizFilter = btn.dataset.qf;
        renderView();
      });
    });

    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      Object.keys(state.quizAnswers).forEach((k) => {
        if (k.startsWith(prefix)) delete state.quizAnswers[k];
      });
      renderView();
    });

    bindQuizAndLightbox();
  }

  function renderView() {
    if (state.mode === "lectures") renderLectureView();
    else if (state.mode === "underlined") renderUnderlinedView();
    else renderQuizBankView();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Event Listeners
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.mode = tab.dataset.mode;
      syncModeTabs();
      renderSidebar();
      renderView();
    });
  });

  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderSidebar();
  });

  const toggleDark = () => {
    state.dark = !state.dark;
    localStorage.setItem("arc331_dark", state.dark ? "1" : "0");
    applyTheme();
  };
  document.getElementById("themeToggle").addEventListener("click", toggleDark);
  document.getElementById("themeToggleMobile").addEventListener("click", toggleDark);

  const blindBtn = document.getElementById("blindCaptionsBtn");
  blindBtn.addEventListener("click", () => {
    state.blindCaptions = !state.blindCaptions;
    blindBtn.classList.toggle("active", state.blindCaptions);
    applyTheme();
  });

  document.getElementById("highlightUnderlinedToggle").addEventListener("change", (e) => {
    state.highlightUnderlined = e.target.checked;
    applyTheme();
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  document.getElementById("lightboxClose").addEventListener("click", () => {
    lightbox.classList.add("hidden");
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.add("hidden");
  });

  // Init
  applyTheme();
  updateProgress();
  renderSidebar();
  renderView();
})();
