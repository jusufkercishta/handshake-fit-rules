# Fit rules: a smarter "Hide job" for Handshake

A prototype by Jusuf Kercishta. All data is made up, and this project is not affiliated with Handshake.

**The problem.** When I was looking for summer internships, my results kept including entry-level jobs and roles that had nothing to do with my filters or my major.

## What it does and how to run it

Handshake already lets students hide a job. This version asks **why**, and uses the answer:

1. Click the X on a job, or **Not a fit**.
2. Pick a reason. If the posting backs one up, it's suggested first, with the sentence it came from.
3. See which other jobs have the same problem before anything is hidden.
4. The reason becomes a rule next to your filters. You can undo it, remove it, or bring back a single job.

To run it, open `index.html` in a browser. There is nothing to install or build.

To run the tests, use `node --test` with Node 20 or newer.

| File | What's in it |
| --- | --- |
| `src/data.js` | The made-up student and 16 job postings |
| `src/rules.js` | The rules and hide/undo logic, with no page code |
| `src/app.js` | Drawing the page and handling clicks |
| `tests/rules.test.js` | Tests for the rules |

## How I worked with AI

I picked the problem from my own internship search, and chose this direction from a few options Claude suggested. Claude then designed the flow, wrote the code, the tests, the sample data and the first draft of this README, and tested it in a browser.

## One choice in my code

A rule doesn't return true or false. It returns the evidence it found in the posting, or nothing (`findEvidence` in `src/rules.js`).

A rule that hides jobs will sometimes be wrong, and a student could miss a good internship without knowing. Returning the evidence means the page can always show why a job was hidden, so a mistake is easy to spot and reverse.

It also shaped the rules. "Full-time" isn't enough to call something a fake internship, because many summer internships are 40 hours a week. The rule looks for words like "permanent" instead.

The trade-off is that simple text patterns miss unusual wording. A production version would need a better way to read postings, but it could still return evidence in the same form.

## Assumptions I made

- Bad matches get past the filters because of how employers tag jobs, such as marking a permanent job "Internship" or choosing "All majors". I can't see Handshake's data, so I haven't confirmed this.
- Which job functions relate to a major is a short list I typed in for one student. The real feature would need this for every major.
- The filters at the top are fixed, and Apply is turned off. Search, Save, hiding, rules and undo all work.
- Rules are saved in your browser only. In the real product they would belong to your account.
