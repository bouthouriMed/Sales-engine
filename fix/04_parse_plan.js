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
let plan;
try {
  const cleaned = rawOutput.trim().replace(/^```json\n?/, '').replace(/\n?```$/, '').trim();
  plan = JSON.parse(cleaned);
} catch (e) {
  plan = { opening: 'Hola!', main_point: 'Gracias por tu mensaje.', cta: '', psychological_trigger: 'rapport' };
}

const data = $('Parse Strategy').first().json;
return {
  json: {
    ...data,
    plan
  }
};
