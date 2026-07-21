# Architecture

## Components

### CRM & Lead Management

Responsible for

- Lead creation
- Lead updates
- Lead scoring
- Digital presence analysis
- Duplicate detection

No AI.

---

### Conversation Intelligence

Responsible for

- Conversation memory
- Summaries
- Facts
- Objections
- Promises
- Next actions
- Current conversation state

AI updates structured memory only.

---

### Outreach Engine

Pipeline

Research

↓

Strategy

↓

Planner

↓

Writer

↓

Reviewer

↓

WhatsApp

---

### Reply Engine

Incoming Message

↓

Intent Detection

↓

Emotion Detection

↓

Conversation State

↓

Strategy

↓

Planner

↓

Writer

↓

Reviewer

↓

Memory Update

↓

WhatsApp

---

### Follow-up Engine

Runs periodically.

Determines

- wait
- follow up
- stop
- escalate

---

### Analytics

Tracks

- reply rate
- conversion
- objections
- funnel
- revenue
- AI performance

---

## Event Driven

Every action generates an event.

Examples

LeadCreated

MessageSent

ReplyReceived

IntentDetected

ConversationUpdated

FollowupScheduled

SaleWon

SaleLost