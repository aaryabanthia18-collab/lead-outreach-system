# Lead Outreach System

A clean, professional lead management and outreach system built with Next.js. Add leads, automatically research them, generate personalized cold emails, and manage your outreach campaigns.

![Lead Outreach System](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=flat-square&logo=tailwind-css)

## Features

- **Lead Database**: Store names, emails, company, title, and notes
- **Auto-Research**: Automatically gathers info about leads (company, role, recent news)
- **Email Generator**: Creates personalized cold emails based on research data
- **Dashboard**: Review all leads, their status, and generated emails
- **Email Templates**: Customizable templates with variable substitution
- **Status Tracking**: Track leads from "New" → "Researching" → "Ready" → "Approved" → "Sent"

## Pages

- **Dashboard** (`/`): View all leads, filter by status, see statistics
- **Add Lead** (`/leads/new`): Form to input lead details with auto-research
- **Lead Detail** (`/leads/[id]`): View research, generated email, edit and approve
- **Settings** (`/settings`): Manage email templates and API keys

## Tech Stack

- **Framework**: Next.js 14 with static export
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Storage**: LocalStorage (JSON-based, no database needed)
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone or download this repository:
```bash
cd lead-outreach-system
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

This creates a static export in the `dist/` folder, ready for deployment.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. The build settings are pre-configured in `next.config.js`
4. Deploy!

Or use the Vercel CLI:
```bash
npm i -g vercel
vercel
```

### Deploy to Any Static Host

The `dist/` folder contains the static export. Upload it to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- etc.

## Usage

### Adding a Lead

1. Click "Add Lead" in the navigation
2. Fill in the lead's details (name, email, company, title)
3. Click "Add Lead & Research"
4. The system will automatically research the lead
5. You'll be redirected to the lead detail page

### Research

Research is automatically triggered when adding a lead. It gathers:
- Company information
- Role context
- Recent news (simulated)
- Source links

Click "Re-run Research" on any lead to refresh the data.

### Generating Emails

1. Go to a lead's detail page
2. Click "Generate Email" (requires research data)
3. Review the generated email
4. Edit if needed by modifying the template in Settings
5. Click "Approve Email" when ready

### Email Templates

Templates support these variables:
- `{{name}}` - Lead's full name
- `{{email}}` - Lead's email address
- `{{company}}` - Company name
- `{{title}}` - Job title
- `{{research_context}}` - Auto-generated research summary
- `{{value_prop}}` - Value proposition placeholder
- `{{sender_name}}` - Your name from settings

### Status Workflow

1. **New** - Lead just added
2. **Researching** - Research in progress
3. **Ready** - Research complete, email can be generated
4. **Approved** - Email approved and ready to send
5. **Sent** - Email has been sent (manual tracking)

## Data Storage

All data is stored in the browser's LocalStorage:
- Leads: `lead_outreach_leads`
- Templates: `lead_outreach_templates`
- Settings: `lead_outreach_settings`

**Note**: Data is stored locally in your browser. Clear your browser data and the leads will be lost. For production use, consider adding a backend database.

## Customization

### Adding Real Research API

The current research function is simulated. To add real research:

1. Edit `app/research.ts`
2. Replace the mock `researchLead` function with actual API calls
3. Options:
   - **SerpAPI**: Google search results
   - **Clearbit**: Company and person data
   - **LinkedIn API**: Professional profiles
   - **OpenAI GPT-4**: Generate research summaries

Example with OpenAI:
```typescript
export async function researchLead(lead: Lead): Promise<ResearchData> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [{
        role: 'user',
        content: `Research ${lead.name} at ${lead.company}...`
      }]
    })
  });
  // Parse and return research data
}
```

### Adding Email Sending

To actually send emails, integrate with:
- **Resend**: Modern email API
- **SendGrid**: Reliable email delivery
- **AWS SES**: Cost-effective at scale
- **Nodemailer**: For Node.js backends

## Project Structure

```
lead-outreach-system/
├── app/
│   ├── components/
│   │   ├── Button.tsx
│   │   ├── Navigation.tsx
│   │   └── StatusBadge.tsx
│   ├── leads/
│   │   ├── [id]/
│   │   │   └── page.tsx       # Lead detail page
│   │   └── new/
│   │       └── page.tsx       # Add lead form
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx               # Dashboard
│   ├── research.ts            # Research logic
│   ├── settings/
│   │   └── page.tsx           # Settings page
│   ├── storage.ts             # LocalStorage functions
│   └── types.ts               # TypeScript types
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## License

MIT License - feel free to use this for personal or commercial projects.

## Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

---

Built with ❤️ using Next.js and Tailwind CSS.