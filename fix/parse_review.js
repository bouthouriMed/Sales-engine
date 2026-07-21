function extractText(nodeOutput) {
  if (!nodeOutput) return '{}';
  if (typeof nodeOutput === 'string') return nodeOutput;
  if (nodeOutput.text) return nodeOutput.text;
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

function extractJSON(raw) {
  let s = raw.trim();
  s = s.replace(/^```json\s*/i, '').replace(/\s*```$/i, '').trim();
  s = s.replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();
  try { return JSON.parse(s); } catch(e) {}
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start !== -1 && end > start) {
    try { return JSON.parse(s.substring(start, end + 1)); } catch(e) {}
  }
  return null;
}

const rawOutput = extractText($input.first().json);
let review = extractJSON(rawOutput);

if (!review) {
  review = { approved: false, quality_score: 0, issues: ['review_parse_error'], raw: rawOutput.substring(0, 200) };
}

const message = extractText($('Writer Agent').first().json);
const lead = $('Parse Strategy').first().json;

return {
  json: {
    ...lead,
    message,
    review
  }
};
