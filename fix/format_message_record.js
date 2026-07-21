function extractText(nodeOutput) {
  if (!nodeOutput) return '';
  if (typeof nodeOutput === 'string') return nodeOutput;
  if (nodeOutput.text) return nodeOutput.text;
  if (nodeOutput.response && nodeOutput.response.generations && nodeOutput.response.generations[0] && nodeOutput.response.generations[0][0]) {
    return nodeOutput.response.generations[0][0].text || '';
  }
  if (typeof nodeOutput.response === 'string') return nodeOutput.response;
  if (nodeOutput.output) {
    if (typeof nodeOutput.output === 'string') return nodeOutput.output;
    if (nodeOutput.output[0] && nodeOutput.output[0].content && nodeOutput.output[0].content[0]) {
      return nodeOutput.output[0].content[0].text || '';
    }
  }
  return '';
}

const lead = $('Parse Strategy').first().json;
const message = extractText($('Writer Agent').first().json);
const whatsappResult = $input.first().json;

const now = new Date().toISOString();
const sent = whatsappResult.sent === 'true' || whatsappResult.message === 'ok';

return {
  json: {
    'Lead Id': lead.leadId || lead.Id || '',
    'Business Name': lead.businessName,
    'Phone': lead.phone,
    'Message': message,
    'Direction': 'outbound',
    'Channel': 'whatsapp',
    'Status': sent ? 'sent' : 'failed',
    'Timestamp': now,
    'Message Id': 'msg_' + Date.now()
  }
};
