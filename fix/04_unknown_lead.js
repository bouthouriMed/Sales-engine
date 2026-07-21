const item = $input.first();
const phone = (item && item.json) ? item.json.phone : 'unknown';
return {
  json: {
    success: false,
    message: 'Lead not found in system',
    phone: phone
  }
};
