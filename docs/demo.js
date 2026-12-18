(() => {
  const AUTH_KEY = "kt-demo-authenticated";
  const RECORDS_KEY = "kt-demo-records";
  const LANGUAGE_KEY = "kt-demo-language";
  const state = { language: localStorage.getItem(LANGUAGE_KEY) || "en", records: [], historyRecords: [], historyMemberCode: "" };

  const translations = {
    en: {
      demoOnly: "DEMO ONLY", demoLogin: "Demo login", demoLoginTitle: "Demo login", demoLoginDescription: "This is a visual demonstration. It does not connect to the real database or production login.", demoCredentials: "Demo credentials", username: "Username", password: "Password", signIn: "Sign in to demo", backWebsite: "Back to website", loginError: "Use username demo and password demo123.", portalTitle: "Demo AdminPortal", portalDescription: "Sample shareholder records stored only in this browser.", signOut: "Sign out", reset: "Reset demo data", demoNotice: "DEMO MODE: changes are saved in this browser only and are not real shareholder data.", financialPeriod: "Financial period", addRecord: "Add record", memberCode: "Member code", name: "Name", branch: "Branch", totalAmount: "Total amount", totalCapital: "Total capital", calculationCapital: "Weekly profit calculation capital", calculatedPercentage: "Calculated percentage", updatedRevenue: "Updated revenue", totalRevenue: "Total revenue", profitPayment: "Profit payment", profitBalance: "Profit balance", actions: "Actions", exportRecords: "Export Excel", exportHistory: "Export Excel", history: "History", edit: "Edit", delete: "Delete", save: "Save record", cancel: "Cancel", close: "Close", recordEditor: "Record editor", historyTitle: "Member history", historyDescription: "All sample periods for this member.", generatedCode: "Generated automatically", readOnly: "Cannot be changed during editing", noRecords: "No records for this period.", recordAdded: "Demo record added.", recordUpdated: "Demo record updated.", recordDeleted: "Demo record deleted.", deleteConfirm: "Delete this demo record?", nameRequired: "Name is required.", branchRequired: "Branch is required.", periodRequired: "Financial period is required.", periodFormat: "Use YYYY-MM format, for example 2026-04.", duplicatePeriod: "This member already has a record for that period."
    },
    my: {
      demoOnly: "စမ်းသပ်ပြသရန်သာ", demoLogin: "စမ်းသပ်ဝင်ရောက်ရန်", demoLoginTitle: "စမ်းသပ်ဝင်ရောက်ရန်", demoLoginDescription: "ဤစာမျက်နှာသည် UI စမ်းသပ်ပြသရန်သာ ဖြစ်ပါသည်။ အမှန်တကယ် ဒေတာဘေ့စ် သို့မဟုတ် ထုတ်လုပ်ရေး Login နှင့် ချိတ်ဆက်ထားခြင်း မရှိပါ။", demoCredentials: "စမ်းသပ်အကောင့်", username: "အသုံးပြုသူအမည်", password: "စကားဝှက်", signIn: "စမ်းသပ်ဝင်ရောက်ရန်", backWebsite: "ဝဘ်ဆိုဒ်သို့ပြန်ရန်", loginError: "Username demo နှင့် password demo123 ကို အသုံးပြုပါ။", portalTitle: "စမ်းသပ် AdminPortal", portalDescription: "ဤဘရောက်ဇာထဲတွင်သာ သိမ်းထားသော နမူနာရှယ်ယာရှင်မှတ်တမ်းများ။", signOut: "ထွက်ရန်", reset: "စမ်းသပ်ဒေတာပြန်စရန်", demoNotice: "စမ်းသပ်မုဒ်: ပြောင်းလဲမှုများကို ဤဘရောက်ဇာထဲတွင်သာ သိမ်းဆည်းပြီး အမှန်တကယ်ရှယ်ယာရှင်ဒေတာ မဟုတ်ပါ။", financialPeriod: "ဘဏ္ဍာရေးကာလ", addRecord: "မှတ်တမ်းထည့်ရန်", memberCode: "အဖွဲ့ဝင်ကုဒ်", name: "အမည်", branch: "ဌာနခွဲ", totalAmount: "စုစုပေါင်းငွေရင်း", totalCapital: "စုစုပေါင်းငွေရင်း", calculationCapital: "အမြတ်တွက်ချက်ငွေရင်း", calculatedPercentage: "တွက်ချက်ရာခိုင်နှုန်း", updatedRevenue: "ပြင်ဆင်ပြီးဝင်ငွေ", totalRevenue: "ဝင်ငွေစုစုပေါင်း", profitPayment: "အမြတ်ပေးငွေ", profitBalance: "အမြတ်လက်ကျန်", actions: "လုပ်ဆောင်ချက်များ", exportRecords: "Excel ထုတ်ယူရန်", exportHistory: "မှတ်တမ်း Excel ထုတ်ယူရန်", history: "မှတ်တမ်း", edit: "ပြင်ရန်", delete: "ဖျက်ရန်", save: "မှတ်တမ်းသိမ်းရန်", cancel: "ပယ်ဖျက်ရန်", close: "ပိတ်ရန်", recordEditor: "မှတ်တမ်းပြင်ဆင်ရန်", historyTitle: "အဖွဲ့ဝင်မှတ်တမ်း", historyDescription: "ဤအဖွဲ့ဝင်၏ နမူနာကာလများ။", generatedCode: "အလိုအလျောက်ထုတ်ပေးသည်", readOnly: "ပြင်ဆင်၍မရပါ", noRecords: "ဤကာလအတွက် မှတ်တမ်းမရှိပါ။", recordAdded: "စမ်းသပ်မှတ်တမ်း ထည့်ပြီးပါပြီ။", recordUpdated: "စမ်းသပ်မှတ်တမ်း ပြင်ပြီးပါပြီ။", recordDeleted: "စမ်းသပ်မှတ်တမ်း ဖျက်ပြီးပါပြီ။", deleteConfirm: "ဤစမ်းသပ်မှတ်တမ်းကို ဖျက်မည်လား။", nameRequired: "အမည်လိုအပ်ပါသည်။", branchRequired: "ဌာနခွဲလိုအပ်ပါသည်။", periodRequired: "ဘဏ္ဍာရေးကာလလိုအပ်ပါသည်။", periodFormat: "YYYY-MM ပုံစံအသုံးပြုပါ၊ ဥပမာ 2026-04။", duplicatePeriod: "ဤအဖွဲ့ဝင်အတွက် ထိုကာလမှတ်တမ်း ရှိပြီးသားဖြစ်ပါသည်။" }
  };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const t = (key) => translations[state.language]?.[key] || translations.en[key] || key;

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));
  }

  function applyLanguage() {
    document.documentElement.lang = state.language === "my" ? "my" : "en";
    $$('[data-demo-i18n]').forEach((element) => { element.textContent = t(element.dataset.demoI18n); });
    $$('[data-demo-placeholder]').forEach((element) => { element.placeholder = t(element.dataset.demoPlaceholder); });
    $$('[data-demo-language]').forEach((button) => button.classList.toggle("active", button.dataset.demoLanguage === state.language));
  }

  function setLanguage(language) {
    state.language = language === "my" ? "my" : "en";
    localStorage.setItem(LANGUAGE_KEY, state.language);
    applyLanguage();
    if (document.body.dataset.demoPage === "admin") renderAdmin();
  }

  function seedRecords() {
    return [
      { id: "example-april", memberCode: "Example-001", name: "Example Member", branch: "Mandalay", financialYear: "2026-04", totalAmount: 100000, updatedRevenueAmount: 50000, totalRevenue: 50000, calculatedPercentage: 15 },
      { id: "example-october", memberCode: "Example-001", name: "Example Member", branch: "Mandalay", financialYear: "2026-10", totalAmount: 100000, updatedRevenueAmount: 80000, totalRevenue: 80000, calculatedPercentage: 15 },
      { id: "kt-demo", memberCode: "KT-0001", name: "Demo Member", branch: "Yangon", financialYear: "2026-10", totalAmount: 75000, updatedRevenueAmount: 42000, totalRevenue: 42000, calculatedPercentage: 15 }
    ];
  }

  function readRecords() {
    try {
      const saved = JSON.parse(localStorage.getItem(RECORDS_KEY) || "null");
      const records = Array.isArray(saved) ? saved : seedRecords();
      return records.map((record) => ({
        ...record,
        totalRevenue: record.totalRevenue ?? record.updatedRevenueAmount ?? 0,
        calculatedPercentage: record.calculatedPercentage ?? 15
      }));
    } catch {
      return seedRecords();
    }
  }

  function writeRecords() { localStorage.setItem(RECORDS_KEY, JSON.stringify(state.records)); }

  function nextMemberCode() {
    const highest = state.records.reduce((max, record) => {
      const match = /^KT-(\d+)$/i.exec(record.memberCode || "");
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0);
    return `KT-${String(highest + 1).padStart(4, "0")}`;
  }

  function formatMoney(value) { return Number(value || 0).toLocaleString("en-US"); }

  function downloadExcel(fileName, headers, rows, sheetName) {
    if (window.XLSX) {
      const worksheet = window.XLSX.utils.aoa_to_sheet([headers, ...rows]);
      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(workbook, worksheet, sheetName.slice(0, 31));
      window.XLSX.writeFile(workbook, fileName);
      return;
    }

    const tableRows = [headers, ...rows]
      .map((row) => `<tr>${row.map((value) => `<td>${escapeHtml(value)}</td>`).join("")}</tr>`)
      .join("");
    const fallback = `<!doctype html><html><head><meta charset="utf-8"></head><body><table>${tableRows}</table></body></html>`;
    const url = URL.createObjectURL(new Blob([fallback], { type: "application/vnd.ms-excel" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName.replace(/\.xlsx$/i, ".xls");
    link.click();
    URL.revokeObjectURL(url);
  }

  function setStatus(message, success = false) { const element = $("#demo-status"); if (!element) return; element.textContent = message || ""; element.classList.toggle("success", success); }
  function openDialog(dialog) { if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", ""); }
  function closeDialog(dialog) { if (typeof dialog.close === "function") dialog.close(); else dialog.removeAttribute("open"); }

  function setupLogin() {
    const form = $("#demo-login-form");
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const username = $("#demo-username").value.trim().toLowerCase();
      const password = $("#demo-password").value;
      if (username !== "demo" || password !== "demo123") {
        const error = $("#demo-login-error");
        error.textContent = t("loginError");
        error.hidden = false;
        return;
      }
      localStorage.setItem(AUTH_KEY, "true");
      window.location.href = "AdminPortal.html";
    });
  }

  function refreshPeriodFilter() {
    const filter = $("#demo-period-filter");
    const periods = [...new Set(state.records.map((record) => record.financialYear).filter(Boolean))].sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
    const selected = periods.includes(filter.value) ? filter.value : periods[0] || "";
    filter.innerHTML = periods.map((period) => `<option value="${escapeHtml(period)}">${escapeHtml(period)}</option>`).join("");
    filter.value = selected;
  }

  function renderAdmin() {
    const table = $("#demo-records-table");
    if (!table) return;
    refreshPeriodFilter();
    const selectedPeriod = $("#demo-period-filter").value;
    const records = state.records.filter((record) => record.financialYear === selectedPeriod);
    table.innerHTML = records.map((record) => `<tr><td>${escapeHtml(record.memberCode)}</td><td>${escapeHtml(record.name)}</td><td>${escapeHtml(record.branch)}</td><td>${escapeHtml(record.financialYear)}</td><td>${formatMoney(record.totalAmount)}</td><td>${formatMoney(record.updatedRevenueAmount)}</td><td>${formatMoney(record.totalAmount)}</td><td>${formatMoney(record.totalRevenue)}</td><td><div class="demo-actions"><button class="demo-icon-button" type="button" data-demo-action="history" data-demo-id="${escapeHtml(record.id)}" title="${t("history")}">◷</button><button class="demo-icon-button" type="button" data-demo-action="edit" data-demo-id="${escapeHtml(record.id)}" title="${t("edit")}">✎</button><button class="demo-icon-button" type="button" data-demo-action="delete" data-demo-id="${escapeHtml(record.id)}" title="${t("delete")}">🗑</button></div></td></tr>`).join("") || `<tr><td class="demo-empty" colspan="9">${escapeHtml(t("noRecords"))}</td></tr>`;
  }

  function openEditor(record = null) {
    const dialog = $("#demo-record-dialog");
    $("#demo-record-id").value = record?.id || "";
    $("#demo-member-code").value = record?.memberCode || nextMemberCode();
    $("#demo-member-code").readOnly = true;
    $("#demo-member-code-hint").textContent = record ? t("readOnly") : t("generatedCode");
    $("#demo-name").value = record?.name || "";
    $("#demo-name").readOnly = Boolean(record);
    $("#demo-branch").value = record?.branch || "";
    $("#demo-period").value = record?.financialYear || "2026-10";
    $("#demo-total").value = record?.totalAmount ?? 0;
    $("#demo-updated").value = record?.updatedRevenueAmount ?? 0;
    $("#demo-revenue").value = record?.totalRevenue ?? 0;
    $("#demo-editor-title").textContent = t("recordEditor");
    $("#demo-editor-error").textContent = "";
    openDialog(dialog);
  }

  function openHistory(memberCode) {
    const records = state.records.filter((record) => record.memberCode === memberCode).sort((a, b) => b.financialYear.localeCompare(a.financialYear, undefined, { numeric: true }));
    state.historyRecords = records;
    state.historyMemberCode = memberCode;
    $("#demo-history-title").textContent = `${t("historyTitle")}: ${memberCode}`;
    $("#demo-history-table").innerHTML = records.map((record) => `<tr><td>${escapeHtml(record.financialYear)}</td><td>${formatMoney(record.totalAmount)}</td><td>${formatMoney(record.totalAmount)}</td><td>${formatMoney(record.calculatedPercentage ?? 15)}%</td><td>${formatMoney(record.updatedRevenueAmount)}</td><td>${formatMoney(record.totalRevenue)}</td></tr>`).join("") || `<tr><td class="demo-empty" colspan="6">${escapeHtml(t("noRecords"))}</td></tr>`;
    openDialog($("#demo-history-dialog"));
  }

  function exportRecords() {
    const selectedPeriod = $("#demo-period-filter").value;
    const records = state.records.filter((record) => record.financialYear === selectedPeriod);
    const headers = [t("memberCode"), t("name"), t("branch"), t("financialPeriod"), t("totalCapital"), t("profitPayment"), t("calculationCapital"), t("profitBalance")];
    const rows = records.map((record) => [
      record.memberCode,
      record.name,
      record.branch,
      record.financialYear,
      record.totalAmount,
      record.updatedRevenueAmount,
      record.totalAmount,
      record.totalRevenue
    ]);
    downloadExcel(`demo-records-${selectedPeriod || "selected-period"}.xlsx`, headers, rows, "Records");
  }

  function exportHistory() {
    const headers = [t("financialPeriod"), t("totalCapital"), t("calculationCapital"), t("calculatedPercentage"), t("profitPayment"), t("profitBalance")];
    const rows = state.historyRecords.map((record) => [
      record.financialYear,
      record.totalAmount,
      record.totalAmount,
      `${record.calculatedPercentage ?? 15}%`,
      record.updatedRevenueAmount,
      record.totalRevenue
    ]);
    downloadExcel(`demo-history-${state.historyMemberCode || "member"}.xlsx`, headers, rows, "History");
  }

  function saveRecord(event) {
    event.preventDefault();
    const id = $("#demo-record-id").value;
    const existing = state.records.find((record) => record.id === id);
    const memberCode = existing?.memberCode || $("#demo-member-code").value;
    const name = existing?.name || $("#demo-name").value.trim();
    const branch = $("#demo-branch").value.trim();
    const financialYear = $("#demo-period").value.trim();
    const error = $("#demo-editor-error");
    if (!name) { error.textContent = t("nameRequired"); return; }
    if (!branch) { error.textContent = t("branchRequired"); return; }
    if (!financialYear) { error.textContent = t("periodRequired"); return; }
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(financialYear)) { error.textContent = t("periodFormat"); return; }
    if (state.records.some((record) => record.id !== id && record.memberCode === memberCode && record.financialYear === financialYear)) { error.textContent = t("duplicatePeriod"); return; }
    const values = { memberCode, name, branch, financialYear, totalAmount: Number($("#demo-total").value || 0), updatedRevenueAmount: Number($("#demo-updated").value || 0), totalRevenue: Number($("#demo-revenue").value || 0) };
    if (existing) Object.assign(existing, values); else state.records.push({ id: `demo-${Date.now()}`, ...values });
    writeRecords();
    closeDialog($("#demo-record-dialog"));
    setStatus(t(existing ? "recordUpdated" : "recordAdded"), true);
    renderAdmin();
  }

  function setupAdmin() {
    if (localStorage.getItem(AUTH_KEY) !== "true") { window.location.replace("login.html"); return; }
    state.records = readRecords();
    writeRecords();
    renderAdmin();
    $("#demo-period-filter").addEventListener("change", renderAdmin);
    $("#demo-export-records").addEventListener("click", exportRecords);
    $("#demo-export-history").addEventListener("click", exportHistory);
    $("#demo-add-record").addEventListener("click", () => openEditor());
    $("#demo-record-form").addEventListener("submit", saveRecord);
    $("#demo-sign-out").addEventListener("click", () => { localStorage.removeItem(AUTH_KEY); window.location.href = "login.html"; });
    $("#demo-reset").addEventListener("click", () => { state.records = seedRecords(); writeRecords(); renderAdmin(); setStatus(t("recordAdded"), true); });
    $("#demo-record-cancel").addEventListener("click", () => closeDialog($("#demo-record-dialog")));
    $("#demo-record-close").addEventListener("click", () => closeDialog($("#demo-record-dialog")));
    $("#demo-history-close").addEventListener("click", () => closeDialog($("#demo-history-dialog")));
    $("#demo-history-cancel").addEventListener("click", () => closeDialog($("#demo-history-dialog")));
    $("#demo-records-table").addEventListener("click", (event) => {
      const button = event.target.closest("[data-demo-action]");
      if (!button) return;
      const record = state.records.find((item) => item.id === button.dataset.demoId);
      if (!record) return;
      if (button.dataset.demoAction === "history") openHistory(record.memberCode);
      if (button.dataset.demoAction === "edit") openEditor(record);
      if (button.dataset.demoAction === "delete" && window.confirm(t("deleteConfirm"))) { state.records = state.records.filter((item) => item.id !== record.id); writeRecords(); renderAdmin(); setStatus(t("recordDeleted"), true); }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage();
    $$('[data-demo-language]').forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.demoLanguage)));
    if (document.body.dataset.demoPage === "login") setupLogin();
    if (document.body.dataset.demoPage === "admin") setupAdmin();
  });
})();
