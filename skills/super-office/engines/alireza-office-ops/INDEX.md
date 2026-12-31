# alireza-office-ops — Skill Index

Upstream: https://github.com/alirezarezvani/claude-skills.git

Read **only** the specific `SKILL.md` needed for the current task.

## business-ops

| Skill | Entry | Purpose |
|---|---|---|
| `business-operations-skills` | [business-ops/business-operations-skills/SKILL.md](business-ops/business-operations-skills/SKILL.md) | Route internal operations requests to the right BizOps skill: process, vendors, capacity, internal comms, SOPs, procurement. Use whenever the user asks where the bottleneck is or about vendor health. |
| `capacity-planner` | [business-ops/capacity-planner/SKILL.md](business-ops/capacity-planner/SKILL.md) | Size an ops or support team and plan headcount: Erlang C queue models, utilization risk, hiring order. Use whenever the user asks how many agents or staff they need, if the team is overloaded, or who to hire first. |
| `internal-comms` | [business-ops/internal-comms/SKILL.md](business-ops/internal-comms/SKILL.md) | Use when announcing a reorg, tool rollout, policy change, leadership change, layoff or acquisition internally. Builds the announcement with change_announcement_builder.py and sequences it with comms_calendar_builder.py. |
| `knowledge-ops` | [business-ops/knowledge-ops/SKILL.md](business-ops/knowledge-ops/SKILL.md) | Use when writing, checking or cleaning up SOPs and runbooks. Generates them with sop_generator.py, checks 5W2H completeness and links with runbook_validator.py and ingests an existing knowledge base with kb_ingester.py. |
| `new-hire-onboarding` | [business-ops/new-hire-onboarding/SKILL.md](business-ops/new-hire-onboarding/SKILL.md) | Use when someone new is joining a team and the first day, first week or first 90 days need to go right: a 30/60/90-day onboarding plan for a new hire, a preboarding checklist before the start date (laptop, accounts, sign |
| `process-mapper` | [business-ops/process-mapper/SKILL.md](business-ops/process-mapper/SKILL.md) | Use when documenting an end-to-end business process (procurement, onboarding, handoffs) and finding where work waits. Maps it with process_documenter.py, measures stages with cycle_time_analyzer.py and finds bottlenecks  |
| `procurement-optimizer` | [business-ops/procurement-optimizer/SKILL.md](business-ops/procurement-optimizer/SKILL.md) | Cut spend on software and suppliers: SaaS audit, category spend review, slow purchasing cycles, supplier consolidation. Use whenever the user asks which tools or vendors to cut, where money goes, or why buying takes so l |
| `vendor-management` | [business-ops/vendor-management/SKILL.md](business-ops/vendor-management/SKILL.md) | Use when scoring or auditing vendors: scorecards, SLA compliance and service credits, third-party risk tier or a tier-1 vendor review. Runs vendor_scorer.py, sla_compliance_tracker.py and vendor_risk_classifier.py. |

## finance

| Skill | Entry | Purpose |
|---|---|---|
| `finance-skills` | [finance/finance-skills/SKILL.md](finance/finance-skills/SKILL.md) | Pick the right finance skill: ratios, DCF, forecasts (financial-analyst), ARR, churn, CAC, LTV (saas-metrics-coach), month-end-close. Use whenever a finance ask is vague. |
| `financial-analyst` | [finance/financial-analyst/SKILL.md](finance/financial-analyst/SKILL.md) | Analyze financial statements, value a company with a DCF, explain budget variance, build rolling forecasts. Use whenever the user asks what a business is worth or why spend missed budget. |
| `month-end-close` | [finance/month-end-close/SKILL.md](finance/month-end-close/SKILL.md) | Use when running, planning or speeding up a month-end (or quarter-end) close — building or reviewing the close checklist and calendar, reconciling a bank statement or sub-ledger to the general ledger, writing or reviewin |
| `month-end-close` | [finance/month-end-close/skills/month-end-close/SKILL.md](finance/month-end-close/skills/month-end-close/SKILL.md) | Use when running, planning or speeding up a month-end (or quarter-end) close — building or reviewing the close checklist and calendar, reconciling a bank statement or sub-ledger to the general ledger, writing or reviewin |
| `passive-deal-screener` | [finance/passive-deal-screener/SKILL.md](finance/passive-deal-screener/SKILL.md) | Use when a passive investor shares a private deal (syndication, preferred equity, bridge fund, private credit) to screen as an LP. Stress-tests it, computes fee drag with fee_drag_calculator.py and compares terms with be |
| `saas-metrics-coach` | [finance/saas-metrics-coach/SKILL.md](finance/saas-metrics-coach/SKILL.md) | Use when someone shares SaaS revenue or customer numbers, or asks about ARR, MRR, churn, LTV, CAC, NRR or how their SaaS is doing. Computes metrics with metrics_calculator.py, quick ratio and unit economics. |
| `stock-analysis` | [finance/stock-analysis/SKILL.md](finance/stock-analysis/SKILL.md) | Analyze, research or value a listed stock or company (US, global, NSE or BSE) with verified data, ratios, scores and valuation. Use whenever asked if a stock is a buy, what it is worth, or how a company looks. |

## legal-exec

| Skill | Entry | Purpose |
|---|---|---|
| `general-counsel-advisor` | [legal-exec/general-counsel-advisor/skills/general-counsel-advisor/SKILL.md](legal-exec/general-counsel-advisor/skills/general-counsel-advisor/SKILL.md) | Legal review of contracts and term sheets (MSA, SaaS, NDA, DPA, employment), IP strategy and regulatory exposure (HIPAA, GDPR, FDA, fintech). Use whenever the user asks if a contract is risky or what to watch in a deal;  |

## productivity

| Skill | Entry | Purpose |
|---|---|---|
| `inbox-setup` | [productivity/email/skills/inbox-setup/SKILL.md](productivity/email/skills/inbox-setup/SKILL.md) | Use when setting up email triage for the first time, before inbox-triage, or when priorities change. Interviews the user one question at a time and writes the knowledge base inbox-triage reads, validated with kb_validato |
| `inbox-triage` | [productivity/email/skills/inbox-triage/SKILL.md](productivity/email/skills/inbox-triage/SKILL.md) | Use when the user wants their inbox processed ('triage my inbox', 'check my email'). Classifies recent mail with the inbox-setup knowledge base, drafts replies it never sends (checked by draft_safety_validator.py) and re |
| `meetings` | [productivity/meetings/skills/meetings/SKILL.md](productivity/meetings/skills/meetings/SKILL.md) | Use when someone wants to decide whether a meeting is worth calling, price a meeting in dollars, build a timeboxed agenda with desired outcomes, or turn messy meeting notes into owned action items — or says "should this  |
| `weekly-review` | [productivity/weekly-review/skills/weekly-review/SKILL.md](productivity/weekly-review/skills/weekly-review/SKILL.md) | Use when someone wants to run a weekly review, close open loops, audit stalled projects and commitments, get their system back to trusted, restart a lapsed review habit, or says "/cs-weekly-review". Walks David Allen's t |

## project-mgmt

| Skill | Entry | Purpose |
|---|---|---|
| `atlassian-admin` | [project-mgmt/atlassian-admin/SKILL.md](project-mgmt/atlassian-admin/SKILL.md) | Use for Atlassian org administration: Jira or Confluence users and groups, permissions, SSO, marketplace apps or security policy. Audits permissions with permission_audit_tool.py. |
| `atlassian-templates` | [project-mgmt/atlassian-templates/SKILL.md](project-mgmt/atlassian-templates/SKILL.md) | Use when creating or changing Jira or Confluence templates, blueprints or page layouts for reuse across the org. Scaffolds them with template_scaffolder.py. |
| `confluence-expert` | [project-mgmt/confluence-expert/SKILL.md](project-mgmt/confluence-expert/SKILL.md) | Use when building or restructuring a Confluence space: page hierarchy, permissions, templates, Jira macros or a content audit. Generates structure with space_structure_generator.py and audits with content_audit_analyzer. |
| `jira-expert` | [project-mgmt/jira-expert/SKILL.md](project-mgmt/jira-expert/SKILL.md) | Jira setup and queries: JQL, workflows, custom fields, automation, dashboards. Use whenever the user needs a Jira search, filter, dashboard or rule set up, or a workflow fixed. |
| `meeting-analyzer` | [project-mgmt/meeting-analyzer/SKILL.md](project-mgmt/meeting-analyzer/SKILL.md) | Use when the user shares meeting transcripts (.vtt, .srt, .txt, Otter, Granola, Zoom) or asks how they come across in meetings. Measures speaking ratio, filler words and avoidance patterns and gives coaching. |
| `pm-skills` | [project-mgmt/pm-skills/SKILL.md](project-mgmt/pm-skills/SKILL.md) | Router for project-management skills: sprints, portfolio health, Jira, Confluence, stakeholder comms, plus a delivery loop. Use whenever a delivery request is unclear about which PM skill fits, or the user asks to run a  |
| `scrum-master` | [project-mgmt/scrum-master/SKILL.md](project-mgmt/scrum-master/SKILL.md) | Use for sprint and team analytics: velocity forecasts, sprint health, retrospectives, burndown or blockers. Forecasts with velocity_analyzer.py (Monte Carlo), scores with sprint_health_scorer.py and tracks retro actions  |
| `senior-pm` | [project-mgmt/senior-pm/SKILL.md](project-mgmt/senior-pm/SKILL.md) | Project and portfolio management for multi-workstream programs: plans, status reports, risk registers, capacity, executive reporting. Use whenever the user asks how a project is tracking, what the risks are or who has ca |
| `team-communications` | [project-mgmt/team-communications/SKILL.md](project-mgmt/team-communications/SKILL.md) | Use for any internal communication: 3P updates, weekly or status reports, newsletters, FAQs, incident reports, leadership updates ('write my update'). Drafts it in the right format for the audience. |
