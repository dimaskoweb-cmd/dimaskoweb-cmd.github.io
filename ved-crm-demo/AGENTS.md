# AGENTS.md — VED-CRM MVP

Instructions for an AI coding assistant (Claude Code, Cursor, Copilot, Codex and similar) that builds the VED-CRM MVP. A human IT owner supervises the work and makes all infrastructure decisions.

Read in this order:
1. `docs/TZ.md` — the specification (Russian). Sections 2, 3, 5 and 6 are normative.
2. `index.html` — clickable prototype. Treat it as an executable spec for UI and behaviour: role matrix (`ROLES`), alert rules (`stageAlert`, `dealAlert`), document versioning (`genDocs`), tender scoring (`drawTenderTable`). Do not copy its code into production; it is a single-file demo with in-memory state.
3. This file.

---

## 0. Before writing code — ask the IT owner

Do not choose these yourself. Ask, record the answers in `docs/DECISIONS.md`, then start.

1. Stack (language, framework, database). If the owner has no preference, propose two options with trade-offs and wait.
2. Hosting: cloud region / on-premise. File storage: S3-compatible or file server.
3. Authentication for staff (SSO / AD / local accounts) and for external parties (accounts vs token links with expiry).
4. Retention period for deal documents.
5. Whether 1C / bank integration is in scope for the MVP (default: no).

## 1. Non-negotiable rules

- **Server-side authorisation.** Every read and write is checked against the role × stage matrix (TZ §3). Hiding UI elements is not access control.
- **Deal scoping.** Supplier, carrier and broker users see only deals linked to their `party_id`. A carrier sees a tender it was invited to.
- **Append-only event log.** Every change of stage status, date, document, approval, payment status and bid writes an `event` row (actor, action, payload, timestamp). No updates or deletes on `event`.
- **Immutable document versions.** Uploading creates a new `document_version`; old versions are never overwritten. A new version resets approval to `pending`. Store a SHA-256 of each file.
- **Approval is manual** and only by the trade manager role (`admin`).
- **Blind tender.** Until `opens_at + reveal_after_h`, the API must not return other carriers' bid values to a carrier — not even in network payloads. After reveal, carriers see bids under numbers only; carrier names only for `admin` and `owner`.
- **Supplier item whitelist.** A supplier can put on an invoice only items from its `party_item` list. Enforce on the server.
- **No automatic money recalculation** after weight correction (stage 9).
- **Deadlines are data**, never hard-coded: per-profile default durations, per-deal overrides, warning period and weight tolerance are settings.
- **i18n**: all UI strings in RU / EN / ZH resource files; no strings in code. Item names stored in three languages.
- **No real personal data in seeds or tests.** Use fictional parties like the prototype.
- **Flags, not blocks.** UNK (rub value ≥ limit and no UNK on the contract), contract expired, amendment needed, HS code not confirmed by broker — shown as flags. The only hard block: changed bank details on an invoice without an amendment or official letter.
- **Invoice = PO.** Invoice lines, quantities and prices must equal the PO lines (strict balance); shipment invoices sum to the invoice.

## 2. Data model (minimum)

```
deal(id 'DEAL-YYYY-NNN[-k]', parent_id, profile, transport, supplier_id, carrier_id, broker_id,
     value, currency, status, created_at, archived_at)
stage(deal_id, n 1..12, status todo|active|done, plan_date, fact_date, confirmed_by, responsible_role)
document(id, deal_id, stage_n, type, current_version_id)
document_version(id, document_id, ver, file_uri, sha256, uploaded_by, uploaded_at,
                 approval pending|approved|rejected, approved_by, approved_at)
payment(id, deal_id, kind, amount, currency, status due|partial|paid, paid_date, set_by)
party(id, kind supplier|carrier|broker|consignee, name, country, lang)
item(id, name_ru, name_en, name_zh, hs_code, unit)
party_item(party_id, item_id)
tender(id, deal_id, opens_at, reveal_after_h default 48, weights jsonb)
bid(id, tender_id, carrier_id, price, transit_days, deferral_days, entered_by, created_at)
event(id, deal_id, stage_n, actor_id, action, payload, at)
user(id, role admin|production|supplier|carrier|broker|consignee|owner, party_id)
request(id 'R-YYYY-NNN', author_id, need_by, status)  request_line(id, request_id, item_id, qty, po_deal_id)
contract(id, supplier_id, unk, valid_to)
hs_case(id, item_id, ai_code, broker_code, reason, at)
settings(key, value)
step(deal_id, key, stage_n, role, after, done, by, at, data, rejected, comment)
```

## 3. Build order

1. Skeleton: auth, roles, `party`, `user`, `settings`, `event`.
2. Deals and stages: CRUD, split into sub-deals, stage dates, plan/fact, role × stage permissions.
3. Registry: list with hierarchy, filters, role scoping.
4. Documents: upload, versions, approval, per-stage visibility, ZIP export.
5. Payments: manual statuses with per-role visibility and edit rights.
6. Alerts: computation, registry filter, notifications.
7. Tender: link invitations, blind bids, reveal timer, weighted scoring, nomination.
8. Partner UI in Chinese.

## 4. Acceptance tests & 5. Out of scope

See `docs/TZ.md` and `docs/FLOW.md` for full acceptance criteria and MVP boundaries.