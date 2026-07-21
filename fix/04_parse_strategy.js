function extractText(nodeOutput) {
  if (!nodeOutput) return '{}';
  if (typeof nodeOutput === 'string') return nodeOutput;
  if (nodeOutput.output && nodeOutput.output[0] && nodeOutput.output[0].content && nodeOutput.output[0].content[0]) {
    return nodeOutput.output[0].content[0].text || '{}';
  }
  if (nodeOutput.text) return nodeOutput.text;
  return JSON.stringify(nodeOutput);
}

const rawOutput = extractText($input.first().json);
let strategy;
try {
  const cleaned = rawOutput.trim().replace(/^```json\n?/, '').replace(/\n?```$/, '').trim();
  strategy = JSON.parse(cleaned);
} catch (e) {
  strategy = { goal: 'continue_conversation', next_action: 'send_reply', reason: 'fallback' };
}

const data = $('State Machine').first().json;
return {
  json: {
    ...data,
    strategy
  }
};
