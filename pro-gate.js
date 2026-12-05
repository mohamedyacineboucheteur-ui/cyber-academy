(function () {
  const FREE_LIMIT = 20;
  const STORAGE_UNLOCKED = "dz_cyber_pro_unlocked";
  const STORAGE_CODE = "dz_cyber_pro_code";

  // ضع هنا أكواد التفعيل الخاصة بك (أحرف كبيرة بدون مسافات زائدة)
  const VALID_CODES = [
    "DZCYBER-2026-001",
    "DZCYBER-2026-002",
    "DZCYBER-2026-003",
    "DZCYBER-2026-004",
    "DZCYBER-2026-005"
  ];

  // بيانات الدفع والتواصل الخاصة بك
  const PAYMENT_INFO = {
    priceText: "اشتراك واحد يفتح العناصر (21 إلى 100) في جميع البنوك العشرة",
    baridiMobOrCcp: "00799999002994808179",
    contactPhone: "0658900112",
    telegramLink: "https://t.me/CYBERACDEMY"
  };

  function isUnlocked() {
    return localStorage.getItem(STORAGE_UNLOCKED) === "true";
  }

  function unlockWithCode(rawCode) {
    const code = (rawCode || "").trim().toUpperCase();
    if (VALID_CODES.includes(code)) {
      localStorage.setItem(STORAGE_UNLOCKED, "true");
      localStorage.setItem(STORAGE_CODE, code);
      return true;
    }
    return false;
  }

  function createModalIfNeeded() {
    if (document.getElementById("proGateModal")) return;

    const style = document.createElement("style");
    style.textContent = `
      .pro-locked-card {
        position: relative;
        border: 1.5px dashed #0b4fa2 !important;
        background: #f0f6fc !important;
        cursor: pointer !important;
      }
      .pro-lock-banner {
        margin-top: 10px;
        padding: 10px 14px;
        border-radius: 8px;
        background: #0b4fa2;
        color: #ffffff;
        font-weight: 700;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }
      .pro-lock-banner span {
        background: rgba(255,255,255,0.16);
        padding: 4px 10px;
        border-radius: 6px;
        font-size: 0.85rem;
      }
      #proGateModal {
        display: none;
        position: fixed;
        inset: 0;
        background: rgba(8, 36, 71, 0.72);
        z-index: 99999;
        align-items: center;
        justify-content: center;
        padding: 16px;
        font-family: 'Cairo', sans-serif;
      }
      #proGateModal.open {
        display: flex;
      }
      .pro-modal-box {
        background: #ffffff;
        color: #0f233c;
        max-width: 480px;
        width: 100%;
        border-radius: 14px;
        padding: 24px;
        box-shadow: 0 20px 50px rgba(0,0,0,0.25);
        border-top: 5px solid #0d8a6a;
        text-align: right;
      }
      .pro-modal-box h3 {
        margin: 0 0 8px;
        color: #0b4fa2;
        font-size: 1.35rem;
      }
      .pro-payment-box {
        background: #f4f7fb;
        border: 1px solid #d6e2ee;
        border-radius: 10px;
        padding: 12px 14px;
        margin: 12px 0;
        font-size: 0.95rem;
        line-height: 1.7;
      }
      .pro-modal-box input {
        width: 100%;
        padding: 10px 12px;
        border: 1.5px solid #b8cde0;
        border-radius: 8px;
        font-size: 1rem;
        margin: 8px 0 12px;
        box-sizing: border-box;
        font-family: 'Fira Code', monospace;
        text-transform: uppercase;
      }
      .pro-modal-actions {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }
      .pro-btn-unlock {
        flex: 1;
        background: #0d8a6a;
        color: #fff;
        border: none;
        padding: 10px 16px;
        border-radius: 8px;
        font-weight: 700;
        cursor: pointer;
        font-family: 'Cairo', sans-serif;
      }
      .pro-btn-close {
        background: #e9eff5;
        color: #0f233c;
        border: none;
        padding: 10px 16px;
        border-radius: 8px;
        font-weight: 700;
        cursor: pointer;
        font-family: 'Cairo', sans-serif;
      }
      .pro-feedback {
        margin-top: 8px;
        font-size: 0.9rem;
        font-weight: 700;
        min-height: 22px;
      }
      .pro-contact-links {
        margin-top: 12px;
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        font-size: 0.9rem;
      }
      .pro-contact-links a {
        color: #0b4fa2;
        font-weight: 700;
        text-decoration: none;
      }
    `;
    document.head.appendChild(style);

    const modal = document.createElement("div");
    modal.id = "proGateModal";
    modal.innerHTML = `
      <div class="pro-modal-box">
        <h3>🔒 فتح باقي الأسئلة والمصطلحات (من 21 إلى 100)</h3>
        <p style="margin:0;color:#4b627a;font-size:0.95rem;">
          أول <strong>20 عنصراً</strong> متاحة مجاناً في كل بنك. ${PAYMENT_INFO.priceText}.
        </p>
        <div class="pro-payment-box">
          <div><strong>طريقة الدفع (BaridiMob / CCP):</strong> ${PAYMENT_INFO.baridiMobOrCcp}</div>
          <div><strong>بعد الدفع:</strong> أرسل وصل التحويل على الرقم <strong>${PAYMENT_INFO.contactPhone}</strong> أو تيليجرام لاستلام كود التفعيل الخاص بك.</div>
        </div>
        <label for="proCodeInput" style="font-weight:700;font-size:0.95rem;">أدخل كود التفعيل:</label>
        <input type="text" id="proCodeInput" placeholder="مثال: DZCYBER-2026-001" />
        <div class="pro-modal-actions">
          <button type="button" class="pro-btn-unlock" id="proSubmitCodeBtn">تفعيل الاشتراك الآن</button>
          <button type="button" class="pro-btn-close" id="proCloseModalBtn">إغلاق</button>
        </div>
        <div class="pro-feedback" id="proFeedbackMsg"></div>
        <div class="pro-contact-links">
          <a href="${PAYMENT_INFO.telegramLink}" target="_blank">📲 التواصل عبر تيليجرام</a>
          <span>📞 هاتف/واتساب: ${PAYMENT_INFO.contactPhone}</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("proCloseModalBtn").addEventListener("click", closeProGateModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeProGateModal();
    });

    document.getElementById("proSubmitCodeBtn").addEventListener("click", function () {
      const input = document.getElementById("proCodeInput");
      const feedback = document.getElementById("proFeedbackMsg");
      if (unlockWithCode(input.value)) {
        feedback.style.color = "#0d8a6a";
        feedback.textContent = "✅ تم التفعيل بنجاح! سيتم فتح جميع البنوك الآن.";
        setTimeout(() => {
          closeProGateModal();
          applyGateToPage();
        }, 600);
      } else {
        feedback.style.color = "#c02626";
        feedback.textContent = "❌ كود التفعيل غير صحيح. تأكد من كتابته بشكل سليم.";
      }
    });
  }

  function openProGateModal() {
    createModalIfNeeded();
    document.getElementById("proFeedbackMsg").textContent = "";
    document.getElementById("proCodeInput").value = "";
    document.getElementById("proGateModal").classList.add("open");
  }

  function closeProGateModal() {
    const modal = document.getElementById("proGateModal");
    if (modal) modal.classList.remove("open");
  }

  // يبحث عن بطاقات الأسئلة/المصطلحات في صفحة البنك ويقفل ما بعد 20 إذا لم يتم التفعيل
  function applyGateToPage() {
    createModalIfNeeded();
    const unlocked = isUnlocked();

    // نبحث عن العناصر المتكررة داخل صفحة البنك (بطاقات أو صفوف أو عناصر تحمل رقماً)
    const candidates = Array.from(
      document.querySelectorAll(
        "[data-index], [data-id], .term-card, .question-card, .item-card, .card-item, .glossary-item, .qa-item, article"
      )
    ).filter((el) => !el.closest("#proGateModal") && !el.closest("header") && !el.closest("footer"));

    // إذا لم تتطابق المحددات السابقة، نبحث عن حاوية رئيسية بها عناصر متشابهة كثيرة
    let items = candidates;
    if (items.length < 21) {
      const containers = Array.from(document.querySelectorAll("main, section, .container, #app, #list, #cards, #questions"));
      for (const c of containers) {
        const children = Array.from(c.children).filter(
          (ch) => ch.tagName !== "HEADER" && ch.tagName !== "SCRIPT" && ch.tagName !== "STYLE"
        );
        if (children.length >= 21) {
          items = children;
          break;
        }
      }
    }

    items.forEach((item, idx) => {
      const itemNumber = idx + 1;
      const existingBanner = item.querySelector(".pro-lock-banner");

      if (unlocked || itemNumber <= FREE_LIMIT) {
        item.classList.remove("pro-locked-card");
        item.style.filter = "";
        item.style.userSelect = "";
        if (existingBanner) existingBanner.remove();
        // إظهار أي محتوى داخلي كان مخفياً
        Array.from(item.children).forEach((child) => {
          child.style.display = "";
        });
      } else {
        item.classList.add("pro-locked-card");
        // إخفاء تفاصيل السؤال/الإجابة للعناصر من 21 فما فوق وإبقاء بطاقة فتح الاشتراك
        Array.from(item.children).forEach((child) => {
          if (!child.classList.contains("pro-lock-banner")) {
            child.style.display = "none";
          }
        });

        if (!existingBanner) {
          const banner = document.createElement("div");
          banner.className = "pro-lock-banner";
          banner.innerHTML = `
            <div>🔒 العنصر رقم ${itemNumber} (محتوى مدفوع — متاح بعد أول 20 عنصراً)</div>
            <span>اضغط هنا لإدخال كود التفعيل</span>
          `;
          banner.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            openProGateModal();
          });
          item.appendChild(banner);
        }

        item.onclick = function (e) {
          e.preventDefault();
          e.stopPropagation();
          openProGateModal();
        };
      }
    });
  }

  window.DZCyberProGate = {
    openModal: openProGateModal,
    closeModal: closeProGateModal,
    refresh: applyGateToPage,
    isUnlocked: isUnlocked
  };

  document.addEventListener("DOMContentLoaded", function () {
    applyGateToPage();
    // مراقبة أي عناصر تُضاف ديناميكياً عبر JavaScript بعد تحميل الصفحة
    const observer = new MutationObserver(function () {
      applyGateToPage();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();
