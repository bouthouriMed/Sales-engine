# Updated AI Agent Prompts — Replace memory with Format History

Replace the `text` field (user prompt) in each agent with these. System messages stay the same.

---

## Intent Agent

```
--- CONVERSATION HISTORY ---
{{ $('Format History').first().json.formattedHistory }}

Classify this incoming WhatsApp message:

"{{ $json.incomingMessage }}"

From a lead at {{ $json.businessName }} who is in stage: {{ $json.stage }}

Output JSON only.
```

---

## Emotion Agent

```
--- CONVERSATION HISTORY ---
{{ $('Format History').first().json.formattedHistory }}

Detect the emotion in this message:

"{{ $json.incomingMessage }}"

Output JSON only.
```

---

## Strategy Agent

```
--- CONVERSATION HISTORY ---
{{ $('Format History').first().json.formattedHistory }}

Determine strategy for this reply:

Lead: {{ $json.businessName }} ({{ $json.city }}, {{ $json.category }})
Stage: {{ $json.stage }}
Intent: {{ $json.intent.intent }} ({{ $json.intent.confidence }})
Emotion: {{ $json.emotion.emotion }} ({{ $json.emotion.confidence }})
Goal: {{ $json.goal }}
New State: {{ $json.newState }}

Incoming message: "{{ $json.incomingMessage }}"

IMPORTANT: Use the conversation history above to avoid repeating yourself, address unresolved objections, and build on previous interactions.

Output JSON strategy only.
```

---

## Planner Agent

```
--- CONVERSATION HISTORY ---
{{ $('Format History').first().json.formattedHistory }}

Plan a reply for this lead:

Lead: {{ $json.businessName }}
Intent: {{ $json.intent.intent }}
Emotion: {{ $json.emotion.emotion }}
Goal: {{ $json.strategy.goal }}
Action: {{ $json.strategy.next_action }}

Incoming: "{{ $json.incomingMessage }}"

IMPORTANT: Reference previous messages from the conversation history. If they raised an objection before, address it. If you promised something, follow up.

Plan the reply structure. JSON only.
```

---

## Writer Agent

```
--- CONVERSATION HISTORY ---
{{ $('Format History').first().json.formattedHistory }}

Write a reply for this lead:

Business: {{ $json.businessName }}
Intent: {{ $json.intent.intent }}
Emotion: {{ $json.emotion.emotion }}
Goal: {{ $json.strategy.goal }}

Plan:
- Opening: {{ $json.plan.opening }}
- Main: {{ $json.plan.main_point }}
- CTA: {{ $json.plan.cta }}

CRITICAL: This is NOT the first message. Use the conversation history to:
- Reference previous conversation naturally (not robotically)
- Address any unresolved objections
- Follow up on promises you made
- Build on what you know about them
- Never repeat the same question or information

Write the reply now:
```
