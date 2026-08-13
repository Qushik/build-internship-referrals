# Excel tracker schema

Create one `.xlsx` workbook with these sheets. Use formulas for derived values, data validation for controlled fields, filters, frozen headers, source URLs, and an append-only conversation log.

## Dashboard

Show formula-driven counts for total contacts, priority contacts, invitations, replies, calls, referral-eligible contacts, referrals, closed contacts, overdue follow-ups, messages sent, and response rate. Add a compact relationship-stage summary and company summary.

## Contacts

One row per canonical profile. Include Contact ID, name, LinkedIn URL, company, role, location, primary classification, relationship stage, seven score components, total score, priority band, seven readiness inputs, readiness score, referral eligibility, verified personalization evidence, evidence source URL, source status, last interaction, next follow-up, follow-up count, stop flag, next action, campaign ID, and notes.

Calculate total contact score and readiness score from visible component cells. Calculate referral eligibility from readiness, live-role, fit, and stop status rather than typing it manually.

## Conversations

Append one row for every draft, approval, send, receipt, or failed attempt. Include Interaction ID, Contact ID, timestamp, direction, channel, message type, status, exact message text, character count, response classification, campaign ID, source or evidence, next action, logged by, and notes.

Never overwrite older messages. A drafted note is not Sent. Private message text may be stored only when campaign approval allows syncing.

## Campaigns

Include all campaign-approval fields from the scoring reference plus current status and notes. Automatic sending must reference one Active, unexpired campaign row.

## Companies

Summarize company, active contacts, recent graduates, discipline engineers, alumni, managers, recruiters, senior sponsors, saturation status, and recommended gap. Use formulas from Contacts where practical.

## Lists & Rules

Store controlled values and scoring definitions used by formulas and validations. Keep this sheet visible so the workbook is auditable.

## Update sequence

1. Upsert the canonical contact row without deleting history.
2. Append conversation events in timestamp order.
3. Update relationship and response classification.
4. Recalculate contact score, readiness, next action, follow-up state, company saturation, and dashboard metrics.
5. Confirm the interaction text and status match what visibly occurred.

## CRM synchronization fields

When a CRM is generated or refreshed, maintain an auditable synchronization record in the workbook or a companion manifest containing:

- Snapshot timestamp and timezone
- Workbook source path or approved file reference
- Workbook content hash or stable version identifier when available
- CRM artifact identifier and deployed production URL when published
- Synchronization status: Current, Stale, Partial, Needs review, or Blocked
- Counts for contacts, stages, priority bands, sent messages, received replies, and referral-eligible contacts
- Last successful reconciliation timestamp
- Any conflicts, omitted private fields, or access limitations

The CRM must derive contact IDs, interaction IDs, scores, readiness, stages, and next actions from the workbook. Never generate new IDs for existing records or collapse multiple conversation events into one editable message.
