const STORAGE_KEY = "megamp_warranty_claims_v1";

const SAMPLE_CLAIMS = [
  {
    claimNo: "WC-1001",
    serial: "MB12-240518-0042",
    model: "MB-12V-100Ah",
    city: "Mysuru",
    date: "2026-11-28",
    status: "Inspection",
  },
  {
    claimNo: "WC-1002",
    serial: "MB12-240603-0118",
    model: "MB-12V-150Ah",
    city: "Bengaluru",
    date: "2026-11-29",
    status: "New",
  },
  {
    claimNo: "WC-1003",
    serial: "MB24-240412-0075",
    model: "MB-24V-120Ah",
    city: "Pune",
    date: "2026-11-25",
    status: "Approved",
  },
  {
    claimNo: "WC-1004",
    serial: "MB12-240719-0203",
    model: "MB-12V-80Ah",
    city: "Chennai",
    date: "2026-11-30",
    status: "New",
  },
  {
    claimNo: "WC-1005",
    serial: "MB48-240308-0019",
    model: "MB-48V-60Ah",
    city: "Hyderabad",
    date: "2026-11-22",
    status: "Rejected",
  },
  {
    claimNo: "WC-1006",
    serial: "MB12-240811-0340",
    model: "MB-12V-200Ah",
    city: "Kochi",
    date: "2026-12-01",
    status: "Inspection",
  },
  {
    claimNo: "WC-1007",
    serial: "MB12-240529-0094",
    model: "MB-12V-100Ah",
    city: "Ahmedabad",
    date: "2026-11-24",
    status: "Approved",
  },
  {
    claimNo: "WC-1008",
    serial: "MB24-240902-0156",
    model: "MB-24V-120Ah",
    city: "Jaipur",
    date: "2026-12-02",
    status: "New",
  },
  {
    claimNo: "WC-1009",
    serial: "MB12-240415-0061",
    model: "MB-12V-150Ah",
    city: "Coimbatore",
    date: "2026-11-20",
    status: "Rejected",
  },
  {
    claimNo: "WC-1010",
    serial: "MB12-240827-0289",
    model: "MB-12V-100Ah",
    city: "Nagpur",
    date: "2026-12-03",
    status: "Inspection",
  },
  {
    claimNo: "WC-1011",
    serial: "MB48-240614-0132",
    model: "MB-48V-60Ah",
    city: "Indore",
    date: "2026-11-26",
    status: "Approved",
  },
  {
    claimNo: "WC-1012",
    serial: "MB12-240918-0411",
    model: "MB-12V-80Ah",
    city: "Surat",
    date: "2026-12-04",
    status: "New",
  },
  {
    claimNo: "WC-1013",
    serial: "MB12-240705-0184",
    model: "MB-12V-200Ah",
    city: "Visakhapatnam",
    date: "2026-12-05",
    status: "Inspection",
  },
  {
    claimNo: "WC-1014",
    serial: "MB24-240521-0088",
    model: "MB-24V-120Ah",
    city: "Chandigarh",
    date: "2026-11-27",
    status: "Approved",
  },
  {
    claimNo: "WC-1015",
    serial: "MB12-241001-0507",
    model: "MB-12V-150Ah",
    city: "Lucknow",
    date: "2026-12-06",
    status: "New",
  },
];

let claims = loadClaims();
let messageTimer;

function loadClaims() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.length) return saved;
  } catch (error) {}
  return SAMPLE_CLAIMS.map((claim) => ({ ...claim }));
}

function saveClaims() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(claims));
}

function renderSummary() {
  const counts = { New: 0, Inspection: 0, Approved: 0, Rejected: 0 };
  claims.forEach((claim) => counts[claim.status]++);

  document.getElementById("count-total").textContent = claims.length;
  document.getElementById("count-new").textContent = counts.New;
  document.getElementById("count-inspection").textContent = counts.Inspection;
  document.getElementById("count-approved").textContent = counts.Approved;
  document.getElementById("count-rejected").textContent = counts.Rejected;
}

function actionButtons(claim) {
  if (claim.status === "New") {
    return `<button class="btn" type="button" data-action="Inspection" data-claim="${claim.claimNo}">Start inspection</button>`;
  }
  if (claim.status === "Inspection") {
    return `
      <div class="actions">
        <button class="btn approve" type="button" data-action="Approved" data-claim="${claim.claimNo}">Approve</button>
        <button class="btn reject" type="button" data-action="Rejected" data-claim="${claim.claimNo}">Reject</button>
      </div>`;
  }
  return '<span class="final">Finalised</span>';
}

function renderTable() {
  const query = document.getElementById("search-input").value.trim().toLowerCase();
  const status = document.getElementById("status-filter").value;
  const filtered = claims.filter((claim) => {
    const matchesText =
      !query ||
      claim.claimNo.toLowerCase().includes(query) ||
      claim.serial.toLowerCase().includes(query);
    return matchesText && (status === "All" || claim.status === status);
  });

  const tbody = document.getElementById("claims-table-body");
  tbody.innerHTML = filtered.map((claim) => `
    <tr>
      <td class="claim-no">${claim.claimNo}</td>
      <td class="serial">${claim.serial}</td>
      <td>${claim.model}</td>
      <td>${claim.city}</td>
      <td>${claim.date}</td>
      <td><span class="badge badge-${claim.status.toLowerCase()}">${claim.status}</span></td>
      <td>${actionButtons(claim)}</td>
    </tr>
  `).join("");

  document.getElementById("empty-state").hidden = filtered.length !== 0;
}

function showMessage(text) {
  const message = document.getElementById("status-message");
  message.textContent = text;
  message.hidden = false;
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => { message.hidden = true; }, 4000);
}

function updateClaim(claimNo, nextStatus) {
  const claim = claims.find((item) => item.claimNo === claimNo);
  if (!claim) return;

  const valid =
    (claim.status === "New" && nextStatus === "Inspection") ||
    (claim.status === "Inspection" &&
      (nextStatus === "Approved" || nextStatus === "Rejected"));
  if (!valid) return;

  if (nextStatus === "Approved" || nextStatus === "Rejected") {
    const word = nextStatus.toLowerCase();
    if (!confirm(`Are you sure you want to ${word} claim ${claim.claimNo}?`)) return;
  }

  claim.status = nextStatus;
  saveClaims();
  renderSummary();
  renderTable();
  showMessage(`Claim ${claim.claimNo} updated to ${nextStatus}.`);
}

document.getElementById("search-input").addEventListener("input", renderTable);
document.getElementById("status-filter").addEventListener("change", renderTable);

document.getElementById("claims-table-body").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (button) updateClaim(button.dataset.claim, button.dataset.action);
});

document.getElementById("current-date").textContent = new Date().toLocaleDateString("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

renderSummary();
renderTable();
