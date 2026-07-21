# AI Sales OS

## Vision

Build a production-grade AI sales platform that acquires local businesses through WhatsApp.

The platform should behave like an experienced salesperson, not a chatbot.

Every lead is treated as a long-term relationship with persistent memory, conversation history, business context, and sales strategy.

The objective is to maximize conversion rate while keeping every conversation natural and human.

---

## Core Principles

- AI never owns business logic.
- AI only performs reasoning and language generation.
- Deterministic logic always runs before AI.
- Every workflow has one responsibility.
- Every conversation has memory.
- Every lead has a persistent CRM profile.
- Every important action generates an event.
- Every AI response must be structured and validated.
- Workflows must be idempotent.
- Production quality only.

---

## Architecture

Lead Intake

↓

CRM

↓

Conversation Intelligence

↓

Outreach

↓

Reply Engine

↓

Follow-up

↓

Analytics

The CRM is the source of truth.
Supabase is the primary database.
Google Sheets is optional for exports only.

---

## Technology

n8n

Supabase

OpenAI GPT-5.5

UltraMsg

Google Maps Lead Sources

Future Browser Extension

---

## Goal

Build an AI employee capable of managing thousands of WhatsApp sales conversations while maintaining human-level personalization.