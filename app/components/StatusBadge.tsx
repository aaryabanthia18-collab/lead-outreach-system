'use client';

interface StatusBadgeProps {
  status: string;
}

const statusConfig: Record<string, { color: string; label: string }> = {
  new: { color: 'bg-gray-100 text-gray-800', label: 'New' },
  researching: { color: 'bg-yellow-100 text-yellow-800', label: 'Researching' },
  ready: { color: 'bg-blue-100 text-blue-800', label: 'Ready' },
  approved: { color: 'bg-green-100 text-green-800', label: 'Approved' },
  sent: { color: 'bg-purple-100 text-purple-800', label: 'Sent' },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.new;
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  );
}