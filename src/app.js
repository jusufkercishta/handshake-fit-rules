// Draws the page and handles clicks. The decisions live in rules.js.

const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "fit-rules-state";

let state = loadState();
let selectedId = JOBS[0].id;
let query = "";
let notice = null; // { text, undoTo, selectedId } after a change
const saved = new Set();

// Storage can be blocked (private windows), so the demo also works without it.
function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored && [stored.rules, stored.hidden, stored.kept].every(Array.isArray)) {
      return { ...stored, rules: stored.rules.filter((id) => RULES[id]) };
    }
  } catch { /* fall through to a fresh start */ }
  return emptyState();
}

function setState(next, text) {
  notice = text ? { text, undoTo: state, selectedId } : null;
  state = next;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* not saved */ }
  render();
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const logo = (job) => `<span class="logo" style="background:${job.color}" aria-hidden="true">${esc(job.employer[0])}</span>`;
const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg>';
const quote = (r) => (r.rule === null || r.rule === "major" ? esc(r.evidence) : `The posting says: “${esc(r.evidence)}”`);

function render() {
  const { visible, hidden } = splitJobs(JOBS, state, STUDENT);
  const shown = visible.filter((j) =>
    `${j.title} ${j.employer} ${j.description}`.toLowerCase().includes(query));
  if (!shown.some((j) => j.id === selectedId)) selectedId = shown.length ? shown[0].id : null;

  $("rules").innerHTML = state.rules.map((id) =>
    `<span class="chip">${RULES[id].chip}<button type="button" data-remove="${id}" aria-label="Remove rule: ${RULES[id].chip}">${X}</button></span>`).join("");

  $("count").innerHTML = `<span>${plural(shown.length, "job")}</span>` +
    (hidden.length ? `<button type="button" class="link" data-review>${hidden.length} hidden</button>` : "");

  $("notice").innerHTML = notice
    ? `<div class="notice">${esc(notice.text)}<div><button type="button" class="link" data-undo>Undo</button>${hidden.length ? '<button type="button" class="link" data-review>See what was hidden</button>' : ""}</div></div>`
    : "";

  $("cards").innerHTML = shown.map((job) => `
    <li class="card ${job.id === selectedId ? "on" : ""}">
      <button type="button" class="open" data-open="${job.id}" ${job.id === selectedId ? 'aria-current="true"' : ""}>
        ${logo(job)}
        <span>
          <span class="meta">${esc(job.employer)}</span>
          <span class="title">${esc(job.title)}</span>
          <span class="meta">${esc(job.pay)} · Internship</span>
          <span class="meta">${esc(job.location)} · ${esc(job.posted)}</span>
        </span>
      </button>
      <button type="button" class="x" data-hide="${job.id}" aria-label="Hide ${esc(job.title)}" title="Hide job">${X}</button>
    </li>`).join("") || '<li class="empty">No jobs match. Try another search, or remove a rule above.</li>';

  renderDetail(JOBS.find((j) => j.id === selectedId));
}

function renderDetail(job) {
  if (!job) {
    $("detail").innerHTML = '<button type="button" class="btn back" data-back>Back to jobs</button><p class="empty">Pick a job to see its details.</p>';
    return;
  }
  $("detail").innerHTML = `
    <button type="button" class="btn back" data-back>Back to jobs</button>
    <div class="employer">${logo(job)}${esc(job.employer)}</div>
    <h1>${esc(job.title)}</h1>
    <p class="meta">Posted ${esc(job.posted)} · Apply by ${esc(job.deadline)}</p>
    <div class="actions">
      <button type="button" class="btn main" data-apply>Apply</button>
      <button type="button" class="btn" data-save="${job.id}" aria-pressed="${saved.has(job.id)}">${saved.has(job.id) ? "Saved" : "Save"}</button>
      <button type="button" class="btn" data-hide="${job.id}">Not a fit</button>
    </div>
    <dl class="facts">
      <div><dt>Pay</dt><dd>${esc(job.pay)}</dd></div>
      <div><dt>Location</dt><dd>${esc(job.location)}</dd></div>
      <div><dt>Job type, set by employer</dt><dd>Internship</dd></div>
      <div><dt>Majors, set by employer</dt><dd>${esc(job.majors.join(", "))}</dd></div>
      <div><dt>Job function</dt><dd>${esc(job.jobFunction)}</dd></div>
    </dl>
    <h2>What they're looking for</h2>
    <p>${esc(job.description)}</p>`;
}

function openHideDialog(jobId) {
  const job = JOBS.find((j) => j.id === jobId);
  const options = Object.keys(RULES)
    .filter((id) => !state.rules.includes(id))
    .map((id) => ({ id, evidence: RULES[id].findEvidence(job, STUDENT) }))
    .sort((a, b) => Boolean(b.evidence) - Boolean(a.evidence)); // reasons with evidence first

  $("hide-dialog").innerHTML = `
    <div class="head"><h2 id="hide-title">Why isn't this a fit?</h2><p>${esc(job.title)}, ${esc(job.employer)}</p>
      <button type="button" class="x" data-close aria-label="Close">${X}</button></div>
    <div class="body">
      <fieldset aria-labelledby="hide-title">
        ${options.map((o) => `<label class="reason"><input type="radio" name="reason" value="${o.id}"><b>${RULES[o.id].reason}</b>
          ${o.evidence ? `<span class="quote">${quote({ rule: o.id, evidence: o.evidence })}</span>` : ""}</label>`).join("")}
        <label class="reason"><input type="radio" name="reason" value=""><b>Something else, just hide this one</b></label>
      </fieldset>
      <div id="preview" role="status"></div>
    </div>
    <div class="foot"><button type="button" class="btn" data-close>Cancel</button>
      <button type="button" class="btn main" data-confirm="${jobId}">Hide this job</button></div>`;
  // Suggest a reason only when the posting backs it up.
  const inputs = [...$("hide-dialog").querySelectorAll("input")];
  (options[0]?.evidence ? inputs[0] : inputs.at(-1)).checked = true;
  updatePreview(jobId);
  $("hide-dialog").showModal();
}

const chosenRule = () => $("hide-dialog").querySelector("input:checked").value || null;

function updatePreview(jobId) {
  const others = previewHide(JOBS, state, STUDENT, jobId, chosenRule());
  $("preview").innerHTML = others.length ? `<div class="preview">
      <p>This also hides ${plural(others.length, "job")} with the same problem</p>
      <ul>${others.map(({ job }) => `<li>${esc(job.title)}<span>${esc(job.employer)}</span></li>`).join("")}</ul></div>` : "";
  $("hide-dialog").querySelector("[data-confirm]").textContent =
    others.length ? `Hide ${others.length + 1} jobs` : "Hide this job";
}

function confirmHide(jobId) {
  const rule = chosenRule();
  const total = previewHide(JOBS, state, STUDENT, jobId, rule).length + 1;
  $("hide-dialog").close();
  document.body.classList.remove("show-detail");
  setState(hideJob(state, jobId, rule),
    `Hid ${plural(total, "job")}.` + (rule ? ` New rule: ${RULES[rule].chip.toLowerCase()}.` : ""));
  $("cards").parentElement.scrollTop = 0;
}

function renderReview() {
  const { hidden } = splitJobs(JOBS, state, STUDENT);
  $("review-dialog").innerHTML = `
    <div class="head"><h2 id="review-title">Hidden jobs</h2><p>Bring back anything we got wrong. Your rules stay on.</p>
      <button type="button" class="x" data-close aria-label="Close">${X}</button></div>
    <div class="body">${hidden.map(({ job, reasons }) => `
      <div class="row"><div><b class="title">${esc(job.title)}</b><div class="meta">${esc(job.employer)}</div>
        ${reasons.map((r) => `<div class="meta">${quote(r)}</div>`).join("")}</div>
        <button type="button" class="btn" data-keep="${job.id}" aria-label="Bring back ${esc(job.title)}">Bring back</button></div>`).join("")
      || '<p class="meta">Nothing is hidden.</p>'}</div>`;
}

// One click handler for the page: each button says what it does in a data attribute.
document.addEventListener("click", (event) => {
  if (event.target.tagName === "DIALOG") return event.target.close(); // backdrop
  const button = event.target.closest("button");
  if (!button) return;
  const d = button.dataset;

  if (d.open) {
    selectedId = Number(d.open);
    render();
    document.body.classList.add("show-detail");
    $("detail").scrollTop = 0;
    $("detail").focus();
  } else if (d.hide) openHideDialog(Number(d.hide));
  else if (d.confirm) confirmHide(Number(d.confirm));
  else if (d.remove) setState(removeRule(state, d.remove), `Removed the rule: ${RULES[d.remove].chip.toLowerCase()}.`);
  else if (d.keep) { setState(keepJob(state, Number(d.keep))); renderReview(); $("review-dialog").querySelector("button").focus(); }
  else if (d.save) { const id = Number(d.save); saved.has(id) ? saved.delete(id) : saved.add(id); render(); $("detail").querySelector("[data-save]").focus(); }
  else if ("undo" in d) { selectedId = notice.selectedId; setState(notice.undoTo); }
  else if ("review" in d) { renderReview(); $("review-dialog").showModal(); }
  else if ("close" in d) button.closest("dialog").close();
  else if ("back" in d) document.body.classList.remove("show-detail");
  else if ("apply" in d) button.textContent = "Applying is off in this prototype";
  else if (button.id === "reset") { selectedId = JOBS[0].id; query = $("search").value = ""; saved.clear(); setState(emptyState()); }
});

$("hide-dialog").addEventListener("change", () =>
  updatePreview(Number($("hide-dialog").querySelector("[data-confirm]").dataset.confirm)));

$("search").addEventListener("input", (event) => {
  query = event.target.value.trim().toLowerCase();
  render();
});

$("avatar").textContent = STUDENT.initials;
$("avatar").title = `${STUDENT.name} (made up)`;
render();
