const API = "";

const getToken = () => localStorage.getItem("token");
const getUser = () => {
  try { return JSON.parse(localStorage.getItem("user")); } catch { return null; }
};

async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(API + path, { ...options, headers });
  let data = null;
  if (res.status !== 204) {
    try { data = await res.json(); } catch { data = null; }
  }
  if (res.status === 401 && token) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    location.href = "login.html";
    throw new Error("Session expired. Please log in again.");
  }
  if (!res.ok) throw new Error((data && data.message) || "Something went wrong");
  return data;
}

function toast(message, type = "info") {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.className = `show ${type}`;
  clearTimeout(el._t);
  el._t = setTimeout(() => (el.className = ""), 3000);
}

function esc(str) {
  const d = document.createElement("div");
  d.textContent = str == null ? "" : String(str);
  return d.innerHTML;
}

function fmtDate(d) {
  return new Date(d).toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" });
}

function renderNav(active) {
  const user = getUser();
  const link = (href, label, key) =>
    `<a href="${href}" class="${active === key ? "active" : ""}">${label}</a>`;

  let html = `<div class="nav">
        <a class="brand" href="index.html">
      <span class="logo" style="color:#fff">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
      </span>
      <b style="font-weight:800;color:#0f172a">Find<span>It</span></b>
    </a>
    <div class="links">
      ${link("index.html", "Browse", "home")}
      ${link("report.html", "Report Item", "report")}
      ${user && user.role === "admin" ? link("admin.html", "Admin", "admin") : ""}
      ${
        user
          ? `<span class="user">Hi, ${esc(user.name)}</span><a href="#" id="logoutBtn">Logout</a>`
          : link("login.html", "Login", "login")
      }
    </div>
  </div>`;

  const header = document.getElementById("site-header");
  header.className = "site";
  header.innerHTML = html;

  const out = document.getElementById("logoutBtn");
  if (out) {
    out.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      location.href = "index.html";
    });
  }
}

async function loadCategoryOptions(selectEl, firstLabel) {
  const cats = await api("/categories");
  selectEl.innerHTML = firstLabel ? `<option value="">${firstLabel}</option>` : "";
  cats.forEach((c) => {
    const o = document.createElement("option");
    o.value = c.name;
    o.textContent = c.name.charAt(0).toUpperCase() + c.name.slice(1);
    selectEl.appendChild(o);
  });
}