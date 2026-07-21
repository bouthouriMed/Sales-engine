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
let review;
try {
  const cleaned = rawOutput.trim().replace(/^```json\n?/, '').replace(/\n?```$/, '').trim();
  review = JSON.parse(cleaned);
} catch (e) {
  review = { approved: false, quality_score: 0, issues: ['parse_error'] };
}

const message = extractText($('Writer Agent').first().json);
const data = $('Parse Strategy').first().json;

return {
  json: {
    ...data,
    message,
    review
  }
};
