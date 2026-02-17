'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navigation from './components/Navigation';
import StatusBadge from './components/StatusBadge';
import Button from './components/Button';
import { Lead } from './types';
import { getLeads, deleteLead } from './storage';

export default function Dashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState('all');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLeads(getLeads());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this lead?')) {
      deleteLead(id);
      setLeads(getLeads());
    }
  };

  const filteredLeads = filter === 'all' 
    ? leads 
    : leads.filter(l => l.status === filter);

  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === 'new').length,
    researching: leads.filter(l => l.status === 'researching').length,
    ready: leads.filter(l => l.status === 'ready').length,
    approved: leads.filter(l => l.status === 'approved').length,
    sent: leads.filter(l => l.status === 'sent').length,
  };

  if (!mounted) {
    return <div className="min-h-screen bg-gray-50"><Navigation /></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">Manage your leads and outreach campaigns</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { label: 'Total', value: stats.total, color: 'bg-gray-500' },
            { label: 'New', value: stats.new, color: 'bg-gray-400' },
            { label: 'Researching', value: stats.researching, color: 'bg-yellow-500' },
            { label: 'Ready', value: stats.ready, color: 'bg-blue-500' },
            { label: 'Approved', value: stats.approved, color: 'bg-green-500' },
            { label: 'Sent', value: stats.sent, color: 'bg-purple-500' },
          ].map((stat) => (
            <button
              key={stat.label}
              onClick={() => setFilter(stat.label.toLowerCase())}
              className={`p-4 rounded-lg text-white text-left transition-opacity hover:opacity-90 ${stat.color} ${
                filter === stat.label.toLowerCase() ? 'ring-4 ring-offset-2 ring-gray-300' : ''
              }`}
            >
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm opacity-90">{stat.label}</p>
            </button>
          ))}
        </div>

        {filter !== 'all' && (
          <div className="mb-4">
            <Button variant="outline" size="sm" onClick={() => setFilter('all')}>
              Clear Filter
            </Button>
          </div>
        )}

        {/* Leads Table */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          {filteredLeads.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-500 mb-4">No leads found</p>
              <Link href="/leads/new">
                <Button>Add Your First Lead</Button>
              </Link>
            </div>
          ) : (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link href={`/lead/?id=${lead.id}`} className="text-indigo-600 hover:text-indigo-900 font-medium">
                        {lead.name}
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-900">{lead.company}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">{lead.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={lead.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                      {lead.generatedEmail ? (
                        <span className="text-green-600">✓ Ready</span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link href={`/lead/?id=${lead.id}`} className="text-indigo-600 hover:text-indigo-900 mr-4">
                        View
                      </Link>
                      <button
                        onClick={() => handleDelete(lead.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}