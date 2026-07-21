const lead = $('Parse Strategy').first().json;
return {
  json: {
    'Id': lead.leadId || lead.Id || '',
    'Status': 'contacted',
    'Current Stage': 'outreach_sent',
    'Updated At': new Date().toISOString()
  }
};
