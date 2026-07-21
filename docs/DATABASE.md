# Database

Supabase is the system of record.

Google Sheets is optional.

---

## leads

Business information

Lead score

Current state

Pipeline stage

Digital presence

---

## conversations

One active conversation per lead.

Stores

summary

state

emotion

intent

next action

---

## messages

Every inbound and outbound message.

---

## events

Immutable event log.

Examples

LeadCreated

MessageSent

ReplyReceived

StateChanged

---

## followups

Scheduled follow-ups.

Status

Scheduled time

Reason

---

## analytics

Daily metrics

Reply rate

Conversion

Revenue

Top objections

Best openings

AI performance

---

Relationships

Lead

↓

Conversation

↓

Messages

↓

Events

↓

Follow-ups