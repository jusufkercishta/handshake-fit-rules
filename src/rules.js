// Fit rules: the logic behind the prototype. Nothing in this file touches the
// page, so it can be tested on its own (see tests/rules.test.js).
//
// A rule never answers just "yes, hide it". It returns the evidence it found
// in the posting, so the student can check the reason. No evidence, no match.

function sentences(text) {
  return text.split(/(?<=[.!?])\s+/);
}

function findSentence(text, test) {
  return sentences(text).find(test) || null;
}

const RULES = {
  internship: {
    reason: "It isn't really an internship",
    chip: "Real internships only",
    // "Full-time" alone isn't enough: many summer internships are 40 hours a week.
    findEvidence(job) {
      return findSentence(job.description, (s) =>
        /\bpermanent\b|\bcareer position\b/i.test(s) && !/\bnot (a )?permanent\b/i.test(s));
    },
  },
  major: {
    reason: "It has nothing to do with my major",
    chip: "Related to my major",
    // An "All majors" job stays if the work itself is related to the major.
    findEvidence(job, student) {
      if (job.majors.includes(student.major)) return null;
      if (student.relatedFunctions.includes(job.jobFunction)) return null;
      return `Listed for ${job.majors.join(", ").toLowerCase()}, but the job function is ${job.jobFunction}.`;
    },
  },
  experience: {
    reason: "It asks for work experience I don't have",
    chip: "No experience required",
    findEvidence(job) {
      return findSentence(job.description, (s) => {
        const match = s.match(/(\d+)\+?\s+years?\b.*\bexperience/i);
        return match !== null && Number(match[1]) >= 1;
      });
    },
  },
  commission: {
    reason: "The pay is commission only",
    chip: "No commission-only pay",
    findEvidence(job) {
      return findSentence(job.description, (s) => /\bcommission only\b|\b100% commission\b/i.test(s));
    },
  },
};

function emptyState() {
  return {
    rules: [],  // ids of rules that are on
    hidden: [], // ids of jobs hidden one at a time
    kept: [],   // ids of jobs the student brought back; these beat every rule
  };
}

// Why is this job hidden? An empty list means it is showing.
function hiddenReasons(job, state, student) {
  if (state.kept.includes(job.id)) return [];
  const reasons = state.rules
    .map((id) => ({ rule: id, evidence: RULES[id].findEvidence(job, student) }))
    .filter((r) => r.evidence);
  if (reasons.length === 0 && state.hidden.includes(job.id)) {
    reasons.push({ rule: null, evidence: "You hid this job." });
  }
  return reasons;
}

function splitJobs(jobs, state, student) {
  const visible = [];
  const hidden = [];
  for (const job of jobs) {
    const reasons = hiddenReasons(job, state, student);
    if (reasons.length) hidden.push({ job, reasons });
    else visible.push(job);
  }
  return { visible, hidden };
}

// Hide one job, and turn on a rule if the student gave a reason.
function hideJob(state, jobId, ruleId) {
  return {
    rules: ruleId && !state.rules.includes(ruleId) ? [...state.rules, ruleId] : state.rules,
    hidden: [...new Set([...state.hidden, jobId])],
    kept: state.kept.filter((id) => id !== jobId),
  };
}

function keepJob(state, jobId) {
  return {
    ...state,
    hidden: state.hidden.filter((id) => id !== jobId),
    kept: [...new Set([...state.kept, jobId])],
  };
}

function removeRule(state, ruleId) {
  return { ...state, rules: state.rules.filter((id) => id !== ruleId) };
}

// The other jobs a choice would hide, worked out before anything changes.
function previewHide(jobs, state, student, jobId, ruleId) {
  const before = new Set(splitJobs(jobs, state, student).visible.map((j) => j.id));
  return splitJobs(jobs, hideJob(state, jobId, ruleId), student).hidden
    .filter(({ job }) => before.has(job.id) && job.id !== jobId);
}

if (typeof module !== "undefined") {
  module.exports = { RULES, emptyState, hiddenReasons, splitJobs, hideJob, keepJob, removeRule, previewHide };
}
