function extractText(nodeOutput) {
  if (!nodeOutput) return '{}';
  if (typeof nodeOutput === 'string') return nodeOutput;
  // n8n chainLlm / AI Agent flat output
  if (nodeOutput.text) return nodeOutput.text;
  // LangChain nested format
  if (nodeOutput.response && nodeOutput.response.generations && nodeOutput.response.generations[0] && nodeOutput.response.generations[0][0]) {
    return nodeOutput.response.generations[0][0].text || '{}';
  }
  if (typeof nodeOutput.response === 'string') return nodeOutput.response;
  if (nodeOutput.output) {
    if (typeof nodeOutput.output === 'string') return nodeOutput.output;
    if (nodeOutput.output[0] && nodeOutput.output[0].content && nodeOutput.output[0].content[0]) {
      return nodeOutput.output[0].content[0].text || '{}';
    }
  }
  return JSON.stringify(nodeOutput);
}

const rawOutput = extractText($input.first().json);
let strategy;
try {
  const cleaned = rawOutput.trim().replace(/^```json\n?/, '').replace(/\n?```$/, '').trim();
  strategy = JSON.parse(cleaned);
} catch (e) {
  strategy = {
    goal: 'generate_interest',
    approach: 'value_first',
    angle: 'digital_presence_gap',
    risk_factors: ['parse_error'],
    recommended_tone: 'casual'
  };
}

const lead = $('Research Agent').first().json;
return {
  json: {
    ...lead,
    strategy
  }
};
