// Run with: node --test
const test = require("node:test");
const assert = require("node:assert");
const { JOBS, STUDENT } = require("../src/data.js");
const R = require("../src/rules.js");

const evidence = (rule, job) =>
  R.RULES[rule].findEvidence({ majors: ["All majors"], jobFunction: "Sales", description: "", ...job }, STUDENT);
const ids = (list) => list.map((x) => (x.job || x).id);

test("a permanent job is caught, a 40-hour summer internship is not", () => {
  assert.ok(evidence("internship", { description: "This is a permanent role." }));
  assert.equal(evidence("internship", { description: "Full-time hours, 40 a week, for 12 weeks." }), null);
  assert.equal(evidence("internship", { description: "This is not a permanent role." }), null);
});

test("an all-majors job stays when the work is related", () => {
  assert.ok(evidence("major", { jobFunction: "Marketing" }));
  assert.equal(evidence("major", { jobFunction: "Software" }), null);
  assert.equal(evidence("major", { majors: ["Electrical Engineering"], jobFunction: "Sales" }), null);
});

test("experience needs a number of years", () => {
  assert.ok(evidence("experience", { description: "You need 2+ years of experience." }));
  assert.equal(evidence("experience", { description: "No experience needed." }), null);
  assert.equal(evidence("experience", { description: "0 years of experience is fine." }), null);
});

test("evidence is quoted from the posting", () => {
  const job = JOBS.find((j) => j.id === 5);
  assert.ok(job.description.includes(R.RULES.experience.findEvidence(job, STUDENT)));
});

test("the preview matches what actually gets hidden", () => {
  for (const rule of [...Object.keys(R.RULES), null]) {
    const state = R.emptyState();
    const preview = ids(R.previewHide(JOBS, state, STUDENT, 1, rule));
    const after = ids(R.splitJobs(JOBS, R.hideJob(state, 1, rule), STUDENT).hidden).filter((id) => id !== 1);
    assert.deepEqual(preview, after);
  }
});

test("a kept job beats every rule, and removing a rule brings jobs back", () => {
  let state = R.hideJob(R.emptyState(), 1, "internship");
  state = R.keepJob(state, 5);
  assert.ok(ids(R.splitJobs(JOBS, state, STUDENT).visible).includes(5));
  state = R.removeRule(state, "internship");
  assert.deepEqual(ids(R.splitJobs(JOBS, state, STUDENT).hidden), [1]);
});

test("with every rule on, only relevant internships are left", () => {
  const state = { ...R.emptyState(), rules: Object.keys(R.RULES) };
  assert.deepEqual(ids(R.splitJobs(JOBS, state, STUDENT).visible), [2, 6, 8, 11, 13, 15]);
});
