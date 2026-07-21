# Google Sheets Database Schema

All workflows reference a single Google Spreadsheet. You need to create these tabs (sheets) in your existing spreadsheet (`1TQPHJJTV9XMBh_QBg4OZrMwegts8P2jauR8DJeH4g_M`).

---

## Tab: Leads

| Column | Type | Description |
|--------|------|-------------|
| Id | text | Lead ID (auto-generated, e.g. LD-ABC123) |
| Business Name | text | Business name |
| Owner Name | text | Owner/contact name |
| Phone | text | Phone number (digits only) |
| City | text | City |
| Category | text | Business category |
| Website | text | Website URL |
| Instagram | text | Instagram handle |
| Facebook | text | Facebook URL |
| Google Maps | text | Google Maps link |
| Rating | number | Google rating (0-5) |
| Reviews | number | Number of reviews |
| Website Score | number | 0-100 (higher = no website = better lead) |
| Digital Score | number | 0-100 (higher = less digital presence = better) |
| Lead Score | number | 0-100 composite score |
| Status | text | new / contacted / won / lost |
| Current Stage | text | intake / cold / warm / qualified / outreach_sent / hot / scheduling / objection_handled / info_sent / nurturing / ghosted / rejected / escalated |
| Assigned Agent | text | Agent name (for future) |
| Source | text | form / api / bulk_api / csv |
| Created At | text | ISO timestamp |
| Updated At | text | ISO timestamp |

---

## Tab: Conversations

| Column | Type | Description |
|--------|------|-------------|
| Lead Id | text | FK to Leads.Id |
| Summary | text | AI-generated conversation summary |
| Facts | text | Known facts about the lead |
| Promises | text | What we promised them |
| Objections | text | Their objections |
| Mood | text | happy / neutral / curious / busy / excited / angry / frustrated / confused |
| Intent | text | greeting / question / objection / buying_signal / scheduling / reject / complaint / info_request / thank_you / other |
| State | text | Current conversation state |
| Next Action | text | What to do next |
| Last Contact | text | ISO timestamp |
| Updated At | text | ISO timestamp |

---

## Tab: Messages

| Column | Type | Description |
|--------|------|-------------|
| Lead Id | text | FK to Leads.Id |
| Business Name | text | Business name |
| Phone | text | Phone number |
| Message | text | Message body |
| Direction | text | inbound / outbound |
| Channel | text | whatsapp / sms / email |
| Status | text | sent / delivered / failed |
| Timestamp | text | ISO timestamp |
| Message Id | text | Unique message ID |

---

## Tab: Events

| Column | Type | Description |
|--------|------|-------------|
| Lead Id | text | FK to Leads.Id |
| Event | text | LeadCreated / MessageSent / ReplyReceived / StateChanged / FollowUpScheduled / SaleWon / SaleLost |
| Timestamp | text | ISO timestamp |
| Data | text | JSON string with event details |

---

## Tab: Analytics

| Column | Type | Description |
|--------|------|-------------|
| date | text | YYYY-MM-DD |
| Total Leads | number | |
| New Today | number | |
| Contacted Today | number | |
| Converted | number | |
| Lost | number | |
| Conversion Rate % | number | |
| Avg Lead Score | number | |
| Avg Website Score | number | |
| Avg Digital Score | number | |
| Total Messages | number | |
| Inbound Messages | number | |
| Outbound Messages | number | |
| Sent Today | number | |
| Received Today | number | |
| Response Rate % | number | |
| Avg Messages/Lead | number | |
| Total Conversations | number | |
| Active Conversations | number | |
| Hot Leads | number | |
| Top Intent | text | |
| Top Mood | text | |
| Raw Lead Stages | text | JSON |
| Raw Lead Statuses | text | JSON |
| Raw Conversation States | text | JSON |
| Raw Conversation Moods | text | JSON |

---

## Workflow Connection URLs

| Workflow | Trigger | URL |
|----------|---------|-----|
| 01 - Lead Intake | Webhook POST | `http://localhost:5678/webhook/lead-intake` |
| 01 - Lead Intake (Bulk) | Webhook POST | `http://localhost:5678/webhook/lead-intake-bulk` |
| 02A - CRM | Webhook POST | `http://localhost:5678/webhook/crm-action` |
| 02B - Conversation Intelligence | Webhook POST | `http://localhost:5678/webhook/conversation-intelligence` |
| 03 - Outreach Engine | Webhook POST | `http://localhost:5678/webhook/outreach-engine` |
| 04 - Reply Engine | Webhook POST | `http://localhost:5678/webhook/reply-engine` |
| 05 - Follow-up Engine | Cron (hourly) + Webhook POST | `http://localhost:5678/webhook/followup-engine` |
| 07 - Analytics | Cron (daily 2AM) + Webhook POST | `http://localhost:5678/webhook/analytics` |
| 08 - Admin Tools | Webhook POST | `http://localhost:5678/webhook/admin-tools` |

---

## Environment / Credentials Required

| Service | Credential | Value |
|---------|-----------|-------|
| Google Sheets | OAuth2 | ID: `BKT3FgACoLxjGuqj` "Google Sheets account" |
| UltraMsg WhatsApp | API Token | `d87gnuzse9sm52tb` |
| UltraMsg WhatsApp | Instance | `176047` |
| OpenAI | API Key | Via n8n AI Gateway (managed) |

---

## UltraMsg Webhook Setup

For the Reply Engine to work, configure your UltraMsg instance to send incoming messages to:

```
POST https://your-n8n-instance.com/webhook/reply-engine
```

The payload should match: `{ "data": { "from": "...", "body": "...", "fromMe": false, "type": "chat" } }`

---

## Import Order

1. Create the Google Sheet tabs first (Leads, Conversations, Messages, Events, Analytics)
2. Import workflows in order: 01 -> 02A -> 02B -> 03 -> 04 -> 05 -> 07 -> 08
3. Test: POST a lead to `/webhook/lead-intake`, then trigger `/webhook/outreach-engine`
4. Configure UltraMsg webhook for Reply Engine
5. Enable the Follow-up and Analytics schedule triggers
