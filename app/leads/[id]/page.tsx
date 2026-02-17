'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navigation from '../../components/Navigation';
import StatusBadge from '../../components/StatusBadge';
import Button from '../../components/Button';
import { Lead } from '../../types';
import { getLeadById, saveLead } from '../../storage';

export default function LeadDetail() {
  const params = useParams();
  const router = useRouter();
  const [lead, setLead] = useState<Lead | null>(null);
  const [editedEmail, setEditedEmail] = useState('');
  const [editedSubject, setEditedSubject] = useState('');

  useEffect(() => {
    const found = getLeadById(params.id as string);
    if (found) {
      setLead(found);
      setEditedEmail(found.generatedEmail?.body || '');
      setEditedSubject(found.generatedEmail?.subject || '');
    }
  }, [params.id]);

  const handleApprove = () => {
    if (!lead) return;
    lead.status = 'approved';
    lead.generatedEmail = {
      ...lead.generatedEmail!,
      subject: editedSubject,
      body: editedEmail,
    };
    lead.updatedAt = new Date().toISOString();
    saveLead(lead);
    setLead({ ...lead });
  };

  const handleMarkSent = () => {
    if (!lead) return;
    lead.status = 'sent';
    lead.updatedAt = new Date().toISOString();
    saveLead(lead);
    setLead({ ...lead });
  };

  if (!lead) {
    return (
      <div>
        <Navigation />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <p>Lead not found</p>
        </main>
      </div>
    );
  }

  return (
    <div>
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push('/')}
            className="text-indigo-600 hover:text-indigo-800 mb-4"
          >
            ← Back to Dashboard
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{lead.name}</h1>
              <p className="text-gray-600">{lead.title} at {lead.company}</p>
            </div>
            <StatusBadge status={lead.status} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column - Research */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-gray-500">Email</label>
                  <p className="text-gray-900">{lead.email}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Company</label>
                  <p className="text-gray-900">{lead.company}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Title</label>
                  <p className="text-gray-900">{lead.title}</p>
                </div>
                {lead.notes && (
                  <div>
                    <label className="text-sm text-gray-500">Notes</label>
                    <p className="text-gray-900">{lead.notes}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Research Data */}
            {lead.research && (
              <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Research Insights</h2>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700">Company Info</h3>
                    <p className="text-sm text-gray-600 mt-1">{lead.research.companyInfo}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700">Role Context</h3>
                    <p className="text-sm text-gray-600 mt-1">{lead.research.roleInfo}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700">Recent News</h3>
                    <ul className="list-disc list-inside text-sm text-gray-600 mt-1 space-y-1">
                      {lead.research.recentNews.map((news, idx) => (
                        <li key={idx}>{news}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700">Sources</h3>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {lead.research.sources.map((source, idx) => (
                        <a
                          key={idx}
                          href={source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-indigo-600 hover:text-indigo-800 underline"
                        >
                          Source {idx + 1}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Generated Email */}
          <div>
            {lead.generatedEmail && (
              <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Generated Email</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <input
                      type="text"
                      value={editedSubject}
                      onChange={(e) => setEditedSubject(e.target.value)}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      disabled={lead.status === 'sent'}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Body</label>
                    <textarea
                      rows={12}
                      value={editedEmail}
                      onChange={(e) => setEditedEmail(e.target.value)}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 font-mono text-sm"
                      disabled={lead.status === 'sent'}
                    />
                  </div>

                  <div className="flex space-x-4 pt-4">
                    {lead.status === 'ready' && (
                      <Button onClick={handleApprove} variant="primary">
                        Approve Email
                      </Button>
                    )}
                    
                    {lead.status === 'approved' && (
                      <Button onClick={handleMarkSent} variant="primary">
                        Mark as Sent
                      </Button>
                    )}
                    
                    {lead.status === 'sent' && (
                      <span className="text-green-600 font-medium">✓ Email sent</span>
                    )}
                  </div>

                  <div className="pt-4 border-t">
                    <a
                      href={`mailto:${lead.email}?subject=${encodeURIComponent(editedSubject)}&body=${encodeURIComponent(editedEmail)}`}
                      className="text-indigo-600 hover:text-indigo-800 text-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in email client →
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
