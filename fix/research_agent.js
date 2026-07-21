const item = $input.first();
if (!item || !item.json) {
  return { json: { error: "no_input", businessName: "UNKNOWN", phone: "", city: "", category: "", leadId: "ERROR", digitalPresence: "No data received", hasWebsite: false, hasInstagram: false, hasFacebook: false, leadScore: 0, websiteScore: 0, digitalScore: 0 } };
}
const lead = item.json;

const website = lead.Website || "";
const instagram = lead.Instagram || "";
const facebook = lead.Facebook || "";
const rating = parseFloat(lead.Rating) || 0;
const reviews = parseInt(lead.Reviews) || 0;
const category = lead.Category || "";
const city = lead.City || "";

let digitalPresence = [];
if (website) digitalPresence.push("Has website: " + website);
else digitalPresence.push("NO website");
if (instagram) digitalPresence.push("Has Instagram: " + instagram);
else digitalPresence.push("NO Instagram");
if (facebook) digitalPresence.push("Has Facebook: " + facebook);
else digitalPresence.push("NO Facebook");
if (rating > 0) digitalPresence.push("Google rating: " + rating + " (" + reviews + " reviews)");

return {
  json: {
    leadId: lead.Id || "",
    businessName: lead["Business Name"] || lead.title || "UNKNOWN",
    ownerName: lead["Owner Name"] || "",
    phone: lead.Phone || lead.phone || "",
    city: city,
    category: category,
    leadScore: parseFloat(lead["Lead Score"]) || 0,
    websiteScore: parseFloat(lead["Website Score"]) || 0,
    digitalScore: parseFloat(lead["Digital Score"]) || 0,
    digitalPresence: digitalPresence.join("; "),
    hasWebsite: !!website,
    hasInstagram: !!instagram,
    hasFacebook: !!facebook
  }
};
