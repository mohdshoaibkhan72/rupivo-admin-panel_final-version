import React, { useState } from 'react';
import { Application, TimelineEvent } from '../types';
import { 
  Search, 
  Filter, 
  ChevronRight, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  FileText, 
  X, 
  MoreHorizontal,
  ArrowRight,
  Shield,
  Activity,
  RefreshCw,
  Terminal,
  CreditCard,
  User,
  TrendingUp
} from 'lucide-react';

// --- Mock Data ---
const MOCK_APPLICATIONS: Application[] = [
  {
    id: 'APP-2023-1001',
    customerId: 'CUST-101',
    customerName: 'Rahul Sharma',
    amount: 150000,
    requestDate: '2023-10-26 09:30 AM',
    lastUpdated: '2023-10-26 10:15 AM',
    status: 'In Progress',
    currentStage: 'Lender Matching',
    riskScore: 720,
    timeline: [
      { id: 't1', stage: 'KYC', status: 'Success', title: 'KYC Verified', timestamp: '09:35 AM', details: 'Aadhaar OK, PAN OK' },
      { id: 't2', stage: 'Underwriting', status: 'Success', title: 'Bureau Check Passed', timestamp: '09:38 AM', details: 'CIBIL 750', metadata: { 'provider': 'Experian', 'latency': '450ms' } },
      { id: 't3', stage: 'Lender Match', status: 'Pending', title: 'Broadcasting to Lenders', timestamp: '10:15 AM', details: 'Waiting for HDFC, KreditBee responses' }
    ]
  },
  {
    id: 'APP-2023-1002',
    customerId: 'CUST-105',
    customerName: 'Priya Singh',
    amount: 500000,
    requestDate: '2023-10-25 02:00 PM',
    lastUpdated: '2023-10-25 04:30 PM',
    status: 'Action Required',
    currentStage: 'Underwriting',
    lenderName: 'HDFC Bank',
    riskScore: 650,
    timeline: [
      { id: 't1', stage: 'KYC', status: 'Success', title: 'KYC Verified', timestamp: '02:05 PM', details: 'Video KYC Completed' },
      { id: 't2', stage: 'Underwriting', status: 'Warning', title: 'Income Mismatch', timestamp: '02:15 PM', details: 'Declared: 50k, Bank Statement: 32k', metadata: { 'error_code': 'INC_MISMATCH_004' } },
      { id: 't3', stage: 'Underwriting', status: 'Failed', title: 'Bank Statement Analysis Failed', timestamp: '04:30 PM', details: 'File format corrupted or password protected.' }
    ]
  },
  {
    id: 'APP-2023-1003',
    customerId: 'CUST-199',
    customerName: 'Vikram Malhotra',
    amount: 75000,
    requestDate: '2023-10-24 11:00 AM',
    lastUpdated: '2023-10-24 01:00 PM',
    status: 'Disbursed',
    currentStage: 'Complete',
    lenderName: 'KreditBee',
    riskScore: 780,
    timeline: [
      { id: 't1', stage: 'KYC', status: 'Success', title: 'KYC Verified', timestamp: '11:05 AM' },
      { id: 't2', stage: 'Lender Match', status: 'Success', title: 'Offer Accepted', timestamp: '11:30 AM', details: 'Selected KreditBee @ 18% ROI' },
      { id: 't3', stage: 'Offer', status: 'Success', title: 'E-Mandate Setup', timestamp: '12:00 PM', details: 'Nach Active' },
      { id: 't4', stage: 'Disbursal', status: 'Success', title: 'Funds Transferred', timestamp: '01:00 PM', details: 'UTR: KKB123456789' }
    ]
  }
];

const ApplicationManager: React.FC = () => {
  const [apps, setApps] = useState<Application[]>(MOCK_APPLICATIONS);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [detailTab, setDetailTab] = useState<'timeline' | 'logs' | 'customer'>('timeline');

  // Filter Logic
  const filteredApps = apps.filter(app => {
    const matchesSearch = 
      app.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
      app.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || app.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Disbursed': return 'bg-green-100 text-green-700 border-green-200';
      case 'Approved': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      case 'Action Required': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'In Progress': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTimelineIcon = (status: string) => {
      switch(status) {
          case 'Success': return <CheckCircle size={16} className="text-white" />;
          case 'Failed': return <X size={16} className="text-white" />;
          case 'Warning': return <AlertCircle size={16} className="text-white" />;
          default: return <Clock size={16} className="text-white" />;
      }
  };

  const getTimelineColor = (status: string) => {
      switch(status) {
          case 'Success': return 'bg-green-500';
          case 'Failed': return 'bg-red-500';
          case 'Warning': return 'bg-orange-500';
          default: return 'bg-gray-300';
      }
  };

  return (
    <div className="flex h-[calc(100vh-140px)] gap-6">
      
      {/* LEFT: Application List */}
      <div className={`flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 ${selectedApp ? 'w-1/2' : 'w-full'}`}>
        
        {/* Header Stats - NEW IMPROVED LAYOUT */}
        <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 border-b border-gray-200">
             {/* Total */}
             <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                <div>
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Applications</p>
                   <h3 className="text-2xl font-bold text-gray-900 mt-1">1,245</h3>
                </div>
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                   <FileText size={20} />
                </div>
             </div>

             {/* In Progress */}
             <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                <div>
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">In Progress</p>
                   <h3 className="text-2xl font-bold text-purple-600 mt-1">85</h3>
                </div>
                 <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                   <Clock size={20} />
                </div>
             </div>

             {/* Approved Today */}
             <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                <div>
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Approved Today</p>
                   <div className="flex items-baseline gap-2">
                     <h3 className="text-2xl font-bold text-green-600 mt-1">145</h3>
                     <span className="text-xs font-medium text-green-600 flex items-center bg-green-50 px-1 rounded"><TrendingUp size={10} className="mr-1"/> +12%</span>
                   </div>
                </div>
                 <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                   <CheckCircle size={20} />
                </div>
             </div>

             {/* Rejected Today */}
             <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                <div>
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Rejected Today</p>
                   <h3 className="text-2xl font-bold text-red-600 mt-1">32</h3>
                </div>
                 <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                   <X size={20} />
                </div>
             </div>
        </div>

        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex gap-3 items-center">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <input 
                    type="text" 
                    placeholder="Search by ID or Name..."
                    className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <select 
                className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-500"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
            >
                <option value="All">All Status</option>
                <option value="In Progress">In Progress</option>
                <option value="Action Required">Action Required</option>
                <option value="Disbursed">Disbursed</option>
                <option value="Rejected">Rejected</option>
            </select>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg border border-gray-200">
                <Filter size={16} />
            </button>
        </div>

        {/* List Table */}
        <div className="flex-1 overflow-auto">
            <table className="min-w-full divide-y divide-gray-100">
                <thead className="bg-gray-50 sticky top-0 z-10">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Application</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Amount / Risk</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Stage & Status</th>
                        <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Action</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                    {filteredApps.map(app => (
                        <tr 
                            key={app.id} 
                            onClick={() => setSelectedApp(app)}
                            className={`cursor-pointer transition-colors ${selectedApp?.id === app.id ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                        >
                            <td className="px-6 py-4">
                                <div className="flex flex-col">
                                    <span className="font-bold text-gray-900 text-sm">{app.customerName}</span>
                                    <span className="text-xs text-gray-500 font-mono">{app.id}</span>
                                    <span className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
                                        <Clock size={10} /> {app.lastUpdated}
                                    </span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="text-sm font-bold text-gray-900">₹ {(app.amount / 1000).toFixed(0)}k</div>
                                <div className="flex items-center gap-1 mt-1">
                                    <Shield size={12} className={app.riskScore > 700 ? 'text-green-500' : 'text-orange-500'} />
                                    <span className="text-xs text-gray-600 font-medium">Score: {app.riskScore}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex px-2 py-1 text-xs font-bold rounded border ${getStatusColor(app.status)}`}>
                                    {app.status}
                                </span>
                                <div className="text-xs text-gray-500 mt-1 font-medium">
                                    {app.currentStage}
                                </div>
                                {app.lenderName && (
                                    <div className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded mt-1 inline-block text-gray-600">
                                        via {app.lenderName}
                                    </div>
                                )}
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-gray-400 hover:text-blue-600 p-1">
                                    <ChevronRight size={20} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>

      {/* RIGHT: Detailed View (Drawer) */}
      {selectedApp && (
          <div className="w-[480px] bg-white rounded-xl shadow-xl border border-gray-200 flex flex-col animate-fade-in-right">
              {/* Drawer Header */}
              <div className="p-5 border-b border-gray-200 flex justify-between items-start bg-gray-50 rounded-t-xl">
                  <div>
                      <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                          {selectedApp.customerName}
                          <span className={`text-[10px] px-2 py-0.5 rounded-full border ${getStatusColor(selectedApp.status)}`}>
                              {selectedApp.status}
                          </span>
                      </h3>
                      <p className="text-xs text-gray-500 font-mono mt-1">{selectedApp.id}</p>
                  </div>
                  <button onClick={() => setSelectedApp(null)} className="text-gray-400 hover:text-gray-600">
                      <X size={20} />
                  </button>
              </div>

              {/* Drawer Tabs */}
              <div className="flex border-b border-gray-200">
                  <button 
                    onClick={() => setDetailTab('timeline')}
                    className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${detailTab === 'timeline' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                  >
                      Timeline
                  </button>
                  <button 
                    onClick={() => setDetailTab('customer')}
                    className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${detailTab === 'customer' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                  >
                      Applicant
                  </button>
                  <button 
                    onClick={() => setDetailTab('logs')}
                    className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${detailTab === 'logs' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                  >
                      System Logs
                  </button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-5">
                  
                  {/* TAB: TIMELINE */}
                  {detailTab === 'timeline' && (
                      <div className="space-y-6 relative pl-2">
                          {/* Vertical Line */}
                          <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gray-200"></div>

                          {selectedApp.timeline.map((event, idx) => (
                              <div key={event.id} className="relative flex gap-4">
                                  <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center z-10 shadow-sm border-2 border-white ${getTimelineColor(event.status)}`}>
                                      {getTimelineIcon(event.status)}
                                  </div>
                                  <div className="flex-1 pb-4">
                                      <div className="flex justify-between items-start">
                                          <h4 className="text-sm font-bold text-gray-900">{event.title}</h4>
                                          <span className="text-xs text-gray-400">{event.timestamp}</span>
                                      </div>
                                      <p className="text-xs font-bold text-gray-500 uppercase mt-0.5">{event.stage}</p>
                                      {event.details && (
                                          <div className="mt-2 bg-gray-50 p-3 rounded-lg border border-gray-100 text-xs text-gray-700">
                                              {event.details}
                                          </div>
                                      )}
                                      {event.status === 'Failed' && (
                                          <button className="mt-2 text-xs text-blue-600 font-bold hover:underline flex items-center gap-1">
                                              <RefreshCw size={10} /> Retry Step
                                          </button>
                                      )}
                                  </div>
                              </div>
                          ))}
                          
                          {/* Final State Placeholder */}
                          {selectedApp.status === 'Disbursed' && (
                              <div className="relative flex gap-4">
                                  <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center z-10 shadow-sm border-2 border-white text-white">
                                      <CreditCard size={14} />
                                  </div>
                                  <div className="flex-1 pt-1">
                                      <h4 className="text-sm font-bold text-gray-900">Loan Active</h4>
                                      <p className="text-xs text-gray-500">Repayment schedule generated.</p>
                                  </div>
                              </div>
                          )}
                      </div>
                  )}

                  {/* TAB: CUSTOMER */}
                  {detailTab === 'customer' && (
                      <div className="space-y-4">
                          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center gap-4">
                              <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center text-blue-700 font-bold text-lg">
                                  {selectedApp.customerName.charAt(0)}
                              </div>
                              <div>
                                  <h4 className="font-bold text-gray-900">{selectedApp.customerName}</h4>
                                  <p className="text-xs text-gray-600">ID: {selectedApp.customerId}</p>
                              </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                              <div className="p-3 border border-gray-200 rounded-lg">
                                  <p className="text-xs text-gray-400 font-bold uppercase">Requested Amount</p>
                                  <p className="text-sm font-bold text-gray-900">₹ {selectedApp.amount.toLocaleString()}</p>
                              </div>
                              <div className="p-3 border border-gray-200 rounded-lg">
                                  <p className="text-xs text-gray-400 font-bold uppercase">Risk Score</p>
                                  <p className={`text-sm font-bold ${selectedApp.riskScore > 700 ? 'text-green-600' : 'text-orange-600'}`}>{selectedApp.riskScore} / 900</p>
                              </div>
                              <div className="p-3 border border-gray-200 rounded-lg">
                                  <p className="text-xs text-gray-400 font-bold uppercase">Requested Date</p>
                                  <p className="text-sm font-bold text-gray-900">{selectedApp.requestDate.split(' ')[0]}</p>
                              </div>
                              <div className="p-3 border border-gray-200 rounded-lg">
                                  <p className="text-xs text-gray-400 font-bold uppercase">Lender</p>
                                  <p className="text-sm font-bold text-gray-900">{selectedApp.lenderName || 'Not Assigned'}</p>
                              </div>
                          </div>
                      </div>
                  )}

                  {/* TAB: LOGS */}
                  {detailTab === 'logs' && (
                      <div className="space-y-3">
                           <div className="bg-gray-900 text-gray-200 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                              <div className="flex items-center gap-2 mb-3 border-b border-gray-700 pb-2">
                                  <Terminal size={14} className="text-green-400" />
                                  <span className="font-bold text-white">System Activity Log</span>
                              </div>
                              {selectedApp.timeline.map((t, i) => (
                                  <div key={i} className="mb-2 last:mb-0">
                                      <span className="text-gray-500">[{t.timestamp}]</span>{' '}
                                      <span className={t.status === 'Failed' ? 'text-red-400' : t.status === 'Warning' ? 'text-yellow-400' : 'text-blue-400'}>
                                          {t.status.toUpperCase()}
                                      </span>{' '}
                                      <span>- {t.title}</span>
                                      {t.metadata && (
                                          <div className="pl-4 mt-1 text-gray-400">
                                              {JSON.stringify(t.metadata, null, 2)}
                                          </div>
                                      )}
                                  </div>
                              ))}
                              <div className="mt-2 text-gray-500 animate-pulse">_ Waiting for updates...</div>
                           </div>
                      </div>
                  )}

              </div>

              {/* Drawer Footer Actions */}
              <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-2">
                  <button className="flex-1 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 shadow-sm">
                      View Documents
                  </button>
                  <button className="flex-1 py-2 bg-blue-600 border border-blue-600 rounded-lg text-sm font-bold text-white hover:bg-blue-700 shadow-sm">
                      Advanced Actions
                  </button>
              </div>
          </div>
      )}
    </div>
  );
};

export default ApplicationManager;