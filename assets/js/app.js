const appState = {
  currentRole: "creator",
  currentModule: "home",
  currentMode: "list",
  selectedRecordId: null,
  pendingAction: null,
  selectedApprover: null,
  formModule: "sop",
  formData: {},
  roles: [
    { id: "creator", label: "Creator", description: "Create, edit, submit, and track owned content." },
    { id: "reviewer", label: "Reviewer", description: "Review assigned SOP and Process submissions." },
    { id: "approver", label: "Approver", description: "Approve or reject items in the approver queue." },
    { id: "endUser", label: "End User", description: "View published content across all hubs." },
    { id: "admin", label: "Admin", description: "Manage admin access and user matrix entries." }
  ],
  user: {
    name: "Varshini V",
    email: "varshini@elc.com",
    regions: ["COE", "APAC"],
    roles: ["creator", "reviewer", "approver", "endUser", "admin"]
  }
};

const catalogs = {
  regions: {
    COE: { markets: { India: ["MDM", "Support"], Singapore: ["Operations", "Training"] } },
    APAC: { markets: { Japan: ["Retail", "Compliance"], Korea: ["Marketing", "Support"] } },
    EMEA: { markets: { UK: ["Retail", "MDM"], Germany: ["Operations", "Legal"] } }
  },
  statuses: ["Draft", "Pending Review", "Pending Approval", "Published", "Sent Back", "Rejected", "Resubmitted"],
  approvers: [
    { id: "apr1", name: "Rakesh Kumar", email: "rakesh.k@elc.com" },
    { id: "apr2", name: "Nisha Patel", email: "nisha.p@elc.com" },
    { id: "apr3", name: "David Roy", email: "david.r@elc.com" }
  ]
};

const moduleMeta = {
  home: { label: "Overview", icon: "bi-grid-1x2-fill" },
  sop: { label: "DTP / SOP Hub", icon: "bi-journal-richtext" },
  video: { label: "Video Hub", icon: "bi-play-btn-fill" },
  process: { label: "Process Hub", icon: "bi-diagram-3-fill" },
  exception: { label: "Exception Hub", icon: "bi-exclamation-triangle-fill" },
  admin: { label: "Admin", icon: "bi-shield-lock-fill" }
};

const permissions = {
  creator: ["home", "sop", "video", "process", "exception"],
  reviewer: ["home", "sop", "process"],
  approver: ["home", "sop", "process"],
  endUser: ["home", "sop", "video", "process", "exception"],
  admin: ["home", "admin"]
};

const referenceShots = {
  home: ["./_doc_extract/word/media/image1.jpeg", "./_doc_extract/word/media/image2.jpeg", "./_doc_extract/word/media/image3.jpeg"],
  sop: ["./_doc_extract/word/media/image4.png", "./_doc_extract/word/media/image5.png", "./_doc_extract/word/media/image16.png"],
  video: ["./_doc_extract/word/media/image20.png", "./_doc_extract/word/media/image21.png", "./_doc_extract/word/media/image24.png"],
  process: ["./_doc_extract/word/media/image25.png", "./_doc_extract/word/media/image26.png"],
  exception: ["./_doc_extract/word/media/image27.png", "./_doc_extract/word/media/image29.png"],
  admin: ["./_doc_extract/word/media/image49.png", "./_doc_extract/word/media/image52.png", "./_doc_extract/word/media/image59.png"]
};

let recordCounter = 1008;

const records = [
  {
    id: "SOP-1001",
    module: "sop",
    title: "COE Customer Master DTP",
    region: "COE",
    market: "India",
    domain: "MDM",
    status: "Draft",
    owner: "varshini@elc.com",
    modified: "2026-04-21 10:30",
    shortLink: "https://elc.example/sop-1001",
    documentName: "CustomerMasterTemplate_v2.docx",
    notes: "Ready for creator review before submission.",
    reviewer: "Meera Jain",
    approver: "",
    history: [
      { actor: "Varshini V", action: "Created Draft", time: "2026-04-21 10:30", note: "Initial upload complete." }
    ],
    chat: [
      { actor: "Varshini V", role: "Creator", message: "Draft uploaded. Please check nomenclature.", time: "10:42 AM" }
    ]
  },
  {
    id: "SOP-1002",
    module: "sop",
    title: "APAC Market Hierarchy SOP",
    region: "APAC",
    market: "Japan",
    domain: "Retail",
    status: "Pending Review",
    owner: "varshini@elc.com",
    modified: "2026-04-22 14:15",
    shortLink: "https://elc.example/sop-1002",
    documentName: "APAC_Market_Hierarchy.pdf",
    notes: "Submitted to reviewer for validation.",
    reviewer: "Meera Jain",
    approver: "",
    history: [
      { actor: "Varshini V", action: "Submitted for Review", time: "2026-04-22 14:15", note: "All mandatory fields completed." }
    ],
    chat: []
  },
  {
    id: "SOP-1003",
    module: "sop",
    title: "COE Finance Process SOP",
    region: "COE",
    market: "Singapore",
    domain: "Training",
    status: "Sent Back",
    owner: "varshini@elc.com",
    modified: "2026-04-22 09:10",
    shortLink: "https://elc.example/sop-1003",
    documentName: "Finance_Process_SOP.docx",
    notes: "Reviewer requested screenshot updates.",
    reviewer: "Meera Jain",
    approver: "",
    history: [
      { actor: "Meera Jain", action: "Rejected", time: "2026-04-22 09:10", note: "Please update steps 4 and 6 screenshots." }
    ],
    chat: [
      { actor: "Meera Jain", role: "Reviewer", message: "Please attach the revised screenshots before resubmission.", time: "09:12 AM" }
    ]
  },
  {
    id: "PRO-2001",
    module: "process",
    title: "New Vendor Onboarding Process",
    region: "COE",
    market: "India",
    domain: "Support",
    status: "Pending Approval",
    owner: "varshini@elc.com",
    modified: "2026-04-22 16:20",
    shortLink: "https://elc.example/pro-2001",
    documentName: "Vendor_Onboarding_Process.pdf",
    notes: "Approved by reviewer and waiting for approver.",
    reviewer: "Meera Jain",
    approver: "Rakesh Kumar",
    history: [
      { actor: "Meera Jain", action: "Moved to Approver Queue", time: "2026-04-22 16:20", note: "Assigned to Rakesh Kumar." }
    ],
    chat: []
  },
  {
    id: "VID-3001",
    module: "video",
    title: "Category Enrichment Walkthrough",
    region: "COE",
    market: "India",
    domain: "Training",
    status: "Published",
    owner: "varshini@elc.com",
    modified: "2026-04-20 11:45",
    shortLink: "https://elc.example/video-3001",
    documentName: "https://sharepoint.example/video/3001",
    notes: "Published directly after link verification.",
    reviewer: "",
    approver: "",
    history: [
      { actor: "Varshini V", action: "Published", time: "2026-04-20 11:45", note: "SharePoint link attached and verified." }
    ],
    chat: []
  },
  {
    id: "EXC-4001",
    module: "exception",
    title: "Missing Source Attribute in APAC Feed",
    region: "APAC",
    market: "Korea",
    domain: "Support",
    status: "Published",
    owner: "varshini@elc.com",
    modified: "2026-04-23 08:55",
    shortLink: "https://elc.example/exception-4001",
    documentName: "Exception Log",
    notes: "Need to be updated in DTP.",
    needsDtpUpdate: true,
    updateType: "Content",
    updateOwner: "DTP Ops",
    updateETA: "2026-04-29",
    history: [
      { actor: "Varshini V", action: "Logged Exception", time: "2026-04-23 08:55", note: "Published directly as per exception workflow." }
    ],
    chat: []
  },
  {
    id: "SOP-1004",
    module: "sop",
    title: "Published Product Hierarchy SOP",
    region: "COE",
    market: "India",
    domain: "MDM",
    status: "Published",
    owner: "divya@elc.com",
    modified: "2026-04-19 17:10",
    shortLink: "https://elc.example/sop-1004",
    documentName: "Published_Product_Hierarchy.pdf",
    notes: "Visible to end users.",
    reviewer: "Meera Jain",
    approver: "Rakesh Kumar",
    history: [
      { actor: "Rakesh Kumar", action: "Approved", time: "2026-04-19 17:10", note: "Published to hub." }
    ],
    chat: []
  }
];

const adminData = {
  admins: [
    { email: "admin.ops@elc.com", addedOn: "2026-03-01" },
    { email: "varshini@elc.com", addedOn: "2026-04-10" }
  ],
  matrix: [
    {
      id: "UM-01",
      region: "COE",
      market: "India",
      domain: "MDM",
      creators: ["varshini@elc.com"],
      reviewers: ["meera.j@elc.com"],
      approvers: ["rakesh.k@elc.com", "nisha.p@elc.com"],
      status: "Active"
    },
    {
      id: "UM-02",
      region: "APAC",
      market: "Japan",
      domain: "Retail",
      creators: ["divya@elc.com"],
      reviewers: ["meera.j@elc.com"],
      approvers: ["david.r@elc.com"],
      status: "Active"
    }
  ]
};

const el = {
  loginScreen: document.getElementById("loginScreen"),
  appShell: document.getElementById("appShell"),
  loginForm: document.getElementById("loginForm"),
  loginProfile: document.getElementById("loginProfile"),
  moduleNav: document.getElementById("moduleNav"),
  pageTitle: document.getElementById("pageTitle"),
  pageKicker: document.getElementById("pageKicker"),
  roleBadge: document.getElementById("roleBadge"),
  homeView: document.getElementById("homeView"),
  moduleView: document.getElementById("moduleView"),
  formView: document.getElementById("formView"),
  detailView: document.getElementById("detailView"),
  adminView: document.getElementById("adminView"),
  roleOptions: document.getElementById("roleOptions"),
  approverOptions: document.getElementById("approverOptions"),
  commentInput: document.getElementById("commentInput"),
  commentSubmitBtn: document.getElementById("commentSubmitBtn"),
  commentModalTitle: document.getElementById("commentModalTitle"),
  assignApproverBtn: document.getElementById("assignApproverBtn"),
  newAdminEmail: document.getElementById("newAdminEmail"),
  addAdminBtn: document.getElementById("addAdminBtn"),
  toastHost: document.getElementById("toastHost"),
  backHomeBtn: document.getElementById("backHomeBtn")
};

const roleModal = new bootstrap.Modal(document.getElementById("roleModal"));
const commentModal = new bootstrap.Modal(document.getElementById("commentModal"));
const approverModal = new bootstrap.Modal(document.getElementById("approverModal"));
const adminModal = new bootstrap.Modal(document.getElementById("adminModal"));

function showToast(message, tone = "primary") {
  const wrapper = document.createElement("div");
  wrapper.className = "toast align-items-center text-bg-dark border border-secondary";
  wrapper.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">
        <span class="badge bg-${tone} me-2">&nbsp;</span>${message}
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  el.toastHost.appendChild(wrapper);
  const toast = new bootstrap.Toast(wrapper, { delay: 3200 });
  toast.show();
  wrapper.addEventListener("hidden.bs.toast", () => wrapper.remove());
}

function statusClass(status) {
  return `status-${status.toLowerCase().replaceAll(" ", "-")}`;
}

function moduleRecords(module) {
  let list = records.filter((record) => record.module === module);
  const role = appState.currentRole;

  if (role === "creator") {
    list = list.filter((record) => record.owner === appState.user.email);
  }
  if (role === "reviewer") {
    list = list.filter((record) => ["Pending Review", "Resubmitted"].includes(record.status) && ["sop", "process"].includes(record.module));
  }
  if (role === "approver") {
    list = list.filter((record) => record.status === "Pending Approval" && ["sop", "process"].includes(record.module));
  }
  if (role === "endUser") {
    list = list.filter((record) => record.status === "Published");
  }

  return list.sort((a, b) => new Date(b.modified) - new Date(a.modified));
}

function getRecord(id) {
  return records.find((record) => record.id === id);
}

function canAdd(module) {
  return appState.currentRole === "creator" && ["sop", "video", "process", "exception"].includes(module);
}

function canEdit(record) {
  return appState.currentRole === "creator" && ["Draft", "Sent Back", "Rejected"].includes(record.status) && record.owner === appState.user.email;
}

function canDelete(record) {
  return canEdit(record) || (record.module === "video" && appState.currentRole === "creator" && record.owner === appState.user.email);
}

function renderNav() {
  const modules = permissions[appState.currentRole];
  el.moduleNav.innerHTML = modules.map((moduleKey) => {
    const meta = moduleMeta[moduleKey];
    const active = appState.currentModule === moduleKey ? "active" : "";
    return `
      <button class="nav-link-btn ${active}" data-module="${moduleKey}">
        <span>${meta.label}</span>
      </button>
    `;
  }).join("");

  el.moduleNav.querySelectorAll("[data-module]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.currentModule = button.dataset.module;
      appState.currentMode = "list";
      appState.selectedRecordId = null;
      renderApp();
    });
  });
}

function renderRoleOptions() {
  el.roleOptions.innerHTML = appState.roles
    .filter((role) => appState.user.roles.includes(role.id))
    .map((role) => `
      <button class="role-option ${role.id === appState.currentRole ? "active" : ""}" data-role="${role.id}">
        <strong>${role.label}</strong>
        <div class="helper-text mt-2">${role.description}</div>
      </button>
    `).join("");

  el.roleOptions.querySelectorAll("[data-role]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.currentRole = button.dataset.role;
      appState.currentModule = permissions[appState.currentRole][0];
      appState.currentMode = "list";
      appState.selectedRecordId = null;
      renderApp();
      roleModal.hide();
      showToast(`Role changed to ${labelForRole(appState.currentRole)}.`, "info");
    });
  });
}

function labelForRole(roleId) {
  return appState.roles.find((role) => role.id === roleId)?.label || roleId;
}

function renderHome() {
  const metrics = [
    { label: "My Drafts", value: records.filter((r) => r.owner === appState.user.email && r.status === "Draft").length },
    { label: "Pending Review", value: records.filter((r) => r.status === "Pending Review").length },
    { label: "Pending Approval", value: records.filter((r) => r.status === "Pending Approval").length },
    { label: "Published", value: records.filter((r) => r.status === "Published").length }
  ];

  const cards = permissions[appState.currentRole]
    .filter((moduleKey) => moduleKey !== "home")
    .map((moduleKey) => {
      const meta = moduleMeta[moduleKey];
      const count = moduleKey === "admin" ? adminData.matrix.length : moduleRecords(moduleKey).length;
      const subtitleMap = {
        sop: "Search, filter, add, submit, track history, and collaborate.",
        video: "Paste SharePoint links, publish directly, and manage videos.",
        process: "Mirror SOP workflows for process documentation.",
        exception: "Log exceptions, expose DTP updates, and publish instantly.",
        admin: "Add admins, maintain user matrix, and inactivate entries."
      };
      return `
        <article class="module-card">
          <div class="module-card-head">
            <div class="module-card-icon"><i class="bi ${meta.icon}"></i></div>
            <div>
              <h5 class="mb-1">${meta.label}</h5>
              <div class="module-subtitle">${subtitleMap[moduleKey]}</div>
            </div>
          </div>
          <div>
            <div class="metric-value">${count}</div>
            <div class="metric-label">Available records or managed entries</div>
          </div>
          <button class="btn btn-outline-light mt-3" data-open-module="${moduleKey}">
            Open ${meta.label}
          </button>
        </article>
      `;
    }).join("");

  el.homeView.innerHTML = `
    <div class="section-stack">
      <div class="home-hero">
        <div class="home-hero-overlay"></div>
        <div class="home-hero-inner">
          <h1>Welcome ${appState.user.name}</h1>
          <p>to ELC MDM Knowledge Management Hub!</p>
          <div class="home-module-buttons">
            ${permissions[appState.currentRole].filter((m) => m !== "home").map((moduleKey) => `
              <button class="nav-link-btn" data-open-module="${moduleKey}">
                <span>${moduleMeta[moduleKey].label}</span>
              </button>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  el.homeView.querySelectorAll("[data-open-module]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.currentModule = button.dataset.openModule;
      renderApp();
    });
  });
}

function renderTable(module) {
  const items = moduleRecords(module);
  const showStatus = !(appState.currentRole === "endUser");
  const meta = moduleMeta[module];
  const moduleDescription = {
    sop: "Creator dashboard with search, cascading filters, sort, quick link, view, edit, delete, submission feedback, and resubmission support.",
    video: "Upload through SharePoint, paste the generated link, verify in a new tab, and publish directly without approval.",
    process: "Process documentation follows the same structure and review flow as the SOP hub.",
    exception: "Exceptions publish directly. Region is mandatory and DTP update fields appear only when the toggle is enabled."
  };

  el.moduleView.innerHTML = `
    <div class="module-toolbar">
      <div class="mb-3">
        <div class="section-title">${meta.label}</div>
        <div class="helper-text">${moduleDescription[module]}</div>
      </div>
      <div class="toolbar-grid">
        <input id="searchInput" class="form-control" placeholder="Search by ID, title, region, market, domain, or status">
        ${renderFilter("regionFilter", "Region", Object.keys(catalogs.regions))}
        ${renderFilter("marketFilter", "Market", collectMarkets())}
        ${renderFilter("domainFilter", "Domain", collectDomains())}
        ${showStatus ? renderFilter("statusFilter", "Status", catalogs.statuses) : '<div></div>'}
        <div class="d-flex gap-2 flex-wrap justify-content-end">
          <button id="sortBtn" class="btn btn-outline-light"><i class="bi bi-sort-down"></i></button>
          <button id="clearBtn" class="btn btn-outline-light">Clear</button>
          ${canAdd(module) ? `<button id="addNewBtn" class="btn btn-primary"><i class="bi bi-plus-circle me-1"></i>Add New</button>` : ""}
        </div>
      </div>
    </div>

    <div class="panel table-shell">
      ${items.length ? `
        <table class="table align-middle">
          <thead>
            <tr>
              <th>ID</th>
              <th>${module === "exception" ? "Exception Title" : "Title"}</th>
              <th>Region</th>
              <th>Market</th>
              <th>Domain</th>
              ${showStatus ? "<th>Status</th>" : ""}
              <th>Modified</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="moduleRows">
            ${items.map((item) => rowTemplate(item, showStatus)).join("")}
          </tbody>
        </table>
      ` : `
        <div class="empty-state">
          <h5>No records visible for ${labelForRole(appState.currentRole)}</h5>
          <p>The current role filters the queue exactly like the guide flow.</p>
        </div>
      `}
    </div>

    <div class="panel mt-3">
      <div class="section-title mb-3">Guide Screens Referenced</div>
      <div class="reference-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
        ${(referenceShots[module] || []).map((src) => `<img class="reference-shot" src="${src}" alt="${meta.label} reference">`).join("")}
      </div>
    </div>
  `;

  bindToolbar(module, items);
  bindRowActions();
}

function renderFilter(id, label, options) {
  return `
    <select id="${id}" class="form-select">
      <option value="">${label}</option>
      ${options.map((option) => `<option value="${option}">${option}</option>`).join("")}
    </select>
  `;
}

function collectMarkets() {
  return [...new Set(Object.values(catalogs.regions).flatMap((region) => Object.keys(region.markets)))];
}

function collectDomains() {
  return [...new Set(Object.values(catalogs.regions).flatMap((region) => Object.values(region.markets).flat()))];
}

function rowTemplate(item, showStatus) {
  return `
    <tr data-row-id="${item.id}">
      <td>${item.id}</td>
      <td>${item.title}</td>
      <td>${item.region}</td>
      <td>${item.market}</td>
      <td>${item.domain}</td>
      ${showStatus ? `<td><span class="status-pill ${statusClass(item.status)}">${item.status}</span></td>` : ""}
      <td>${item.modified}</td>
      <td>
        <div class="action-set">
          <button class="mini-btn" data-action="link" data-id="${item.id}" title="Open link"><i class="bi bi-link-45deg"></i></button>
          <button class="mini-btn" data-action="view" data-id="${item.id}" title="View"><i class="bi bi-eye"></i></button>
          <button class="mini-btn" data-action="edit" data-id="${item.id}" title="Edit" ${canEdit(item) ? "" : "disabled"}><i class="bi bi-pencil"></i></button>
          <button class="mini-btn" data-action="delete" data-id="${item.id}" title="Delete" ${canDelete(item) ? "" : "disabled"}><i class="bi bi-trash"></i></button>
        </div>
      </td>
    </tr>
  `;
}

function bindToolbar(module, items) {
  const rowsEl = document.getElementById("moduleRows");
  let sortDescending = true;

  function applyFilters() {
    if (!rowsEl) {
      return;
    }
    const searchTerm = document.getElementById("searchInput").value.toLowerCase();
    const region = document.getElementById("regionFilter").value;
    const market = document.getElementById("marketFilter").value;
    const domain = document.getElementById("domainFilter").value;
    const status = document.getElementById("statusFilter")?.value || "";

    const filtered = items.filter((item) => {
      const haystack = [item.id, item.title, item.region, item.market, item.domain, item.status].join(" ").toLowerCase();
      return (!searchTerm || haystack.includes(searchTerm))
        && (!region || item.region === region)
        && (!market || item.market === market)
        && (!domain || item.domain === domain)
        && (!status || item.status === status);
    }).sort((a, b) => {
      const left = new Date(a.modified);
      const right = new Date(b.modified);
      return sortDescending ? right - left : left - right;
    });

    const showStatus = !(appState.currentRole === "endUser");
    rowsEl.innerHTML = filtered.map((item) => rowTemplate(item, showStatus)).join("");
    bindRowActions();
  }

  ["searchInput", "regionFilter", "marketFilter", "domainFilter", "statusFilter"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", applyFilters);
    document.getElementById(id)?.addEventListener("change", applyFilters);
  });

  document.getElementById("sortBtn")?.addEventListener("click", () => {
    sortDescending = !sortDescending;
    applyFilters();
  });

  document.getElementById("clearBtn")?.addEventListener("click", () => {
    ["searchInput", "regionFilter", "marketFilter", "domainFilter", "statusFilter"].forEach((id) => {
      if (document.getElementById(id)) {
        document.getElementById(id).value = "";
      }
    });
    sortDescending = true;
    applyFilters();
  });

  document.getElementById("addNewBtn")?.addEventListener("click", () => openForm(module));
}

function bindRowActions() {
  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      const action = button.dataset.action;
      const record = getRecord(id);
      if (!record) {
        return;
      }
      if (action === "link") {
        window.open(record.shortLink, "_blank");
      } else if (action === "view") {
        openDetail(id);
      } else if (action === "edit") {
        openForm(record.module, record);
      } else if (action === "delete") {
        const index = records.findIndex((item) => item.id === id);
        if (index >= 0) {
          records.splice(index, 1);
          showToast(`${id} deleted.`, "danger");
          renderApp();
        }
      }
    });
  });
}

function openForm(module, record = null) {
  appState.currentModule = module;
  appState.currentMode = "form";
  appState.formModule = module;
  appState.formData = record ? { ...record } : baseFormData(module);
  renderApp();
}

function baseFormData(module) {
  const ids = { sop: "SOP", process: "PRO", video: "VID", exception: "EXC" };
  return {
    id: `${ids[module]}-${recordCounter}`,
    module,
    title: "",
    region: appState.user.regions[0],
    market: "",
    domain: "",
    status: "Draft",
    owner: appState.user.email,
    modified: new Date().toISOString().slice(0, 16).replace("T", " "),
    shortLink: `https://elc.example/${module}-${recordCounter}`,
    documentName: "",
    notes: "",
    reviewer: "Meera Jain",
    approver: "",
    history: [],
    chat: [],
    needsDtpUpdate: false,
    updateType: "",
    updateOwner: "",
    updateETA: ""
  };
}

function renderForm() {
  const module = appState.formModule;
  const data = appState.formData;
  const isVideo = module === "video";
  const isException = module === "exception";
  const markets = data.region ? Object.keys(catalogs.regions[data.region].markets) : [];
  const domains = data.region && data.market ? catalogs.regions[data.region].markets[data.market] : [];

  el.formView.innerHTML = `
    <div class="form-layout">
      <div class="panel">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div>
            <div class="section-title">${data.id} ${data.title ? "Edit" : "New"} ${moduleMeta[module].label}</div>
            <div class="helper-text">Mandatory fields are enforced on submit. Draft save works with at least one field filled, matching the guide.</div>
          </div>
          <button id="cancelFormBtn" class="btn btn-outline-light">Back</button>
        </div>
        <form id="recordForm" class="form-grid">
          <div>
            <label class="form-label">Title</label>
            <input name="title" class="form-control" value="${data.title || ""}" required>
          </div>
          <div>
            <label class="form-label">Region</label>
            <select name="region" class="form-select" ${module === "process" || module === "sop" || module === "video" || module === "exception" ? "" : ""}>
              ${appState.user.regions.map((region) => `<option value="${region}" ${data.region === region ? "selected" : ""}>${region}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="form-label">Market</label>
            <select name="market" class="form-select">
              <option value="">Select Market</option>
              ${markets.map((market) => `<option value="${market}" ${data.market === market ? "selected" : ""}>${market}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="form-label">Domain</label>
            <select name="domain" class="form-select">
              <option value="">Select Domain</option>
              ${domains.map((domain) => `<option value="${domain}" ${data.domain === domain ? "selected" : ""}>${domain}</option>`).join("")}
            </select>
          </div>
          <div class="${isVideo ? "" : "full"}">
            <label class="form-label">${isVideo ? "Video Link" : isException ? "Exception Summary" : "Notes / Description"}</label>
            <textarea name="notes" class="form-control" rows="4">${data.notes || ""}</textarea>
          </div>
          ${isVideo ? `
            <div class="full">
              <label class="form-label">SharePoint Video Link</label>
              <div class="input-group">
                <input name="documentName" class="form-control" value="${data.documentName || ""}" placeholder="Paste generated SharePoint link">
                <button class="btn btn-outline-light" type="button" id="verifyVideoLinkBtn"><i class="bi bi-arrow-up-right"></i></button>
              </div>
            </div>
          ` : `
            <div class="full">
              <label class="form-label">Upload Document</label>
              <div class="file-drop">
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-3">
                  <div>
                    <div class="fw-semibold">${data.documentName || "No file attached yet"}</div>
                    <div class="helper-text">${module === "sop" ? "Download the template, complete it, then upload the SOP." : "Attach the supporting file for this record."}</div>
                  </div>
                  <div class="d-flex gap-2 flex-wrap">
                    <button id="downloadTemplateBtn" class="btn btn-outline-light" type="button"><i class="bi bi-download me-1"></i>Template</button>
                    <input id="fileInput" type="file" class="d-none">
                    <button id="uploadBtn" class="btn btn-outline-light" type="button"><i class="bi bi-upload me-1"></i>${data.documentName ? "Clear & Upload" : "Upload"}</button>
                  </div>
                </div>
              </div>
            </div>
          `}
          ${isException ? `
            <div>
              <label class="form-label">Need to be updated in DTP</label>
              <select name="needsDtpUpdate" class="form-select">
                <option value="false" ${!data.needsDtpUpdate ? "selected" : ""}>No</option>
                <option value="true" ${data.needsDtpUpdate ? "selected" : ""}>Yes</option>
              </select>
            </div>
            <div></div>
            <div id="exceptionExtras" class="full ${data.needsDtpUpdate ? "" : "d-none"}">
              <div class="form-grid">
                <div>
                  <label class="form-label">Update Type</label>
                  <input name="updateType" class="form-control" value="${data.updateType || ""}">
                </div>
                <div>
                  <label class="form-label">Update Owner</label>
                  <input name="updateOwner" class="form-control" value="${data.updateOwner || ""}">
                </div>
                <div class="full">
                  <label class="form-label">ETA</label>
                  <input name="updateETA" type="date" class="form-control" value="${data.updateETA || ""}">
                </div>
              </div>
            </div>
          ` : ""}
          <div class="full d-flex flex-wrap gap-2 justify-content-end">
            <button id="clearFormBtn" type="button" class="btn btn-outline-light">Clear</button>
            <button id="saveDraftBtn" type="button" class="btn btn-outline-light">Save as Draft</button>
            <button id="submitRecordBtn" type="button" class="btn btn-primary">${module === "video" || module === "exception" ? "Publish" : "Submit for Review"}</button>
          </div>
        </form>
      </div>

      <div class="panel">
        <div class="section-title mb-3">Workflow Notes</div>
        <div class="helper-actions">
          <div class="detail-block">
            <strong>Creator rules</strong>
            <div class="helper-text mt-2">Users can create only within assigned regions. Market and Domain fields populate based on Region and Market.</div>
          </div>
          <div class="detail-block">
            <strong>Submission behavior</strong>
            <div class="helper-text mt-2">Missing fields block submission and show an error. Successful submission updates the queue and history.</div>
          </div>
          <div class="detail-block">
            <strong>Module behavior</strong>
            <div class="helper-text mt-2">${isVideo ? "Video items publish directly after link verification." : isException ? "Exceptions publish directly; additional DTP update fields appear only when the toggle is on." : "SOP and Process items route to reviewer, then approver, before publishing."}</div>
          </div>
        </div>
      </div>
    </div>
  `;

  const form = document.getElementById("recordForm");
  form.region.addEventListener("change", () => {
    appState.formData.region = form.region.value;
    appState.formData.market = "";
    appState.formData.domain = "";
    renderForm();
  });

  form.market.addEventListener("change", () => {
    appState.formData.market = form.market.value;
    appState.formData.domain = "";
    renderForm();
  });

  form.needsDtpUpdate?.addEventListener("change", () => {
    appState.formData.needsDtpUpdate = form.needsDtpUpdate.value === "true";
    renderForm();
  });

  document.getElementById("cancelFormBtn").addEventListener("click", () => {
    appState.currentMode = "list";
    renderApp();
  });

  document.getElementById("clearFormBtn").addEventListener("click", () => {
    appState.formData = baseFormData(module);
    renderForm();
  });

  document.getElementById("downloadTemplateBtn")?.addEventListener("click", () => {
    showToast("Template opened in view mode. Save locally and update it before upload.", "info");
  });

  document.getElementById("uploadBtn")?.addEventListener("click", () => {
    document.getElementById("fileInput").click();
  });

  document.getElementById("fileInput")?.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) {
      appState.formData.documentName = file.name;
      renderForm();
      showToast(`${file.name} attached.`, "success");
    }
  });

  document.getElementById("verifyVideoLinkBtn")?.addEventListener("click", () => {
    const url = form.documentName.value.trim();
    if (!url) {
      showToast("Paste the SharePoint video link first.", "warning");
      return;
    }
    window.open(url, "_blank");
  });

  document.getElementById("saveDraftBtn").addEventListener("click", () => {
    syncFormData(form, module);
    const filled = Object.values(appState.formData).some((value) => String(value || "").trim());
    if (!filled) {
      showToast("Enter at least one field before saving draft.", "warning");
      return;
    }
    persistRecord("Draft");
  });

  document.getElementById("submitRecordBtn").addEventListener("click", () => {
    syncFormData(form, module);
    const required = ["title", "region", "market", "domain"];
    if (module === "video") {
      required.push("documentName");
    }
    if (module !== "video" && module !== "exception") {
      required.push("documentName");
    }
    if (module === "exception" && !appState.formData.region) {
      required.push("region");
    }
    if (appState.formData.needsDtpUpdate) {
      required.push("updateType", "updateOwner", "updateETA");
    }

    const missing = required.filter((field) => !String(appState.formData[field] || "").trim());
    if (missing.length) {
      showToast(`Missing required fields: ${missing.join(", ")}`, "danger");
      return;
    }

    let nextStatus = "Pending Review";
    if (module === "video" || module === "exception") {
      nextStatus = "Published";
    } else if (appState.formData.status === "Sent Back" || appState.formData.status === "Rejected") {
      nextStatus = "Resubmitted";
    }
    persistRecord(nextStatus);
  });
}

function syncFormData(form, module) {
  appState.formData = {
    ...appState.formData,
    title: form.title.value.trim(),
    region: form.region.value,
    market: form.market.value,
    domain: form.domain.value,
    notes: form.notes.value.trim(),
    documentName: form.documentName?.value?.trim() || appState.formData.documentName || ""
  };

  if (module === "exception") {
    appState.formData.needsDtpUpdate = form.needsDtpUpdate.value === "true";
    appState.formData.updateType = form.updateType?.value?.trim() || "";
    appState.formData.updateOwner = form.updateOwner?.value?.trim() || "";
    appState.formData.updateETA = form.updateETA?.value || "";
  }
}

function persistRecord(status) {
  const existingIndex = records.findIndex((item) => item.id === appState.formData.id);
  const isNew = existingIndex === -1;
  const updatedRecord = {
    ...appState.formData,
    status,
    modified: new Date().toISOString().slice(0, 16).replace("T", " "),
    owner: appState.user.email
  };

  const actionLabelMap = {
    Draft: "Saved Draft",
    "Pending Review": "Submitted for Review",
    Resubmitted: "Resubmitted",
    Published: "Published"
  };

  updatedRecord.history = updatedRecord.history || [];
  updatedRecord.chat = updatedRecord.chat || [];
  updatedRecord.history.unshift({
    actor: appState.user.name,
    action: actionLabelMap[status] || status,
    time: updatedRecord.modified,
    note: updatedRecord.notes || "Workflow updated from the form."
  });

  if (existingIndex >= 0) {
    records[existingIndex] = updatedRecord;
  } else {
    records.unshift(updatedRecord);
    recordCounter += 1;
  }

  appState.currentMode = "list";
  showToast(`${updatedRecord.id} ${status === "Draft" ? "saved as draft" : status === "Published" ? "published successfully" : "submitted successfully"}.`, status === "Draft" ? "info" : "success");
  renderApp();
}

function openDetail(id) {
  appState.selectedRecordId = id;
  appState.currentMode = "detail";
  renderApp();
}

function renderDetail() {
  const record = getRecord(appState.selectedRecordId);
  if (!record) {
    appState.currentMode = "list";
    renderApp();
    return;
  }

  const reviewActions = appState.currentRole === "reviewer" && ["Pending Review", "Resubmitted"].includes(record.status);
  const approverActions = appState.currentRole === "approver" && record.status === "Pending Approval";
  const canChat = ["creator", "reviewer", "approver"].includes(appState.currentRole) && ["sop", "process"].includes(record.module);

  el.detailView.innerHTML = `
    <div class="detail-layout">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div>
          <div class="section-title">${record.id} - ${record.title}</div>
          <div class="helper-text">View-only screen with document access, full history, and collaboration exactly as described in the guide.</div>
        </div>
        <button id="backToListBtn" class="btn btn-outline-light">Back</button>
      </div>

      <div class="detail-grid">
        <div class="detail-block">
          <div class="detail-meta mb-3">
            <span class="status-pill ${statusClass(record.status)}">${record.status}</span>
            <span class="helper-text">Modified ${record.modified}</span>
          </div>
          <div class="summary-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr));">
            <div class="info-row"><span>Region</span><strong>${record.region}</strong></div>
            <div class="info-row"><span>Market</span><strong>${record.market}</strong></div>
            <div class="info-row"><span>Domain</span><strong>${record.domain}</strong></div>
            <div class="info-row"><span>Owner</span><strong>${record.owner}</strong></div>
            <div class="info-row"><span>Reviewer</span><strong>${record.reviewer || "-"}</strong></div>
            <div class="info-row"><span>Approver</span><strong>${record.approver || "-"}</strong></div>
          </div>

          <div class="detail-block mt-3">
            <div class="section-title mb-2">Document Link</div>
            <a class="text-link" href="${record.shortLink}" target="_blank">${record.documentName || record.shortLink}</a>
          </div>

          <div class="detail-block mt-3">
            <div class="section-title mb-2">Description / Notes</div>
            <div class="helper-text">${record.notes || "No additional notes added."}</div>
          </div>

          ${(record.module === "exception" && record.needsDtpUpdate) ? `
            <div class="detail-block mt-3">
              <div class="section-title mb-2">DTP Update Details</div>
              <div class="info-row"><span>Update Type</span><strong>${record.updateType}</strong></div>
              <div class="info-row"><span>Update Owner</span><strong>${record.updateOwner}</strong></div>
              <div class="info-row"><span>ETA</span><strong>${record.updateETA}</strong></div>
            </div>
          ` : ""}

          ${(reviewActions || approverActions) ? `
            <div class="detail-block mt-3">
              <div class="section-title mb-3">Workflow Actions</div>
              <div class="detail-actions">
                ${reviewActions ? `
                  <div class="d-flex gap-2 flex-wrap">
                    <button id="reviewRejectBtn" class="btn btn-outline-light">Reject with Comment</button>
                    <button id="reviewApproveBtn" class="btn btn-success">Approve & Assign Approver</button>
                  </div>
                ` : ""}
                ${approverActions ? `
                  <div class="d-flex gap-2 flex-wrap">
                    <button id="approverRejectBtn" class="btn btn-outline-light">Reject with Comment</button>
                    <button id="approverApproveBtn" class="btn btn-success">Approve & Publish</button>
                  </div>
                ` : ""}
              </div>
            </div>
          ` : ""}
        </div>

        <div class="detail-block">
          <div class="section-title mb-3">History</div>
          <div class="history-list">
            ${record.history.map((entry) => `
              <div class="history-item">
                <div>
                  <strong>${entry.action}</strong>
                  <div class="helper-text">${entry.actor}</div>
                </div>
                <div class="text-end">
                  <div>${entry.time}</div>
                  <div class="helper-text">${entry.note}</div>
                </div>
              </div>
            `).join("")}
          </div>

          ${canChat ? `
            <div class="section-title mt-4 mb-3">Chat</div>
            <div class="chat-list">
              ${record.chat.length ? record.chat.map((message) => `
                <div class="chat-row">
                  <div>
                    <strong>${message.actor}</strong>
                    <div class="helper-text">${message.role}</div>
                  </div>
                  <div class="message-box">${message.message}<div class="helper-text mt-2">${message.time}</div></div>
                </div>
              `).join("") : `<div class="helper-text">No conversation yet.</div>`}
            </div>
            <div class="chat-compose">
              <input id="chatInput" class="form-control" placeholder="Type a message">
              <button id="sendChatBtn" class="btn btn-primary">Send</button>
            </div>
          ` : ""}
        </div>
      </div>
    </div>
  `;

  document.getElementById("backToListBtn").addEventListener("click", () => {
    appState.currentMode = "list";
    renderApp();
  });

  document.getElementById("sendChatBtn")?.addEventListener("click", () => {
    const input = document.getElementById("chatInput");
    const message = input.value.trim();
    if (!message) {
      return;
    }
    record.chat.push({
      actor: appState.user.name,
      role: labelForRole(appState.currentRole),
      message,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    input.value = "";
    renderDetail();
  });

  document.getElementById("reviewRejectBtn")?.addEventListener("click", () => {
    appState.pendingAction = { type: "reviewReject", recordId: record.id };
    el.commentInput.value = "";
    el.commentModalTitle.textContent = "Reviewer Rejection Comment";
    commentModal.show();
  });

  document.getElementById("reviewApproveBtn")?.addEventListener("click", () => {
    appState.pendingAction = { type: "reviewApprove", recordId: record.id };
    renderApproverOptions();
    approverModal.show();
  });

  document.getElementById("approverRejectBtn")?.addEventListener("click", () => {
    appState.pendingAction = { type: "approverReject", recordId: record.id };
    el.commentInput.value = "";
    el.commentModalTitle.textContent = "Approver Rejection Comment";
    commentModal.show();
  });

  document.getElementById("approverApproveBtn")?.addEventListener("click", () => {
    record.status = "Published";
    record.modified = new Date().toISOString().slice(0, 16).replace("T", " ");
    record.history.unshift({
      actor: appState.user.name,
      action: "Approved",
      time: record.modified,
      note: "Published to the hub."
    });
    showToast(`${record.id} published successfully.`, "success");
    renderDetail();
  });
}

function renderApproverOptions() {
  el.approverOptions.innerHTML = catalogs.approvers.map((approver) => `
    <button class="role-option ${appState.selectedApprover === approver.id ? "active" : ""}" data-approver="${approver.id}">
      <strong>${approver.name}</strong>
      <div class="helper-text mt-2">${approver.email}</div>
    </button>
  `).join("");

  el.approverOptions.querySelectorAll("[data-approver]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedApprover = button.dataset.approver;
      renderApproverOptions();
    });
  });
}

function bindWorkflowModals() {
  el.commentSubmitBtn.addEventListener("click", () => {
    const note = el.commentInput.value.trim();
    if (!note) {
      showToast("Comment is mandatory for rejection.", "warning");
      return;
    }
    const record = getRecord(appState.pendingAction.recordId);
    if (!record) {
      return;
    }
    record.status = "Sent Back";
    record.modified = new Date().toISOString().slice(0, 16).replace("T", " ");
    record.history.unshift({
      actor: appState.user.name,
      action: "Rejected",
      time: record.modified,
      note
    });
    record.chat.push({
      actor: appState.user.name,
      role: labelForRole(appState.currentRole),
      message: note,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    });
    commentModal.hide();
    showToast(`${record.id} sent back with comments.`, "danger");
    renderDetail();
  });

  el.assignApproverBtn.addEventListener("click", () => {
    if (!appState.selectedApprover) {
      showToast("Choose at least one approver.", "warning");
      return;
    }
    const record = getRecord(appState.pendingAction.recordId);
    const approver = catalogs.approvers.find((item) => item.id === appState.selectedApprover);
    if (!record || !approver) {
      return;
    }
    record.approver = approver.name;
    record.status = "Pending Approval";
    record.modified = new Date().toISOString().slice(0, 16).replace("T", " ");
    record.history.unshift({
      actor: appState.user.name,
      action: "Approved by Reviewer",
      time: record.modified,
      note: `Assigned to approver ${approver.name}.`
    });
    approverModal.hide();
    showToast(`${record.id} moved to approver queue.`, "success");
    renderDetail();
  });
}

function renderAdmin() {
  el.adminView.innerHTML = `
    <div class="admin-layout">
      <div class="section-stack">
        <div class="panel">
          <div class="admin-head justify-content-between mb-3">
            <div>
              <div class="section-title">Admin Directory</div>
              <div class="helper-text">Admins can switch into the admin role and manage matrix access.</div>
            </div>
            <button id="openAdminModalBtn" class="btn btn-primary"><i class="bi bi-person-plus me-1"></i>Add Admin</button>
          </div>
          <div class="table-shell">
            <table class="table">
              <thead>
                <tr>
                  <th>Email</th>
                  <th>Added On</th>
                </tr>
              </thead>
              <tbody>
                ${adminData.admins.map((admin) => `
                  <tr>
                    <td>${admin.email}</td>
                    <td>${admin.addedOn}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel">
          <div class="admin-head justify-content-between mb-3">
            <div>
              <div class="section-title">User Matrix</div>
              <div class="helper-text">Approvers is the only multi-select role, matching the guide.</div>
            </div>
          </div>
          <div class="table-shell">
            <table class="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Region</th>
                  <th>Market</th>
                  <th>Domain</th>
                  <th>Creators</th>
                  <th>Reviewers</th>
                  <th>Approvers</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${adminData.matrix.map((entry) => `
                  <tr>
                    <td>${entry.id}</td>
                    <td>${entry.region}</td>
                    <td>${entry.market}</td>
                    <td>${entry.domain}</td>
                    <td>${entry.creators.join(", ")}</td>
                    <td>${entry.reviewers.join(", ")}</td>
                    <td>${entry.approvers.join(", ")}</td>
                    <td><span class="status-pill ${statusClass(entry.status)}">${entry.status}</span></td>
                    <td><button class="mini-btn" data-inactivate="${entry.id}" title="Mark inactive"><i class="bi bi-trash"></i></button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="section-title mb-3">Add New User Matrix</div>
        <form id="matrixForm" class="form-grid">
          <div>
            <label class="form-label">Region</label>
            <select name="region" class="form-select">
              ${Object.keys(catalogs.regions).map((region) => `<option value="${region}">${region}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="form-label">Market</label>
            <input name="market" class="form-control" placeholder="India">
          </div>
          <div>
            <label class="form-label">Domain</label>
            <input name="domain" class="form-control" placeholder="MDM">
          </div>
          <div>
            <label class="form-label">Creator</label>
            <input name="creator" class="form-control" placeholder="creator@elc.com">
          </div>
          <div>
            <label class="form-label">Reviewer</label>
            <input name="reviewer" class="form-control" placeholder="reviewer@elc.com">
          </div>
          <div class="full">
            <label class="form-label">Approvers (comma separated)</label>
            <input name="approvers" class="form-control" placeholder="approver1@elc.com, approver2@elc.com">
          </div>
          <div class="full d-flex justify-content-end">
            <button id="saveMatrixBtn" type="button" class="btn btn-primary">Save Matrix</button>
          </div>
        </form>

        <div class="detail-block mt-3">
          <div class="section-title mb-2">Guide Screens Referenced</div>
          <div class="reference-grid">
            ${referenceShots.admin.map((src) => `<img class="reference-shot" src="${src}" alt="Admin reference">`).join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("openAdminModalBtn").addEventListener("click", () => adminModal.show());

  document.querySelectorAll("[data-inactivate]").forEach((button) => {
    button.addEventListener("click", () => {
      const entry = adminData.matrix.find((item) => item.id === button.dataset.inactivate);
      if (entry) {
        entry.status = "Inactive";
        showToast(`${entry.id} marked inactive.`, "danger");
        renderAdmin();
      }
    });
  });

  document.getElementById("saveMatrixBtn").addEventListener("click", () => {
    const form = document.getElementById("matrixForm");
    const entry = {
      id: `UM-0${adminData.matrix.length + 1}`,
      region: form.region.value,
      market: form.market.value.trim(),
      domain: form.domain.value.trim(),
      creators: [form.creator.value.trim()],
      reviewers: [form.reviewer.value.trim()],
      approvers: form.approvers.value.split(",").map((value) => value.trim()).filter(Boolean),
      status: "Active"
    };
    if (!entry.market || !entry.domain || !entry.creators[0] || !entry.reviewers[0] || !entry.approvers.length) {
      showToast("Complete all matrix fields before saving.", "warning");
      return;
    }
    adminData.matrix.unshift(entry);
    showToast(`${entry.id} added successfully.`, "success");
    renderAdmin();
  });
}

function renderApp() {
  renderNav();
  renderRoleOptions();
  const roleLabel = labelForRole(appState.currentRole);
  el.roleBadge.textContent = roleLabel;
  const pageMeta = moduleMeta[appState.currentModule];
  el.pageTitle.textContent = pageMeta.label;
  el.pageKicker.textContent = roleLabel;

  [el.homeView, el.moduleView, el.formView, el.detailView, el.adminView].forEach((view) => view.classList.add("d-none"));

  if (appState.currentModule === "home") {
    el.homeView.classList.remove("d-none");
    renderHome();
    return;
  }

  if (appState.currentModule === "admin") {
    el.adminView.classList.remove("d-none");
    renderAdmin();
    return;
  }

  if (appState.currentMode === "form") {
    el.formView.classList.remove("d-none");
    renderForm();
  } else if (appState.currentMode === "detail") {
    el.detailView.classList.remove("d-none");
    renderDetail();
  } else {
    el.moduleView.classList.remove("d-none");
    renderTable(appState.currentModule);
  }
}

function init() {
  el.loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    appState.currentRole = el.loginProfile.value;
    appState.currentModule = permissions[appState.currentRole][0];
    el.loginScreen.classList.add("d-none");
    el.appShell.classList.remove("d-none");
    renderApp();
    showToast(`Welcome ${appState.user.name}.`, "success");
  });

  el.backHomeBtn.addEventListener("click", () => {
    appState.currentModule = "home";
    appState.currentMode = "list";
    renderApp();
  });

  el.addAdminBtn.addEventListener("click", () => {
    const email = el.newAdminEmail.value.trim();
    if (!email) {
      showToast("Enter an admin email address.", "warning");
      return;
    }
    adminData.admins.unshift({ email, addedOn: new Date().toISOString().slice(0, 10) });
    el.newAdminEmail.value = "";
    adminModal.hide();
    showToast(`${email} added as admin.`, "success");
    if (appState.currentModule === "admin") {
      renderAdmin();
    }
  });

  bindWorkflowModals();
}

init();
