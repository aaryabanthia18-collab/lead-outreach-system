import { Lead, ResearchData, GeneratedEmail, EmailTemplate } from './types';

// Simulated research function - in production, this would call an API
export async function researchLead(lead: Lead): Promise<ResearchData> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Generate mock research based on company and title
  const companyInfo = `${lead.company} is a leading company in their industry, known for innovation and growth. They have been expanding their operations and investing in new technologies.`;
  
  const roleInfo = `As ${lead.title} at ${lead.company}, ${lead.name} likely oversees key strategic initiatives and decision-making processes.`;
  
  const recentNews = [
    `${lead.company} recently announced new initiatives in their core business area.`,
    `Industry reports show ${lead.company} is positioned for growth in the coming year.`,
    `${lead.name} has been mentioned in recent industry publications discussing ${lead.company}'s strategy.`,
  ];
  
  return {
    companyInfo,
    roleInfo,
    recentNews,
    sources: [
      `https://www.google.com/search?q=${encodeURIComponent(lead.company)}`,
      `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(lead.name + ' ' + lead.company)}`,
    ],
    generatedAt: new Date().toISOString(),
  };
}

export function generateEmail(lead: Lead, template: EmailTemplate): GeneratedEmail {
  const researchContext = lead.research 
    ? `I noticed that ${lead.research.companyInfo.substring(0, 150)}...`
    : `I've been following ${lead.company}'s journey and am impressed by your progress.`;
  
  const subject = template.subject
    .replace(/\{\{name\}\}/g, lead.name)
    .replace(/\{\{company\}\}/g, lead.company)
    .replace(/\{\{title\}\}/g, lead.title);
  
  const body = template.body
    .replace(/\{\{name\}\}/g, lead.name)
    .replace(/\{\{company\}\}/g, lead.company)
    .replace(/\{\{title\}\}/g, lead.title)
    .replace(/\{\{research_context\}\}/g, researchContext)
    .replace(/\{\{value_prop\}\}/g, 'increase efficiency and drive growth')
    .replace(/\{\{sender_name\}\}/g, 'Your Name');
  
  return {
    subject,
    body,
    template: template.id,
    generatedAt: new Date().toISOString(),
  };
}