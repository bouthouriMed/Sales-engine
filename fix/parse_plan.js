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

const rawOutput = extractText($input.first().json);
let plan;
try {
  const cleaned = rawOutput.trim().replace(/^```json\n?/, '').replace(/\n?```$/, '').trim();
  plan = JSON.parse(cleaned);
} catch (e) {
  plan = {
    opening: 'Buenas!',
    main_point: 'Vi que no teneis web y me parecio interesante.',
    cta: 'Si quieres te puedo hacer una muestra sin compromiso.',
    psychological_trigger: 'curiosity'
  };
}

const data = $('Parse Strategy').first().json;
return {
  json: {
    ...data,
    plan
  }
};
