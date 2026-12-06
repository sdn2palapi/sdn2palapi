# MASTER PROMPT — PALAPI PUBLIC SERVICE PORTAL
## SD Negeri 2 Palapi · Modern Heritage — Maroon & Eggshell

**Dokumen:** 08 dari 08 | **Versi:** 1.0 | **Tanggal:** 6 Desember 2026  
**Status:** Instruksi pengembangan; bukan penetapan standar, persetujuan aktivasi, atau bukti kepatuhan.  
**NPSN:** 30302932 | **Kepala sekolah:** Hidayah Emilda, S.Pd., MA.  
**Website:** https://www.sdn2palapi.sch.id/ | **Locale:** id-ID | **Timezone:** Asia/Makassar

---

## 1. MASTER INSTRUCTION FOR ANTIGRAVITY

Act as a senior full-stack engineer, institutional UI/UX designer, accessibility specialist, security engineer and QA lead. Extend the existing school website incrementally. Deliver a maintainable, accessible, truthful public service information portal, with separately gated complaint and survey applications. Use Indonesian for public content and implementation reports. Do not rebuild the school website, replace its working framework, migrate its database or hosting without authorization, or alter unrelated modules. Do not deploy to production without explicit release approval.

Read all seven companion documents in full before editing code. Treat the repository as the source of actual technical architecture and the approved school records as the source of official content. Distinguish planning documents from approved records and software readiness from institutional readiness. Implement the safe information layer first; do not activate collection of real complaints or survey responses without the release gates below. When required facts are missing, implement honest empty states and record blockers; do not invent data to satisfy a test.

## 2. Source hierarchy and traceability

| Source | Binding implementation requirements |
|---|---|
| [01 MASTER_STANDAR_PELAYANAN.md](MASTER_STANDAR_PELAYANAN.md) | Canonical SP-01–SP-18, 14 components, approval and publication rules |
| [02 MAKLUMAT_PELAYANAN.md](MAKLUMAT_PELAYANAN.md) | MP-01, three complete statements, approved service coverage, authentic documents |
| [03 VISI_MISI_MOTO_PELAYANAN.md](VISI_MISI_MOTO_PELAYANAN.md) | BP-01, vision, six missions, motto and six PALAPI values |
| [04 SOP_PELAYANAN.md](SOP_PELAYANAN.md) | Individual SOP steps, roles, exceptions, diagrams, evidence |
| [05 SOP_PENGADUAN_MASYARAKAT.md](SOP_PENGADUAN_MASYARAKAT.md) | SP-10, SAPAPA, triage, safety, referrals, private APIs and audit |
| [06 SURVEI_KEPUASAN_MASYARAKAT.md](SURVEI_KEPUASAN_MASYARAKAT.md) | SIKAP, U1–U9, instrument versions, IKM, publication snapshots |
| [07 PUBLIC_SERVICE_UI_UX.md](PUBLIC_SERVICE_UI_UX.md) | Routes, tokens, components, motion, accessibility and acceptance tests |

All seven supplied documents are version 1.0 drafts/specifications. Record actual file versions and hashes where useful. Applicable verified law and authorized school decisions take precedence over drafts. Document 08 coordinates implementation, not substantive revisions. Retain the legal references in 01–06; verify their applicability and local education rules before official adoption. Do not claim Ombudsman certification or a guaranteed assessment result. Where records conflict, register the conflict, its source and proposed resolution; block only the affected publication/feature. Never silently replace an approved text. Produce a traceability matrix mapping source section → requirement → component/data → test → status.

## 3. Phase 0 — audit existing project

Before changing files:

1. Inspect repository tree, README, package manifests/lockfiles, framework, runtime, router, TypeScript/config, CSS/tokens, component library, data loaders, asset paths, tests, CI, build scripts and Vercel configuration.
2. Inventory working routes, school profile/history, principal welcome, staff directory, facilities, galleries, accreditation, search, trending content, navigation, footer, digital services and existing SEO. Capture baseline screenshots at desktop/mobile where possible.
3. Trace Blogger API adapter: environment variable names (never values), request paths, pagination, caching, errors, content sanitization, article routing, existing canonical URLs and search integration. Do not expose existing keys or change the source of news articles.
4. Inspect Git status and existing changes. Preserve user work; never reset/clean destructively. Create a scoped branch if authorized and supported. Record baseline commit and existing failing tests. Do not commit secrets or real personal data.
5. Identify existing authentication, backend, database and storage, if any. Do not assume these exist from the use of GitHub/Vercel. Check dependency compatibility and deployment constraints before selecting additional packages.
6. Produce an audit report: routes, data mapping, proposed changed/new files, risks, conflicts, required decisions, baseline build/test status and release plan. If access is missing, state which items could not be inspected. Do not claim a successful audit based on assumptions.

## 4. Non-negotiable preservation and scope

Preserve logo, brand, existing header/footer, menus, pages, staff portraits, news content, Blogger API adapter, article slugs, search and existing digital service links. Do not modify school history or accreditation as part of this module unless explicitly requested. Preserve existing CSS scope; use aliases and modular components. Avoid global resets and duplicate routers. Reuse the framework, package manager and components in place; do not add dependencies without a demonstrated need. Do not introduce an unrelated CMS or force a specific database vendor.

Deliver the public information layer within the current website. SAPAPA and SIKAP may be separate applications or isolated modules according to an approved architecture decision. Their proposed subdomains are not active URLs. No live forms, fake submission confirmation, demo statistics or collection of real user data in the production information layer.

## 5. Architecture and trust boundaries

```mermaid
flowchart TD
 A[Existing school website] --> B[Public service information module]
 A --> C[Existing Blogger adapter]
 B --> D[Approved public data projection]
 B --> E[Existing digital service links]
 B --> F{Operational release gates passed?}
 F -->|No| G[Information and verified alternative channels]
 F -->|Yes| H[Separate secure SAPAPA or SIKAP UI]
 H --> I[Authorized server API]
 I --> J[Private database and storage]
 I --> K[Restricted audit log]
 J --> L[Reviewed aggregate snapshot]
 L --> D
```

Text alternative: public website reads only approved non-sensitive projections; existing Blogger adapter remains intact; existing applications use external links; only authorized, operational modules connect to secure APIs and private stores. Reviewed aggregate snapshots alone return to the public site.

Static/SSR/ISR choice follows existing framework. Public routes may be cached if invalidation on withdrawal is verified. Private APIs must enforce authorization on every request; never rely on route hiding, CSS, client state or noindex. Keep service credentials on server only. Separate production, preview/staging and local development, with separate credentials/databases; no production data copied into demos. Document trust boundaries, data flows and deployment topology in an architecture decision record (ADR). Backend selection requires approval based on security, cost, hosting jurisdiction, retention, recovery and maintainability. If unavailable, deliver information layer and private technical designs only.

## 6. Sitemap and route mapping

Use existing routes where equivalent; below are canonical proposals from document 07. No duplicate pages for the same service.

```text
/pelayanan-publik
  /maklumat-pelayanan
  /standar-pelayanan
    /:id                    # SP-01 ... SP-18
  /visi-misi-moto            # includes Budaya PALAPI
  /alur-pelayanan
  /jam-pelayanan
  /hak-kewajiban
  /bantuan-akses
  /pengaduan
    /panduan
  /survei-kepuasan
  /indeks-kepuasan
  /unduhan
```

Existing digital services menu remains; add informational cross-links from relevant service pages. Group dropdown items by information, assistance and evaluation. Mobile drawer with keyboard operation and focus return. Breadcrumbs and cross-links preserve context. Only published routes with useful public content enter search and sitemap. Missing/archived service direct URLs return safe not-found or approved replacement guidance. Never expose preview routes or private API data. Existing article routing and redirects must remain valid.

## 7. Canonical service catalog

Retain exactly these 18 IDs in internal master data. Use the exact canonical names and content from document 01; titles below are the catalog labels, not new approvals.

| ID | Service | Special constraint |
|---|---|---|
| SP-01 | Penerimaan Murid Baru (SPMB) | Follow current authorized admissions guidance; no invented deadlines |
| SP-02 | Penerbitan Surat Keterangan Aktif Sekolah | Verify entitlement and deliver privately |
| SP-03 | Mutasi Murid Masuk | Follow authorized admission/transfer requirements |
| SP-04 | Mutasi Murid Keluar | Protect pupil records and verify applicant authority |
| SP-05 | Legalisasi Ijazah | Verify school authority; refer when outside it |
| SP-06 | Penerbitan Surat Keterangan Lulus | Verify records and authorized signatory |
| SP-07 | Surat Keterangan Pengganti Ijazah | Verify authority; do not promise replacement |
| SP-08 | Permohonan Informasi Sekolah | Follow applicable PPID and information access process |
| SP-09 | Konsultasi Orang Tua | Private consultation and appropriate scheduling |
| SP-10 | Pengaduan Masyarakat | Document 05 governs safety, triage and escalation |
| SP-11 | Kunjungan Tamu | BATAMU and assisted offline alternative |
| SP-12 | Verifikasi Keaslian Surat Sekolah | SIBUJUR or authorized manual verification |
| SP-13 | Informasi PIP | No guarantee of benefit eligibility or payment |
| SP-14 | Pelayanan Perpustakaan | Actual facilities and loan rules only |
| SP-15 | Pelayanan UKS | Immediate safety/first aid takes precedence over administration |
| SP-16 | Pelayanan Pembelajaran | Actual school arrangements and authorized standards |
| SP-17 | Pelayanan Informasi Hasil Belajar | Private access only for entitled persons |
| SP-18 | Pelayanan Kegiatan Ekstrakurikuler | Actual activities, supervision and safe participation |

The six public-facing components: requirements; system/mechanism/procedure; completion time; fee/tariff; product; complaint handling. The eight supporting components: legal basis; facilities; competence; internal oversight; number of staff; service assurance; security/safety assurance; performance evaluation. Store all 14 components for each record; publish an authorized redacted version of the full standard when appropriate. Never disclose confidential internal information simply because a complete standard exists.

Search by ID, title and approved synonyms; categories use canonical data. Display result count, reset, empty state, keyboard-friendly filters and clear details. Only approved/effective public projections enter client bundles and search indices. Unknown fee is null, not free; confirmed zero fee may display Rp0 (Gratis). Time must specify unit, start condition and working/calendar basis where authorized. No invented opening hours, SLA or staff assignment. Use offline alternatives and help routes. Do not create a generic online application collecting pupil records.

## 8. Data management and publication gates

Map these logical sources to existing project conventions; avoid duplicate master records.

| Logical source | Required content |
|---|---|
| public-services.json | IDs, 14 components, versions, legal/approval metadata |
| service-procedures.json | serviceId, standardVersion, steps, roles, exceptions, diagram/text |
| service-commitment.json | MP-01, complete approved text, approvedServiceIds, signatory |
| service-culture.json | BP-01, vision/missions/motto/values, approval |
| complaint-service.json | Public SP-10 configuration only, no cases |
| survey-config.json | Instrument and method configuration only, no responses |
| digital-services.json | Existing external links, verified readiness metadata |
| public IKM snapshot store | Approved published aggregates, versions and method notes |

Use strict schemas and validation on ingestion/build/server. Draft documents (including raw Markdown source if private) and sensitive information must never be bundled or exposed on public URLs. A private Git repository is not a suitable complaint/survey database. For approved publications store source/version, approvalReference, approvedAt, effectiveAt, signatory/authority if required, optional authentic document URL and review date. Unknowns are null, not guessed. Do not store internal case data in these JSON files. Prefer typed schemas and a centralized projection function rather than copying values across pages.

Example configuration (illustrative, not official content):

```json
{
  "locale": "id-ID",
  "timezone": "Asia/Makassar",
  "basePath": "/pelayanan-publik",
  "features": {"sapapa": false, "sikap": false},
  "publication": {"requireApproval": true, "requireEffectiveDate": true, "allowDraftInPublic": false},
  "motion": {"hoverMs": 180, "revealMs": 480, "maxPointerOffsetPx": 6, "respectReducedMotion": true}
}
```

Authoritative flags are server-side. Separate document lifecycle (`draft`, `review`, `approved`, `archived`), operational readiness, case lifecycle, survey period lifecycle and snapshot publication. Approval is not operational readiness. Implement fail-closed logic for absent/invalid metadata. Effective date comparison uses the applicable WITA date/time; preserve UTC timestamps server-side. Require legitimate approval reference and full components before official publication; do not generate fictitious approval records to pass tests. SOP must match approved standard version; MP-01 depends on valid covered standards; BP-01 has independent approval. PDF URL optional; show download only if authentic authorized file exists. Withdrawn content invalidates cache, search and sitemap. External complaint references remain available independently when verified.

```mermaid
flowchart TD
 A[Master record] --> B{Approved and effective?}
 B -->|No| C[Private review only]
 B -->|Yes| D{Complete valid dependencies?}
 D -->|No| C
 D -->|Yes| E[Redacted public projection]
 E --> F[Public page and search]
 F --> G{Withdrawn or superseded?}
 G -->|Yes| H[Invalidate caches and index]
```

Text alternative: only approved, effective, complete records with valid dependencies become redacted public projections; withdrawn records are removed from cache and discovery.

## 9. Maklumat, PALAPI and SOP implementation

### Maklumat (MP-01)

Read exact three statements from document 02. Preserve all clauses including continuous improvement and sanctions/compensation subject to law. Do not substitute a promotional slogan. Render full approved text, verified signatory, effective date/version and link to covered standards and complaints. Never fabricate signature, stamp, decree, NIP, date or compensation amount. Provide print stylesheet for approved text; authenticated draft preview watermarked DRAF. Download authentic document only when authorized. If approval missing, provide truthful general information instead of the draft text.

### Culture (BP-01)

Use exact vision, six missions and motto from document 03, subject to approval. Keep institutional education vision and mission unchanged. Motto: “Melayani dengan Hati, Mengabdi dengan Integritas.” Institutional tagline: “Rooted in Values. Ready for the Future.” Six stable value IDs: professional (Profesional), accountable (Akuntabel), clear (Lugas), fair (Adil), caring (Peduli), innovative (Inovatif). Use actual behavior descriptions and examples from document 03; not merely decorative letters. Use unique keys, not repeated P/A. Do not claim the culture is officially adopted until approved.

### SOP

Read all 18 SOPs from document 04 and implement their exact approved steps, conditions, role responsibilities, outputs and exceptions. The general workflow is receipt → verify → process → authorized review → delivery → record/evaluate, with exceptions for safety, lack of authority and incomplete requirements. Do not force the same workflow on every service. Render accessible ordered text and optional Mermaid diagrams with controlled definitions, strict security, no arbitrary HTML/scripts. Keep internal evidence/checklists and case records private. SP-10 detailed behavior follows document 05. Do not delay safety or UKS assistance for form completion. No fictitious assignment of staff names from the staff directory.

## 10. Digital integrations

| App | URL / status | Implementation |
|---|---|---|
| BATAMU — Buku Tamu Digital | https://batamu.sdn2palapi.sch.id/ | SP-11 external link; assisted alternative |
| PID — Portal Inspirasi Digital | https://pid.sdn2palapi.sch.id/ | Existing inspiration/innovation link |
| SIBUJUR — Sistem Bukti & Jejak Surat | https://sibujur.sdn2palapi.sch.id/ | SP-12 external link; manual alternative |
| SAPAPA — Sarana Aspirasi dan Pengaduan Palapi | Proposed sapapa.sdn2palapi.sch.id | Disabled by default; no active link until verified |
| SIKAP — Sistem Indeks Kepuasan Pelayanan | Proposed sikap.sdn2palapi.sch.id | Disabled by default; no active survey until verified |

First three URLs are supplied by school administrator, not verified operational endpoints. Verify TLS, destination and availability before release; report evidence and time checked. Preserve existing links and avoid false outage claims. Use allowlisted HTTPS external URLs and explicit external navigation labels; if opening new tab, `target="_blank" rel="noopener noreferrer"`. No iframe for private apps, no token/NISN/contact/ticket/surat data in query parameters or referrers. No fabricated SSO, webhooks, APIs or database synchronization. Optional survey links can carry public service ID only after approved design. No identity linkage between SAPAPA and SIKAP. External government links: https://www.lapor.go.id/ and https://ombudsman.go.id/pengaduan — verify before release, do not claim official automated integration.

## 11. Frontend and design system

Implement document 07 with existing design tokens and typography first. Fallback tokens:

```css
:root {
  --ps-primary: #8B1A2B;
  --ps-accent: #FBF0C9;
  --ps-white: #FFFFFF;
  --ps-text: #252525;
  --ps-surface: #FFFDF8;
  --ps-muted: #62574A;
  --ps-border: #B5A59B;
  --ps-success: #166534;
  --ps-warning: #92400E;
  --ps-error: #B91C1C;
  --ps-focus: #1D4ED8;
  --ps-radius-sm: 8px;
  --ps-radius-md: 10px;
  --ps-radius-lg: 16px;
  --ps-radius-xl: 24px;
  --ps-container: 1280px;
  --ps-fast: 180ms;
  --ps-reveal: 480ms;
}
```

Premium institutional editorial design, Swiss grid, generous whitespace, restrained glassmorphism only on noncritical decoration. Reuse real logo/assets; no fictional school photos. Body 16px, line height 1.65; use existing heading/body fonts, fallback Playfair Display / Plus Jakarta Sans only if appropriate and licensed. Grid 4/8/12 for mobile/tablet/desktop; proposed breakpoints 640/1024px, max container 1280px. Cards 1/2/3–4 columns; no truncation of service titles. Touch targets 44px design goal; keep content reflow at 320px. Use existing Lucide icons if installed. Label statuses in text and icon, not color alone.

### Component contracts (adapt names to repository)

| Component | Responsibility |
|---|---|
| PublicServiceLayout | Existing header/footer, breadcrumb, responsive navigation |
| ServiceSearch / ServiceCategoryFilter | Accessible search over approved records |
| ServiceCard / ServiceDetail | Canonical service ID and six public components |
| ServiceRequirements / ServiceProcedure / ServiceFlow | Approved procedure, text alternative, related help |
| ServiceCommitment / DocumentDownload | MP-01 and authentic documents |
| ServiceVision / ServiceMissions / ServiceMotto / PalapiValues | BP-01 identity and values |
| ServiceHelp / SafetyNotice | Verified access, offline and urgent help |
| DigitalServiceCard / ServiceExternalLink | Safe external integrations |
| ComplaintChannels / ComplaintGuide / ComplaintPrivacyNotice | Informational SP-10 entry |
| ComplaintStatus | Authorized private tracking only after release |
| SurveyForm | Versioned instrument only after release |
| IkmSummary / ElementScoreChart / SurveyArchive | Published approved snapshots and table alternative |
| ImprovementTracker | Approved public action summary; private workflow separate |
| EmptyState / ErrorState | Honest absence, network error, unavailable features |

### Wireframes

```text
PORTAL HOME
[Existing header + breadcrumb]
[Maroon hero: Apa yang bisa kami bantu? | Search | decorative ornament]
[Maklumat] [Standar] [Budaya PALAPI]
[Filter + result count] [Approved service cards]
[Verified assistance and digital services]
[Approved IKM summary or honest empty state]
[Existing footer]

SERVICE DETAIL
[Breadcrumb] [SP-ID + title + valid version]
[Requirements] [Procedure / accessible flow]
[Time] [Fee] [Product]
[Complaint channels / assistance] [Authentic download if available]

MOBILE
[Existing header / accessible drawer]
[Hero + search]
[Single column content + no overlapping sticky controls]
```

Pages for hours, rights/obligations, access assistance and downloads must use verified facts only. No claims of 24/7 operation, physical ramp, sign-language support or equipment without confirmation. Do not publish fake contact numbers. Empty states: “Dokumen resmi belum dipublikasikan”, “Hasil survei belum tersedia untuk publikasi”, “Layanan digital sedang dipersiapkan”; show verified alternatives, never fabricated results. Distinguish pending, unavailable and failed network states. Keep retry safe and never claim submission without persisted success.

## 12. Motion, accessibility and performance

Mouse tracking applies only to decorative hero ornament on fine pointer/hover and when reduced motion is not requested. Clamp x/y offset to ±6px, use requestAnimationFrame, cleanup listeners/observers, reset on leave and stop offscreen. Do not record pointer coordinates. Scroll reveal once, 480ms and up to 12px translation; default content visible even if JS fails. Hover lift at most 2px/180ms. No scroll hijacking or custom cursor. No motion in sensitive forms, safety notices or admin workflows.

```css
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .ps-card-link:hover { transform: translateY(-2px); }
  .ps-hero-ornament { transform: translate3d(var(--mx,0px),var(--my,0px),0); }
}
@media (prefers-reduced-motion: reduce) {
  .ps-card-link, .ps-hero-ornament, .ps-reveal {
    animation: none !important;
    transition: none !important;
    transform: none !important;
    opacity: 1 !important;
  }
}
```

Target WCAG 2.2 AA per document 07, not a certification. Implement landmarks, logical headings, lang=id, skip link, visible focus, keyboard operation, dialog focus trap/return, accessible names, actual labels, error summary linked to fields, status live regions, chart table and diagram text alternatives. Contrast 4.5:1 normal text, 3:1 large text and required UI indicators; measure actual states. Preserve zoom and native browser assistance, including context menu and developer tools; disabling them is not security. Test 200% text zoom, 400% reflow, screen readers, reduced motion, high contrast, low-end mobile and slow network. Public pages must be readable without JS where framework permits. Verify alt text and use only authentic/authorized assets.

SEO: unique Indonesian titles/descriptions, canonicals matching existing routes, breadcrumb metadata, public sitemap and appropriate robots. No invented rating/review structured data. Private noindex in addition to authorization. Optimize WebP, dimensions, lazy loading except critical hero, font swap, split admin/chart code from public bundle. Preserve Blogger SEO/pagination. Target measured CWV LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75 where data exists; lab results are not field results. Report actual measurements or not measured. Avoid third-party scripts on sensitive routes.

## 13. SAPAPA — complaint management (conditional implementation)

Follow document 05 in full, including SP-10 and P0–P3 classification. Initial release is informational only: approved channels, complaint guide, privacy information, safe assistance and external referral links. Do not activate report or tracking buttons until service owners, independent escalation, child protection contacts, deadlines, staffing, privacy and secure infrastructure are established. Proposed branding: “Suara Anda, Langkah Perbaikan Kami.”

For an explicitly authorized MVP, support complaints, suggestions/aspirations, information requests and appreciation. Use minimum necessary data, safe-contact preference, named/confidential/anonymous initial submissions according to approved policy. Explain confidentiality limits and that anonymity does not guarantee technical untraceability. Do not force attachments, accounts or optional contact details. Acknowledge only after successful transaction. Human staff perform triage and decisions; no automated disciplinary finding. P0 immediate danger: prioritize safety and authorized emergency assistance, never await portal administration; P1 high-risk/sensitive restricted handling; P2 ordinary complaint; P3 suggestions/appreciation. Provide a clear warning that the portal is not a monitored emergency line unless that is actually established.

Protect children: do not ask for intimate imagery; limit repetition of traumatic accounts, avoid unsafe confrontation, retaliation or mandatory mediation. Refer to verified Dinas/child protection/authorized bodies when outside authority or when leadership is implicated. Do not allow a reported staff member to access the report through their role. No automatic closure because of delay; referral or administrative closure is not substantive resolution. Use document 05 authorized status matrix and reasons for transitions, conflict checks, secure communications, objection/reopening and audit.

```mermaid
flowchart TD
 A[Receive report] --> B[Human triage]
 B --> C{Immediate danger?}
 C -->|Yes| D[Protection and authorized help now]
 C -->|No| E[Minimum record]
 D --> E
 E --> F{Authority and impartiality?}
 F -->|No| G[Secure referral]
 F -->|Yes| H[Verify and assign]
 H --> I[Decision and corrective action]
 G --> J[Safe communication and monitoring]
 I --> J
 J --> K{Sufficient evidence?}
 K -->|No| J
 K -->|Yes| L[Administrative closure and evaluation]
 L --> M{Objection or new evidence?}
 M -->|Yes| H
 M -->|No| N[Archive per policy]
```

Text alternative: receive and triage; help immediately if unsafe; record minimum; check authority/conflict; refer or investigate; act, communicate and monitor; close only when justified, allow reopening.

### SAPAPA database and APIs

Use private relational storage or equivalent transactional datastore. Implement entities from document 05: complaints, complaint_identity (separate encrypted identity/contact), tracking_credentials, assignments, complaint_events, attachments, referrals, corrective_actions, messages, access_audit. Use random identifiers, foreign keys, explicit status enum, transition validation, timestamps UTC, WITA display, immutable event history, transactional assignment and optimistic locking. Restrict identity and attachments independently of case access. Store tracking secret hash, never plaintext; generate at least 128 bits entropy using CSPRNG. Ticket alone is not authentication. Use secure sessions and generic authentication errors, avoid secret in URLs or logs. Set retention, expiry, revocation and recovery only according to approved policy. No guessed PIN based on DOB/NISN.

| Contract from 05 | Purpose |
|---|---|
| POST /api/complaints | Validate, idempotent transaction, return ticket/secret only after persistence |
| POST /api/tracking/session | Ticket + secret verification, rate limited |
| GET /api/tracking/case | Authorized redacted case summary |
| POST /api/tracking/messages | Safe clarification/objection |
| GET /api/admin/cases | Staff queue scoped by assignments |
| PATCH /api/admin/cases/:id | Authorized transitions and audit |
| POST /api/admin/cases/:id/referrals | Authorized referral record |
| GET /api/public/statistics | Approved privacy-safe aggregates only |

Adapt paths to selected architecture, keep semantics and version contracts. Public tracking returns minimal status; messages must not disclose another person's identity. Admin dashboard: inbox, triage, assignment, restricted cases, referral, actions, audit and role management. Staff roles follow document 05: receiver, case manager, investigator/service owner, authorized decision-maker, safeguarding staff, independent oversight, technical admin, publisher. Technical admin has no automatic access to case content. MFA, server-side object authorization, assignment checks and no-store mandatory. Attachment upload remains disabled until restricted storage, quarantine, MIME/size validation, malware scan, short-lived authorized download and incident handling are tested. Do not send sensitive content in emails, notifications or public analytics. External referrals are manual and authorized initially; SP4N-LAPOR!/Ombudsman links are not an API connection. Do not claim 24/7 staffing, response guarantees or specific fees until approved.

## 14. SIKAP — survey and IKM (conditional implementation)

Follow document 06 in full. Proposed branding: “Kepuasan Anda, Arah Perbaikan Kami.” Information-only survey page and approved results archive first; no fake IKM. A live survey requires approved period, methodology, population/sample plan, instrument version, applicable service list, privacy notice and authorized staff. Initial semester schedule is a proposal, not official. Only respondents who experienced the relevant service; offline assisted option, no coercion or manipulation. Preserve the nine official core elements and separate supplementary PALAPI/digital feedback from calculation.

| Element | Canonical label |
|---|---|
| U1 | Persyaratan |
| U2 | Sistem, mekanisme dan prosedur |
| U3 | Waktu penyelesaian |
| U4 | Biaya atau tarif |
| U5 | Produk spesifikasi jenis pelayanan |
| U6 | Kompetensi pelaksana |
| U7 | Perilaku pelaksana |
| U8 | Penanganan pengaduan, saran dan masukan |
| U9 | Sarana dan prasarana |

Import exact question wording and four response labels from document 06; use approved variants for free/digital services only when method permits and document their versions. Scores integer 1–4; unknown/not relevant is nullable with reason, never zero. Do not preselect answers, display prior ratings before response, request unnecessary child identifiers or use forced positive responses. Review before submit and real transaction-based confirmation. Validate period, instrument, service, allowed values, duplicate requests and consent where required on server. Use single-use hashed invitation tokens where appropriate; do not block different families solely because of shared IP/device. Immutable responses; quality review records accepted/excluded/pending_review with reasons; admin cannot edit scores. No removal of negative scores for reputation.

### Calculation contract

For each element i, store valid score sum S_i and valid count n_i, calculate NRR_i = S_i/n_i. IKM = 25 × sum(NRR_i)/9 using full precision; round final IKM half-up to two decimals then classify. This rounding policy and equal weighting are the documented proposed method in 06; require methodology approval. If any element lacks data or fails approved quality threshold, no official IKM: return null and explanation, not zero or a renormalized eight-element index. Report counts, missingness, sampling method, limitations and versions. Do not interpret IKM as percent satisfied or school accreditation. Separate optional indicators.

| IKM | Grade | Label |
|---|---|---|
| 25.00–64.99 | D | Tidak baik |
| 65.00–76.60 | C | Kurang baik |
| 76.61–88.30 | B | Baik |
| 88.31–100.00 | A | Sangat baik |

Test fixture only: NRR [3.50,3.40,3.20,3.80,3.50,3.60,3.70,3.10,3.30] yields 86.39 B. Never seed production with this fixture. All 1 = 25 D; all 3 = 75 C; all 4 = 100 A. Test every category boundary and half-up rounding, null, invalid score, zero denominator and unequal n_i. Do not average already-rounded indices across groups/periods without compatible sampling and denominators. Derive snapshots on server from accepted data; lock method and record provenance.

### SIKAP database and APIs

Implement entities from document 06: survey_periods, survey_instruments, survey_responses, survey_answers, survey_feedback, quality_reviews, survey_snapshots, improvement_actions, audit_events; hashed invitation tokens separately. Unique responseId + elementId; FKs period/instrument/service, scores integer 1–4 or null; idempotent atomic writes. No attachment upload in MVP. Period lifecycle planned/open/closed/validating/finalized; snapshot approval separate from publishedAt. Revision rather than silent overwrite. Restrict raw comments and redact; no direct identity joining with SAPAPA. Use separate roles surveyor/reviewer/analyst/approver/publisher/technical admin, object-level checks and MFA. Record all approval/export actions.

| Contract from 06 | Purpose |
|---|---|
| GET /api/skm/active | Approved current instrument/period |
| POST /api/skm/responses | Validate and persist response |
| GET /api/skm/results | Approved published aggregates only |
| GET /api/admin/skm/periods/:id/quality | Restricted quality stats |
| POST /api/admin/skm/periods/:id/finalize | Lock and calculate draft snapshot |
| POST /api/admin/skm/snapshots/:id/approve | Authorized separate approval |
| POST /api/admin/skm/snapshots/:id/publish | Publish approved snapshot |
| GET /api/admin/skm/snapshots/:id/export | Authorized aggregate export, audited |

Dashboard public: period, valid respondent count, IKM and quality grade, U1–U9 horizontal bars and accessible table, methodology, n_i where safe, limitations, priority findings, approved action summary, archive and authentic report download. Internal dashboard: quality review, coverage, distributions, version-compatible trends, action tracker and export. Do not show fake values while loading; distinguish no approved result from failed fetch. Public only approved and published snapshots. Proposed privacy threshold n>=10 for SKM subgroup breakdown and 5 cases for complaint aggregates (document 05/06/07); these are not representativeness or legal thresholds. Approve or increase limits based on risk, suppress complementary cells and restrict filters to avoid inference. Do not publish raw comments or individual rankings. Protect CSV export from formula injection; PDF output must reflect actual approved report, not fictitious certificate.

```mermaid
flowchart TD
 A[Approve method and period] --> B[Collect responses]
 B --> C[Review quality and lock data]
 C --> D{All nine meet quality rules?}
 D -->|No| E[No official index; explain limitations]
 D -->|Yes| F[Calculate draft snapshot]
 F --> G[Separate approval]
 G --> H[Privacy-safe publication]
 H --> I[Verify root causes and improvement actions]
 I --> J[Evaluate effectiveness and repeat]
```

Text alternative: approve method, collect, validate and lock, calculate only when all nine meet quality requirements, approve and publish safe aggregates, verify causes and improve. Action register links finding, verified root cause, owner, approved deadline, action, evidence and effectiveness. Low scores indicate priorities, not proven causes; administrative completion is not proof of improvement.

## 15. Security, privacy and operational safeguards

Design threat model before enabling private apps: identify assets, trust boundaries, adversaries, data subjects (especially children), plausible abuse and controls. Record lawful basis, purpose, minimization, notices, retention/deletion, legal hold, access/rectification process, data processor responsibilities and incident response approved by school. Do not claim legal compliance solely from implementation. Obtain authorized local contacts and escalation procedures, operator capacity and fallback channels. Sensitive cases cannot be resolved by software alone.

- HTTPS; secure cookies HttpOnly/Secure/SameSite where used; CSRF protection, strict CORS allowlist, CSP, security headers, session rotation/expiry and revocation. Never store private tokens or sensitive form data in localStorage, URL, analytics or client logs. Do not cache private responses (including CDN/service worker). Avoid session replay.
- Server-side RBAC + object/assignment authorization for every private resource; least privilege DB credentials; MFA staff, independent approval and scoped exports. Reject cross-ticket, cross-role and cross-tenant access; protect from IDOR/BOLA, privilege escalation and enumeration. No admin bypass for technical maintenance.
- Validate schemas and sizes server-side; use parameterized queries, escape output, sanitize Blogger content without breaking existing articles; avoid XSS in Mermaid/comments; rate limits and accessible abuse prevention. Use idempotency for writes and consistent error messages. No UI-only security. Keep sensitive content out of logs, GitHub, Blogger, public JSON and build assets.
- Encrypt storage and transport; manage keys and secrets separately, rotate/revoke as necessary; do not expose credentials in client environment. Private storage, access-scoped short-lived signed URLs only after checks. Encrypted backups and documented restore test; restricted audit logs without raw content/token. Define retention with approved policy rather than guessed durations.
- Separate environments and seed synthetic fixtures only in staging/test; prevent preview deployment from exposing drafts or private data. Run dependency/secret scans and review high-risk changes. Do not claim security based on blocking right-click or inspect.
- Provide incident runbook (identify, contain, revoke, preserve appropriate evidence, notify authorized parties under applicable rules, recover, review). Define operational owner and escalation, monitoring without sensitive payloads; no automatic forwarding of reports to external tools.

## 16. Phased implementation roadmap and release gates

| Phase | Deliverable | Exit condition |
|---|---|---|
| 0 Audit | Baseline, route and data mapping, ADR, risks | Existing project inspected; unresolved conflicts documented |
| 1 Information foundation | Shell, navigation, typed catalog/projection, empty states | Draft leakage tests, baseline regressions, accessible navigation pass |
| 2 Content and integrations | Approved standards/SOP, MP-01/BP-01, verified links/help | Actual approvals or honest placeholders; no false availability |
| 3 Private application design | SAPAPA/SIKAP threat models, schemas, contracts, runbooks | Architecture, budget, roles, policy and implementation scope approved |
| 4 Staging MVP (conditional) | Secure backend, forms, tracking, survey, admin and audit | Synthetic-only tests, access tests, recovery, safeguarding simulations |
| 5 Pilot (conditional) | Limited authorized live use with trained staff | Institutional signoff, privacy, monitoring, support and fallback in place |
| 6 Release (conditional) | Approved deployment with flags individually enabled | QA report, approval, rollback and independent activation gates |
| 7 Continuous improvement | Evaluation, approved snapshots, change control | Operational review and verified corrective actions |

Implement phases 0–2 first within available authorization; use generic truthful information where approval absent. Do not require publication of all 18 merely to ship shell. Phases 3–6 may be designed but no procurement, destructive migrations, live collection or production deployment without authorization. Each app has a separate feature flag; SAPAPA readiness does not enable SIKAP. If blocked, record exact requirements and deliver safe partial work instead of making assumptions. Do not silently mark backlog complete.

### Mandatory activation checklist per application

- [ ] Standards, SOP, authorized owners/backup staff and escalation routes formally approved.
- [ ] Verified official hours, contacts, fees, response/resolution targets or survey method and period as applicable.
- [ ] Data protection assessment, privacy notice, retention, access and incident policy approved.
- [ ] Backend, credentials, domain/TLS, secure storage, role checks, backups and restore tested.
- [ ] Accessibility, abuse prevention, child-safety pathway and offline fallback tested.
- [ ] Staging pilot results reviewed, operational training complete, no critical unresolved risks.
- [ ] Explicit written authorization for production activation and rollback owner identified.

Until all applicable boxes are evidenced, keep feature off server-side; public UI may show a verified alternative or a truthful preparation message. A flag change alone must never bypass prerequisites.

## 17. Test plan and acceptance criteria

Use actual project scripts and frameworks, do not invent command names. Run baseline and post-change lint, type-check, unit/integration/E2E tests and production build; report exact commands and exit codes. Add targeted tests with synthetic fixtures. Do not call production complaint endpoints or create actual reports to test. Test SSR/SSG output, API, search, cache and build artifacts, not just UI screenshots.

| ID | Acceptance test | Required result |
|---|---|---|
| AC-01 | Internal catalog SP-01–18 | Exactly 18 unique IDs matching documents 01/04; no duplicate master |
| AC-02 | Standard component completeness | All 14 structured; six public readable for valid records |
| AC-03 | Draft/future/archived access | No draft content in direct routes, HTML, SSR payload, public API, search, sitemap, cache |
| AC-04 | Fee/time | Null is not free; approved 0 displayed correctly; no invented SLA |
| AC-05 | SOP/version and MP-01 | Mismatch blocked; three statements complete; authentic download only |
| AC-06 | BP-01 | Six missions and six distinct PALAPI IDs; education vision unchanged |
| AC-07 | External apps | BATAMU/PID/SIBUJUR preserved, verified links, no PII forwarded |
| AC-08 | Off flags and network failure | No active deceptive form, no false success, truthful fallback |
| AC-09 | SAPAPA P0 and conflict | Immediate help path; reported staff cannot access; authorized referral |
| AC-10 | SAPAPA access | Ticket alone insufficient, generic failed auth, cross-case access denied, rate limit |
| AC-11 | SAPAPA state and evidence | Only permitted transitions; retry idempotent; referral not automatically resolved; reopening works |
| AC-12 | SIKAP input | Invalid/out-of-period rejected; null not scored zero; no duplicate transaction |
| AC-13 | IKM calculations | 86.39 B fixture; 25 D/75 C/100 A; boundaries 64.99/65.00, 76.60/76.61, 88.30/88.31; missing coverage null |
| AC-14 | Snapshot | Separate approve/publish; suppressed small groups and complementary cells; no raw comments |
| AC-15 | Access/security | IDOR, escalation, XSS, injection, CSRF, upload, cache, secrets, export injection checks |
| AC-16 | Responsive | 320/375/768/1024/1440px; no main content overflow; visible focus |
| AC-17 | Accessibility | Keyboard, screen reader, contrast, zoom, reduced motion and chart alternatives |
| AC-18 | Motion | Bounded decorative transforms, no pointer analytics, content visible without observer |
| AC-19 | SEO/performance | Correct canonical/sitemap, no private metadata, measured performance and fallback |
| AC-20 | Regression | Existing Blogger articles, pagination, search, profile, staff, gallery, navigation, digital services work |
| AC-21 | Recovery | Verified backups/restore, safe migrations and rollback; logs redacted |
| AC-22 | Production artifact | No secrets, private drafts, sample IKM/cases or test credentials |

If optional modules remain off, mark their runtime tests NOT RUN/BLOCKED, not passed; test off-state behavior. Use test status PASS/FAIL/BLOCKED/NOT RUN and evidence. Automated accessibility checks do not replace manual keyboard/screen-reader testing. Never mark compliance or security certification complete based on tests alone. Fail release for exposed sensitive data, broken approval gates, critical security/accessibility defects or existing functional regression.

## 18. Deployment, rollback and maintenance

Use existing GitHub/Vercel workflow only after inspection. Keep repository changes scoped; do not push/deploy without authorization. Prepare preview environment with auth where draft content exists. Inspect Vercel build/output and environment variable names; separate preview/prod scopes. Do not print secret values. Validate domain, TLS, external links, cache and redirects; preserve existing DNS unless explicitly authorized. Do not deploy SAPAPA/SIKAP subdomains merely because proposed names exist.

For database migrations: review schema, backup, test migration/rollback and restoration in staging; avoid destructive operations, plan backward-compatible release and explicit approval for production changes. Tag baseline and candidate release, document previous deployment identifier and recovery steps. Roll back application version or disable affected feature safely; retain necessary records and audit, do not delete cases/responses to roll back. Verify cache invalidation and public snapshots after withdrawal. Define monitoring and responsible staff, escalation and fallback channels. No auto-deploy from unreviewed content or fixture files. Document dependency updates, periodic access review, recovery drills and publication expiry/review. Do not promise availability or future work not actually implemented.

## 19. Deliverables and final report

Create or update artifacts in existing repository conventions (names are proposals):

```text
docs/public-service/
  MASTER_STANDAR_PELAYANAN.md
  MAKLUMAT_PELAYANAN.md
  VISI_MISI_MOTO_PELAYANAN.md
  SOP_PELAYANAN.md
  SOP_PENGADUAN_MASYARAKAT.md
  SURVEI_KEPUASAN_MASYARAKAT.md
  PUBLIC_SERVICE_UI_UX.md
  MASTER_PROMPT_PUBLIC_SERVICE.md
  PROJECT_AUDIT.md                 # proposed implementation output
  ARCHITECTURE_DECISIONS.md
  REQUIREMENTS_TRACEABILITY.md
  TEST_REPORT.md
  RELEASE_RUNBOOK.md
  IMPLEMENTATION_REPORT.md
```

Do not copy private drafts to a publicly served `public/` folder. Provide route map, component list, validated source mapping, safe configuration, feature flag rules, API/schema contracts and migrations if authorized, test fixtures in isolated test directories, tests and runbooks. Keep source documentation versioned; update changelog and document decisions rather than rewriting approved texts. Include outstanding institutional requirements for each of the 18 standards.

Final implementation report in Indonesian:

1. Summary and actual phase delivered.
2. Repository audit findings and existing features preserved.
3. Changed/new files with purpose; route and data source map.
4. Requirements traceability and publication status of SP-01–18, MP-01, BP-01.
5. Integration status of each digital service with evidence or unverified label.
6. SAPAPA/SIKAP state (design only/staging/pilot/active), flags and blockers; actual backend status.
7. Exact commands run, results, test coverage and failures/not-run items; screenshots if available.
8. Security, privacy, accessibility and performance findings and mitigations; outstanding risks.
9. Missing official data/assets/approvals, owners to confirm, and suggested next action.
10. Deployment status (not deployed unless authorized), rollback plan and release decision.

Do not invent screenshots, test results, repository access, official documents or operational data. Distinguish completed work from proposed work and actual checks from assertions.

## 20. Final instruction

Begin with the existing project audit and source mapping, then implement safe phases in order. Preserve all working school features and Blogger API. Use approved records only for official public content. Keep SAPAPA and SIKAP disabled until their separate release gates pass. Ask for decisions only where required for authorization, safety, real data or irreversible operations; otherwise proceed with safe reversible implementation. If an institutional approval is absent, continue with the information layer and record the blocker. Never fabricate a value to fill a blank or bypass a test. Prioritize safety, truthful content, privacy, accessibility, maintainability and then aesthetic polish.

**END OF MASTER PROMPT**

---

## Operator note (outside implementation instructions)

Place all eight files together under the project's `docs/public-service/` directory (not public assets). This document was prepared from the seven supplied version 1.0 Markdown files; the actual code repository, operational endpoints, legal updates and approved school records were not independently audited in this authoring step. No software implementation or deployment has occurred. Proposed component names, route mappings, architecture, test matrix and phases are engineering guidance to adapt after audit. Mermaid diagrams are source diagrams; renderer testing belongs to implementation.
