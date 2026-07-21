Final Project Structure
AI Sales OS/
│
├── 01 - Lead Intake.json
├── 02 - Sales Core.json
├── 03 - Outreach Engine.json
├── 04 - Reply Engine.json
├── 05 - Follow-up Engine.json
├── 06 - Mockup Delivery.json
├── 07 - Analytics.json
├── 08 - Admin Tools.json
│
├── prompts/
├── schemas/
├── documentation/

Each workflow can be imported independently into n8n.

01 - Lead Intake

Purpose

Receive leads from anywhere.

Sources

CSV upload
Google Maps export
Manual form
Future scrapers
Browser extension

Responsibilities

Normalize data

Validate phone

Validate business

Normalize website

Generate Lead ID

Detect duplicates

Send to Sales Core

Nothing AI here.

Pure data pipeline.

02 - Sales Core ⭐⭐⭐⭐⭐

This is the brain.

Everything reads and writes here.

Responsibilities

Lead Profile

Conversation Memory

State Machine

Lead Score

Digital Presence

Conversation Summary

Objections

Tasks

Follow-up schedule

CRM

This workflow is the most important.

Lead schema

Lead

id

businessName

ownerName

phone

city

category

website

instagram

facebook

googleMaps

rating

reviews

websiteScore

digitalScore

leadScore

status

currentStage

assignedAgent

createdAt

updatedAt

Conversation schema

Conversation

leadId

summary

lastMessage

lastContact

mood

intent

state

nextAction

promises

questionsAsked

facts

objections

notes
03 - Outreach Engine

Purpose

Generate first message.

Pipeline

Load Lead

↓

Research

↓

Strategy

↓

Planner

↓

Writer

↓

Quality Review

↓

WhatsApp

↓

Update CRM

Notice

The writer never decides strategy.

04 - Reply Engine ⭐⭐⭐⭐⭐

This will become your best salesperson.

Pipeline

Webhook

↓

Retrieve Lead

↓

Retrieve Memory

↓

Retrieve Conversation

↓

Intent Detection

↓

Emotion Detection

↓

State Machine

↓

Sales Strategy

↓

Message Planner

↓

Writer

↓

Quality Review

↓

Send WhatsApp

↓

Update Memory

↓

Update CRM

This is where most conversions happen.

05 - Follow-up Engine

Runs every hour.

Looks for

Ghosted

Busy

Interested

Waiting

Negotiation

Mockup Ready


Decides

Should we follow up?

Wait?

Stop?

Escalate?

No prompts.

Pure logic.

06 - Mockup Delivery

Later

Lead approved

↓

Designer

↓

Generate website

↓

Review

↓

Upload

↓

Send

↓

Track clicks

↓

Notify Reply Engine
07 - Analytics

Runs every night.

Calculates

Conversion

Reply rate

Positive %

Revenue

Average sales cycle

Top objections

Best opening

Best CTA

Best category

ROI


No AI.

Only analytics.

08 - Admin

Maintenance

Retry failures

Dead letters

Resend

Merge duplicates

Delete spam

Repair CRM

Shared AI Components

Instead of massive prompts, we'll build reusable agents.

1

Research Agent

Returns

Lead Profile
2

Intent Agent

Returns

Greeting

Question

Objection

Buying Signal

Scheduling

Reject

Complaint
3

Emotion Agent

Returns

Happy

Neutral

Curious

Busy

Excited

Angry

4

Strategy Agent

Returns

Goal

Reason

Next Action


Never writes messages.

5

Planner

Creates

Opening

Talking point

Question

CTA
6

Writer

Only writes.

Nothing else.

7

Reviewer

Checks

Repeated?

Hallucination?

Spam?

Human?

Correct business?

Correct language?

Too long?

One CTA?


If score <95

rewrite.

8

Memory Agent

Updates

Summary

Facts

Mood

Promises

Objections

Questions

Database

I strongly recommend we use Supabase instead of Google Sheets.

Tables

leads

conversations

messages

followups

tasks

analytics

prompt_versions

ab_tests

events

Google Sheets can remain only for exports or reporting.

Development Order

I would build it in this exact order:

✅ Phase 1

02 - Sales Core

Everything depends on this.

Phase 2

01 - Lead Intake

Phase 3

03 - Outreach Engine

Phase 4

04 - Reply Engine

Phase 5

05 - Follow-up Engine

Phase 6

07 - Analytics

Phase 7

06 - Mockup Delivery

One change I'd make to your original idea

I would split Sales Core into two workflows because it's the heart of the system:

02A - CRM & Lead Management
Lead creation
Lead updates
Lead scoring
Digital presence
State management
Duplicate detection
02B - Conversation Intelligence
Conversation memory
Conversation summaries
Intent history
Emotion history
Objections
Promises
Next actions

This separation keeps business data and conversational intelligence independent. It makes the system easier to scale, test, and evolve, while both workflows remain reusable by Outreach, Reply, Follow-up, and future channels like email or Instagram DMs. I believe this architecture will give you a much stronger foundation for a production-grade AI sales platform.