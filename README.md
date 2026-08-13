# Build Internship Referrals

A reusable Codex skill for relationship-first internship and graduate-role referral campaigns.

It helps research and score professional contacts, prepare ethical LinkedIn outreach, interpret replies, maintain an auditable Excel tracker, generate a synchronized CRM, and publish the CRM securely when explicitly requested.

## Features

- Evidence-based contact research and 10-point prioritization
- Relationship-stage detection and response classification
- Connection notes limited to 180 Unicode characters
- Advice-first follow-ups and informational-interview preparation
- Referral-readiness scoring with explicit approval gates
- Append-only Excel conversation tracking
- Screenshot-based conversation updates without inventing hidden context
- Excel-to-CRM generation and metric reconciliation
- Secure private CRM publishing with CSP and sandbox preservation
- Safeguards against spam, premature referral requests, credential access, and job submission

## Installation

Clone the repository into your Codex skills directory:

```bash
git clone https://github.com/Qushik/build-internship-referrals.git ~/.codex/skills/build-internship-referrals
```

Restart Codex or begin a new task so the skill catalog refreshes.

## Usage

Invoke the skill directly:

```text
Use $build-internship-referrals to assess this LinkedIn contact, prepare the appropriate outreach, and update my tracker.
```

The skill also triggers for contact scoring, LinkedIn connection notes, reply interpretation, referral-readiness decisions, Excel referral tracking, CRM synchronization, and secure CRM publishing.

## Repository structure

```text
SKILL.md
agents/openai.yaml
references/
  crm-and-publishing.md
  scoring-and-automation.md
  tracker-schema.md
scripts/
  check-message.mjs
```

## Message checker

Validate a LinkedIn connection note before using it:

```bash
node scripts/check-message.mjs --max 180 --text "Your message"
```

The script counts Unicode code points and exits unsuccessfully when the message exceeds the limit.

## Safety and privacy

This skill is designed for user-approved relationship building. It does not authorize:

- Accessing credentials, cookies, or unrelated private conversations
- Bypassing LinkedIn limits, warnings, CAPTCHAs, or access controls
- Sending referral requests without fresh approval
- Publishing private CRM data publicly without explicit approval
- Submitting job applications

Review generated messages and tracker changes before using them externally.

## License

MIT License. See [LICENSE](LICENSE).
