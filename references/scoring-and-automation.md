# Scoring and automation rules

## Contact score (10 points)

Use only verified evidence and record each component separately:

- Shared institution or authentic background: 0–2
- Technical-discipline relevance: 0–2
- Company or target-role relevance: 0–2
- Geographic relevance: 0–1
- Career-stage accessibility: 0–1
- Evidence of mentoring or useful professional activity: 0–1
- Plausible future referral usefulness: 0–1

Interpret totals as 8–10 Priority, 5–7 Strategic, 3–4 Secondary, and 0–2 Low priority. A high score does not authorize a referral request.

## Referral-readiness score (10 points)

Use binary tracker inputs:

- Contact replied: 1
- Meaningful two-way exchange: 2
- Informational conversation completed: 2
- Contact understands the candidate's background: 1
- Suitable live role verified: 1
- Credible candidate fit verified: 2
- Current resume and referral package ready: 1

Require 8/10 plus all stated eligibility gates before marking Referral eligible.

## Response classification and action

- Warm acceptance: thank them and ask one relevant, low-pressure question.
- Polite acceptance: thank them; do not immediately request a call unless their wording invites discussion.
- Open to conversation: propose two or three reasonable time windows or accept theirs.
- Advice only: acknowledge the specific advice and explain one intended action.
- Referral-ready: verify the role and package, then obtain fresh approval before asking.
- Busy/postpone: acknowledge and record their suggested timing; do not chase early.
- Decline: thank them once and close the contact.
- No response: wait the campaign interval; follow up only within the approved limit.
- Do-not-contact: close immediately and suppress all future automation.

## Company saturation checks

Flag Needs review when any condition is true:

- The canonical profile URL already exists.
- The same person has an open invitation or unanswered message.
- More than seven active contacts exist at one company without a documented exception.
- More than two active senior sponsors exist at one company.
- Two proposed notes use substantially identical wording for the same company.

## Campaign approval fields

Require Campaign ID, target companies, permitted contact types, permitted message types, approved template or variation boundaries, maximum new messages per day, maximum follow-ups, minimum wait interval, start date, end date, private-message sync permission, automatic-send permission, approval timestamp, and approval status.

Pause automation when approval expires, a company or contact type falls outside scope, a message materially changes purpose, a referral request is proposed, a platform warning appears, or tracker state cannot be confirmed.

## Quality gates

Reject a message when it:

- Uses a fact without a recorded source
- Says `impressive profile`, `inspiring journey`, or similarly generic praise without specifics
- Requests both a call and a referral
- Contains a referral request in a connection note
- Exceeds the applicable character limit
- Repeats a recent company message with only the name changed
- Uses manipulative urgency, entitlement, or pressure
- Contains spelling, grammar, recipient-name, or company errors

## Automatic-send verification

Before sending, require all of these to be true: active approval, recipient in scope, allowed message type, verified identity, current stage allows the message, no stop flag, no duplicate, follow-up count below limit, wait interval satisfied, daily cap available, quality gates passed, and exact message stored as Approved.

After sending, verify the message is visibly present. Log Sent only after verification; otherwise log Failed or Needs review without retrying blindly.
