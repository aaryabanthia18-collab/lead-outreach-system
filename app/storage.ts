import { Lead, EmailTemplate, Settings } from './types';

const STORAGE_KEYS = {
  leads: 'lead_outreach_leads',
  templates: 'lead_outreach_templates',
  settings: 'lead_outreach_settings',
};

// Default templates
const defaultTemplates: EmailTemplate[] = [
  {
    id: 'default-1',
    name: 'Professional Introduction',
    subject: 'Quick question about {{company}}',
    body: `Hi {{name}},

I hope this email finds you well. I came across {{company}} and was impressed by your work in the industry.

{{research_context}}

I believe there might be a great opportunity for us to collaborate. Would you be open to a brief conversation about how we could help {{company}} achieve its goals?

Looking forward to hearing from you.

Best regards,
{{sender_name}}`,
    isDefault: true,
  },
  {
    id: 'default-2',
    name: 'Value Proposition',
    subject: 'Idea for {{company}}',
    body: `Hi {{name}},

I'm reaching out because I noticed {{company}} is making waves in the industry. As the {{title}}, you're likely always looking for ways to stay ahead.

{{research_context}}

I have an idea that could help {{company}} {{value_prop}}. Would you be interested in a quick chat to explore this further?

Best,
{{sender_name}}`,
    isDefault: false,
  },
];

const defaultSettings: Settings = {
  apiKey: '',
  defaultTemplate: 'default-1',
  senderName: '',
  senderEmail: '',
};

// Leads
export function getLeads(): Lead[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.leads);
  return data ? JSON.parse(data) : [];
}

export function saveLead(lead: Lead): void {
  const leads = getLeads();
  const existingIndex = leads.findIndex(l => l.id === lead.id);
  if (existingIndex >= 0) {
    leads[existingIndex] = lead;
  } else {
    leads.push(lead);
  }
  localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(leads));
}

export function deleteLead(id: string): void {
  const leads = getLeads().filter(l => l.id !== id);
  localStorage.setItem(STORAGE_KEYS.leads, JSON.stringify(leads));
}

export function getLeadById(id: string): Lead | undefined {
  return getLeads().find(l => l.id === id);
}

// Templates
export function getTemplates(): EmailTemplate[] {
  if (typeof window === 'undefined') return defaultTemplates;
  const data = localStorage.getItem(STORAGE_KEYS.templates);
  return data ? JSON.parse(data) : defaultTemplates;
}

export function saveTemplate(template: EmailTemplate): void {
  const templates = getTemplates();
  const existingIndex = templates.findIndex(t => t.id === template.id);
  if (existingIndex >= 0) {
    templates[existingIndex] = template;
  } else {
    templates.push(template);
  }
  localStorage.setItem(STORAGE_KEYS.templates, JSON.stringify(templates));
}

export function deleteTemplate(id: string): void {
  const templates = getTemplates().filter(t => t.id !== id);
  localStorage.setItem(STORAGE_KEYS.templates, JSON.stringify(templates));
}

// Settings
export function getSettings(): Settings {
  if (typeof window === 'undefined') return defaultSettings;
  const data = localStorage.getItem(STORAGE_KEYS.settings);
  return data ? JSON.parse(data) : defaultSettings;
}

export function saveSettings(settings: Settings): void {
  localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
}