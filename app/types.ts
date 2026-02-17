export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  title: string;
  notes: string;
  status: 'new' | 'researching' | 'ready' | 'approved' | 'sent';
  createdAt: string;
  updatedAt: string;
  research?: ResearchData;
  generatedEmail?: GeneratedEmail;
}

export interface ResearchData {
  companyInfo: string;
  roleInfo: string;
  recentNews: string[];
  sources: string[];
  generatedAt: string;
}

export interface GeneratedEmail {
  subject: string;
  body: string;
  template: string;
  generatedAt: string;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  isDefault: boolean;
}

export interface Settings {
  apiKey: string;
  defaultTemplate: string;
  senderName: string;
  senderEmail: string;
}