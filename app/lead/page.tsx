'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import StatusBadge from '../components/StatusBadge';
import Button from '../components/Button';
import { Lead } from '../types';
import { getLeadById, saveLead, deleteLead } from '../storage';
import { getTemplates } from '../storage';
import { researchLead, generateEmail } from '../research';

function LeadDetailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const leadId = searchParams.get('id');
  
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('research');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!leadId) {
      router.push('/');
      return;
    }
    const found = getLeadById(leadId);
    if (found) {
      setLead(found);
    } else {
      router.push('/');
    }
  }, [leadId, router]);

  const handleResearch = async () => {
    if (!lead) return;
    setLoading(true);
    
    const updatedLead = { ...lead, status: 'researching' as const };
    setLead(updatedLead);
    saveLead(updatedLead);

    try {
      const research = await researchLead(lead);
      const finalLead = { 
        ...updatedLead, 
        research, 
        status: 'ready' as const,
        updatedAt: new Date().toISOString(),
      };
      setLead(finalLead);
      saveLead(finalLead);
    } catch (error) {
      const errorLead = { 
        ...updatedLead, 
        status: 'new' as const,
        updatedAt: new Date().toISOString(),
      };
      setLead(errorLead);
      saveLead(errorLead);
    }
    
    setLoading(false);
  };

  const handleGenerateEmail = () => {
    if (!lead) return;
    
    const templates = getTemplates();
    const defaultTemplate = templates.find(t => t.isDefault) || templates[0];
    
    if (!defaultTemplate) return;

    const generatedEmail = generateEmail(lead, defaultTemplate);
    const updatedLead = { 
      ...lead, 
      generatedEmail,
      status: 'ready' as const,
      updatedAt: new Date().toISOString(),
    };
    setLead(updatedLead);
    saveLead(updatedLead);
  };

  const handleApprove = () => {
    if (!lead) return;
    const updatedLead = { 
      ...lead, 
      status: 'approved' as const,
      updatedAt: new Date().toISOString(),
    };
    setLead(updatedLead);
    saveLead(updatedLead);
  };

  const handleDelete = () => {
    if (!lead) return;
    if (confirm('Are you sure you want to delete this lead?')) {
      deleteLead(lead.id);
      router.push('/');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  if (!mounted || !lead) {
    return <div className="min-h-screen bg-gray-50"><Navigation /></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/" className="text-indigo-600 hover:text-indigo-900 text-sm">
              ← Back to Dashboard
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mt-2">{lead.name}</h1>
            <div className="mt-2 flex items-center space-x-4">
              <StatusBadge status={lead.status} />
              <span className="text-gray-500">{lead.title} at {lead.company}</span>
            </div>
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={handleDelete}>Delete</Button>
            {lead.status === 'approved' && (
              <Button variant="secondary">Mark as Sent</Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Info & Actions */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a href={`mailto:${lead.email}`} className="text-indigo-600 hover:text-indigo-900">
                    {lead.email}
                  </a>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Company</p>
                  <p className="text-gray-900">{lead.company}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Title</p>
                  <p className="text-gray-900">{lead.title}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Actions</h2>
              <div className="space-y-3">
                <Button 
                  onClick={handleResearch} 
                  loading={loading}
                  disabled={loading}
                  className="w-full"
                >
                  {lead.research ? 'Re-run Research' : 'Research Lead'}
                </Button>
                
                {lead.research && (
                  <Button 
                    onClick={handleGenerateEmail}
                    className="w-full"
                    disabled={!lead.research}
                  >
                    {lead.generatedEmail ? 'Regenerate Email' : 'Generate Email'}
                  </Button>
                )}
                
                {lead.generatedEmail && lead.status !== 'approved' && (
                  <Button 
                    onClick={handleApprove}
                    variant="secondary"
                    className="w-full"
                  >
                    Approve Email
                  </Button>
                )}
              </div>
            </div>

            {/* Notes */}
            {lead.notes && (
              <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">Notes</h2>
                <p className="text-gray-600 whitespace-pre-wrap">{lead.notes}</p>
              </div>
            )}
          </div>

          {/* Right Column - Research & Email */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="-mb-px flex space-x-8">
                {['research', 'email'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`${
                      activeTab === tab
                        ? 'border-indigo-500 text-indigo-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm capitalize`}
                  >
                    {tab === 'research' ? 'Research' : 'Generated Email'}
                  </button>
                ))}
              </nav>
            </div>

            {/* Research Tab */}
            {activeTab === 'research' && (
              <div className="bg-white shadow rounded-lg p-6">
                {lead.research ? (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                        Company Information
                      </h3>
                      <p className="text-gray-900">{lead.research.companyInfo}</p>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                        Role Information
                      </h3>
                      <p className="text-gray-900">{lead.research.roleInfo}</p>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                        Recent News
                      </h3>
                      <ul className="list-disc list-inside space-y-2">
                        {lead.research.recentNews.map((news, i) => (
                          <li key={i} className="text-gray-900">{news}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                        Sources
                      </h3>
                      <div className="space-y-1">
                        {lead.research.sources.map((source, i) => (
                          <a 
                            key={i}
                            href={source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-indigo-600 hover:text-indigo-900 text-sm truncate"
                          >
                            {source}
                          </a>
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-xs text-gray-400">
                      Generated: {new Date(lead.research.generatedAt).toLocaleString()}
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500 mb-4">No research data yet</p>
                    <Button onClick={handleResearch} loading={loading}>
                      Research Now
                    </Button>
                  </div>
                )}
              </div>
            )}

            {/* Email Tab */}
            {activeTab === 'email' && (
              <div className="bg-white shadow rounded-lg p-6">
                {lead.generatedEmail ? (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Subject
                        </h3>
                        <button
                          onClick={() => copyToClipboard(lead.generatedEmail!.subject)}
                          className="text-indigo-600 hover:text-indigo-900 text-sm"
                        >
                          Copy
                        </button>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-md">
                        <p className="text-gray-900">{lead.generatedEmail.subject}</p>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                          Email Body
                        </h3>
                        <button
                          onClick={() => copyToClipboard(lead.generatedEmail!.body)}
                          className="text-indigo-600 hover:text-indigo-900 text-sm"
                        >
                          Copy
                        </button>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-md">
                        <pre className="text-gray-900 whitespace-pre-wrap font-sans">{lead.generatedEmail.body}</pre>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t">
                      <p className="text-xs text-gray-400">
                        Generated: {new Date(lead.generatedEmail.generatedAt).toLocaleString()}
                      </p>
                      
                      {lead.status !== 'approved' && (
                        <Button onClick={handleApprove}>Approve Email</Button>
                      )}
                      {lead.status === 'approved' && (
                        <span className="text-green-600 font-medium">✓ Approved</span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500 mb-4">No email generated yet</p>
                    {lead.research ? (
                      <Button onClick={handleGenerateEmail}>Generate Email</Button>
                    ) : (
                      <p className="text-sm text-gray-400">Research the lead first to generate an email</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function LeadDetail() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50"><Navigation /></div>}>
      <LeadDetailContent />
    </Suspense>
  );
}