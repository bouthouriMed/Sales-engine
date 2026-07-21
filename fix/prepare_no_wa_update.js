const lead = $('Parse Strategy').first().json;
return {
  json: {
    'Id': lead.leadId || lead.Id || '',
    'Status': 'contacted',
    'Current Stage': 'no_whatsapp',
    'Updated At': new Date().toISOString()
  }
};
