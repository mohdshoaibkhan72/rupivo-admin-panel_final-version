import React from 'react';
import { AuditLog } from '../types';
import { Clock, User } from 'lucide-react';

const MOCK_LOGS: AuditLog[] = [
  {
    id: '1',
    user: 'Amit Verma (Risk Head)',
    action: 'Lender Paused',
    details: 'Paused Bajaj Finserv due to API timeout errors.',
    timestamp: '2023-10-25 14:30',
    impactLevel: 'High'
  },
  {
    id: '2',
    user: 'Sarah Lee (Biz Ops)',
    action: 'Rule Modified',
    details: 'Updated "Prime Route" min income from 45k to 50k.',
    timestamp: '2023-10-25 11:15',
    impactLevel: 'Medium'
  },
  {
    id: '3',
    user: 'System Bot',
    action: 'Auto-Scaling',
    details: 'Daily limit reached for KreditBee. Traffic rerouted.',
    timestamp: '2023-10-25 09:00',
    impactLevel: 'High'
  },
  {
    id: '4',
    user: 'Rahul K (Admin)',
    action: 'Login',
    details: 'Admin login from new IP address.',
    timestamp: '2023-10-24 18:45',
    impactLevel: 'Low'
  }
];

const AuditLogs: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-gray-900">System Audit Trail</h3>
          <p className="text-sm text-gray-500">Immutable log of all changes made to the rule engine.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 text-sm bg-white border border-gray-300 rounded hover:bg-gray-50">Export CSV</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Impact</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {MOCK_LOGS.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center gap-2">
                  <Clock size={14} />
                  {log.timestamp}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                   <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs">
                      <User size={12} />
                    </div>
                    {log.user}
                   </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  {log.action}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {log.details}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    log.impactLevel === 'High' ? 'bg-red-100 text-red-800' :
                    log.impactLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {log.impactLevel}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditLogs;