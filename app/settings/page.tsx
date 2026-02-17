'use client';

import { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import Button from '../components/Button';
import { EmailTemplate, Settings } from '../types';
import { getTemplates, saveTemplate, deleteTemplate, getSettings, saveSettings } from '../storage';

export default function Settings() {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [settings, setSettings] = useState<Settings>({
    apiKey: '',
    defaultTemplate: '',
    senderName: '',
    senderEmail: '',
  });
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    subject: '',
    body: '',
  });
  const [showAddTemplate, setShowAddTemplate] = useState(false);

  useEffect(() => {
    setTemplates(getTemplates());
    setSettings(getSettings());
  }, []);

  const handleSaveSettings = () => {
    saveSettings(settings);
    alert('Settings saved!');
  };

  const handleAddTemplate = () => {
    const template: EmailTemplate = {
      id: Date.now().toString(),
      ...newTemplate,
      isDefault: templates.length === 0,
    };
    saveTemplate(template);
    setTemplates(getTemplates());
    setNewTemplate({ name: '', subject: '', body: '' });
    setShowAddTemplate(false);
  };

  const handleDeleteTemplate = (id: string) => {
    if (confirm('Delete this template?')) {
      deleteTemplate(id);
      setTemplates(getTemplates());
    }
  };

  const handleSetDefault = (id: string) => {
    const updated = templates.map(t => ({
      ...t,
      isDefault: t.id === id,
    }));
    updated.forEach(saveTemplate);
    setTemplates(updated);
  };

  return (
    <div>
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>

        {/* General Settings */}
        <div className="bg-white shadow rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">General Settings</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
              <input
                type="text"
                value={settings.senderName}
                onChange={(e) => setSettings({ ...settings, senderName: e.target.value })}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Your Name"
              />
              <p className="text-sm text-gray-500 mt-1">Used as signature in generated emails</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Email</label>
              <input
                type="email"
                value={settings.senderEmail}
                onChange={(e) => setSettings({ ...settings, senderEmail: e.target.value })}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="you@company.com"
              />
            </div>

            <Button onClick={handleSaveSettings}>Save Settings</Button>
          </div>
        </div>

        {/* Email Templates */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Email Templates</h2>
            <Button onClick={() => setShowAddTemplate(true)} variant="outline">+ Add Template</Button>
          </div>

          {/* Add Template Form */}
          {showAddTemplate && (
            <div className="bg-gray-50 p-4 rounded-lg mb-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Template Name</label>
                <input
                  type="text"
                  value={newTemplate.name}
                  onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="e.g., Professional Introduction"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject Line</label>
                <input
                  type="text"
                  value={newTemplate.subject}
                  onChange={(e) => setNewTemplate({ ...newTemplate, subject: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="e.g., Quick question about {{company}}"
                />
                <p className="text-xs text-gray-500 mt-1">Use {'{{name}}'}, {'{{company}}'}, {'{{title}}'} as placeholders</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Body</label>
                <textarea
                  rows={6}
                  value={newTemplate.body}
                  onChange={(e) => setNewTemplate({ ...newTemplate, body: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md font-mono text-sm"
                  placeholder="Hi {{name}},..."
                />
                <p className="text-xs text-gray-500 mt-1">Available placeholders: {'{{name}}'}, {'{{company}}'}, {'{{title}}'}, {'{{research_context}}'}, {'{{sender_name}}'}</p>
              </div>

              <div className="flex space-x-4">
                <Button onClick={handleAddTemplate}>Save Template</Button>
                <button
                  onClick={() => setShowAddTemplate(false)}
                  className="text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Templates List */}
          <div className="space-y-4">
            {templates.map((template) => (
              <div key={template.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900">{template.name}</h3>
                      {template.isDefault && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Default</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Subject: {template.subject}</p>
                    <pre className="text-xs text-gray-500 mt-2 bg-gray-50 p-2 rounded overflow-x-auto">
                      {template.body.substring(0, 100)}...
                    </pre>
                  </div>
                  
                  <div className="flex space-x-2">
                    {!template.isDefault && (
                      <button
                        onClick={() => handleSetDefault(template.id)}
                        className="text-sm text-indigo-600 hover:text-indigo-800"
                      >
                        Set Default
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteTemplate(template.id)}
                      className="text-sm text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
