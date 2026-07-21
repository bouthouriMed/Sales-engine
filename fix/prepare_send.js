const item = $input.first().json;
const rawPhone = item.phone || item.Phone || '';
const phone = String(rawPhone).replace(/\D/g, '');
const message = String(item.message || '');
const businessName = String(item.businessName || item['Business Name'] || '');

return {
  json: {
    to: phone,
    body: message,
    businessName: businessName,
    debug_phone_type: typeof rawPhone,
    debug_phone_value: JSON.stringify(rawPhone),
    debug_all_keys: Object.keys(item).join(', ')
  }
};
