import React, { useState, useRef } from 'react';
import { Lender, LenderStatus, LenderType } from '../types';
import { MoreVertical, PauseCircle, PlayCircle, AlertCircle, Edit2, Plus, LayoutList, Building2, Save, ToggleLeft, ToggleRight, CheckCircle2, Upload, Image as ImageIcon, X, GripVertical, ShieldAlert } from 'lucide-react';

const MOCK_LENDERS: Lender[] = [
  {
    id: '1',
    name: 'HDFC Bank',
    type: LenderType.BANK,
    status: LenderStatus.LIVE,
    priorityRank: 1,
    minTicket: 50000,
    maxTicket: 1000000,
    maxDailyApprovals: 500,
    slaMinutes: 240,
    rejectionRate: 12,
    logoUrl: 'https://logo.clearbit.com/hdfcbank.com'
  },
  {
    id: '2',
    name: 'KreditBee',
    type: LenderType.FINTECH,
    status: LenderStatus.LIVE,
    priorityRank: 2,
    minTicket: 5000,
    maxTicket: 200000,
    maxDailyApprovals: 2000,
    slaMinutes: 15,
    rejectionRate: 25,
    logoUrl: 'https://play-lh.googleusercontent.com/S-K2YnQ3g45-wFfW6_IqQOqRzF2Ew3Kj_z4g5X3_e4_g4_X3_g4_X3_g4_X3_g4'
  },
  {
    id: '3',
    name: 'Bajaj Finserv',
    type: LenderType.NBFC,
    status: LenderStatus.PAUSED,
    priorityRank: 3,
    minTicket: 30000,
    maxTicket: 500000,
    maxDailyApprovals: 300,
    slaMinutes: 120,
    rejectionRate: 45 // High rejection triggered auto-pause
  },
  {
    id: '4',
    name: 'MoneyView',
    type: LenderType.FINTECH,
    status: LenderStatus.LIVE,
    priorityRank: 4,
    minTicket: 10000,
    maxTicket: 300000,
    maxDailyApprovals: 1000,
    slaMinutes: 20,
    rejectionRate: 38, // Risk threshold breach
    logoUrl: ''
  }
];

const LenderManager: React.FC = () => {
  const [lenders, setLenders] = useState<Lender[]>(MOCK_LENDERS);
  const [activeTab, setActiveTab] = useState<'list' | 'add'>('list');
  const [lastCheckTime, setLastCheckTime] = useState<string | null>(null);
  
  // Drag & Drop Refs
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  const [newLender, setNewLender] = useState<Partial<Lender>>({
    name: '',
    type: LenderType.NBFC,
    status: LenderStatus.PILOT,
    priorityRank: 10,
    minTicket: 10000,
    maxTicket: 100000,
    maxDailyApprovals: 100,
    slaMinutes: 60,
    rejectionRate: 0,
    logoUrl: ''
  });

  const toggleStatus = (id: string) => {
    setLenders(prev => prev.map(l => {
      if (l.id === id) {
        return {
          ...l,
          status: l.status === LenderStatus.LIVE ? LenderStatus.PAUSED : LenderStatus.LIVE
        };
      }
      return l;
    }));
  };

  const handleSave = () => {
    if (!newLender.name) return;
    
    const lenderToAdd: Lender = {
      ...newLender as Lender,
      id: Date.now().toString(),
    };
    
    setLenders([...lenders, lenderToAdd]);
    setActiveTab('list');
    setNewLender({
      name: '',
      type: LenderType.NBFC,
      status: LenderStatus.PILOT,
      priorityRank: 10,
      minTicket: 10000,
      maxTicket: 100000,
      maxDailyApprovals: 100,
      slaMinutes: 60,
      rejectionRate: 0,
      logoUrl: ''
    });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        // Validate file size (e.g., max 2MB)
        if (file.size > 2 * 1024 * 1024) {
            alert("File size exceeds 2MB limit.");
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            setNewLender({ ...newLender, logoUrl: reader.result as string });
        };
        reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
      setNewLender({ ...newLender, logoUrl: '' });
  };

  // --- Drag & Drop Sort ---
  const handleSort = () => {
    if (dragItem.current === null || dragOverItem.current === null) return;
    
    const items = [...lenders];
    const draggedItemContent = items[dragItem.current];
    items.splice(dragItem.current, 1);
    items.splice(dragOverItem.current, 0, draggedItemContent);

    // Update priorities based on new index
    const reordered = items.map((item, index) => ({
      ...item,
      priorityRank: index + 1
    }));

    dragItem.current = null;
    dragOverItem.current = null;
    setLenders(reordered);
  };

  // --- Risk Safeguard Logic ---
  const runRiskSafeguards = () => {
      let pausedCount = 0;
      const updatedLenders = lenders.map(l => {
          if (l.status === LenderStatus.LIVE) {
              // Rule: Pause if rejection > 35% OR SLA > 240 mins (approx 4h, strict check)
              if (l.rejectionRate > 35 || l.slaMinutes > 240) {
                  pausedCount++;
                  return { ...l, status: LenderStatus.PAUSED };
              }
          }
          return l;
      });
      
      setLenders(updatedLenders);
      setLastCheckTime(new Date().toLocaleTimeString());
      
      if (pausedCount > 0) {
          alert(`⚠️ RISK ALERT: Auto-paused ${pausedCount} lender(s) due to performance breaches.`);
      } else {
          alert("✅ System Healthy: No risk thresholds breached.");
      }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Lender Management</h3>
          <p className="text-sm text-gray-500">Manage partner banks, NBFCs and fintech integration settings.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        <button 
          onClick={() => setActiveTab('list')} 
          className={`px-6 py-3 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
            activeTab === 'list' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          <LayoutList size={18} />
          All Lenders
        </button>
        <button 
          onClick={() => setActiveTab('add')} 
          className={`px-6 py-3 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
            activeTab === 'add' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          <Plus size={18} />
          Add New Lender
        </button>
      </div>

      {activeTab === 'list' ? (
        <div className="animate-fade-in">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="w-10 px-3 py-3"></th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lender Name</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ticket Range</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SLA / Rejection</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {lenders.map((lender, index) => (
                    <tr 
                        key={lender.id} 
                        className="hover:bg-gray-50 transition-colors group"
                        draggable
                        onDragStart={() => (dragItem.current = index)}
                        onDragEnter={() => (dragOverItem.current = index)}
                        onDragEnd={handleSort}
                        onDragOver={(e) => e.preventDefault()}
                    >
                      <td className="px-3 py-4 cursor-grab text-gray-300 group-hover:text-gray-500">
                          <GripVertical size={20} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {lender.logoUrl ? (
                              <div className="flex-shrink-0 h-10 w-10 rounded-full border border-gray-100 bg-white flex items-center justify-center overflow-hidden">
                                  <img 
                                    src={lender.logoUrl} 
                                    alt={lender.name} 
                                    className="w-full h-full object-contain p-1"
                                    onError={(e) => {
                                        const img = e.target as HTMLImageElement;
                                        const parent = img.parentElement;
                                        if (parent) {
                                            img.style.display = 'none';
                                            parent.innerText = lender.name.substring(0, 2).toUpperCase();
                                            parent.classList.add('font-bold', 'text-sm', 'bg-gray-100', 'text-gray-700');
                                        }
                                    }}
                                  />
                              </div>
                          ) : (
                              <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm ${
                                  lender.type === LenderType.BANK ? 'bg-purple-100 text-purple-700' : 
                                  lender.type === LenderType.NBFC ? 'bg-blue-100 text-blue-700' : 'bg-indigo-100 text-indigo-700'
                              }`}>
                                {lender.name.substring(0, 2).toUpperCase()}
                              </div>
                          )}
                          <div className="ml-4">
                            <div className="text-sm font-bold text-gray-900">{lender.name}</div>
                            <div className="text-xs text-gray-500">{lender.type}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${
                          lender.status === LenderStatus.LIVE ? 'bg-green-50 text-green-700 border-green-200' : 
                          lender.status === LenderStatus.PAUSED ? 'bg-red-50 text-red-700 border-red-200' : 'bg-yellow-50 text-yellow-700 border-yellow-200'
                        }`}>
                          <span className={`w-2 h-2 rounded-full mr-2 mt-0.5 ${
                              lender.status === LenderStatus.LIVE ? 'bg-green-500' : 
                              lender.status === LenderStatus.PAUSED ? 'bg-red-500' : 'bg-yellow-500'
                          }`}></span>
                          {lender.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-600">
                        ₹{(lender.minTicket / 1000).toFixed(0)}k - ₹{(lender.maxTicket / 1000).toFixed(0)}k
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-700">
                             {lender.priorityRank}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{lender.slaMinutes} mins SLA</div>
                        <div className={`text-xs mt-1 ${lender.rejectionRate > 30 ? 'text-red-600 font-bold bg-red-50 px-1 rounded inline-block' : 'text-gray-500'}`}>
                          {lender.rejectionRate}% Rejection
                          {lender.rejectionRate > 30 && <AlertCircle size={10} className="inline ml-1" />}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end gap-3">
                          <button 
                            onClick={() => toggleStatus(lender.id)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all ${
                              lender.status === LenderStatus.LIVE 
                                ? 'bg-white text-red-600 border-red-200 hover:bg-red-50' 
                                : 'bg-green-600 text-white border-green-600 hover:bg-green-700'
                            }`}
                            title={lender.status === LenderStatus.LIVE ? "Click to Pause (Stops routing applications)" : "Click to Go Live"}
                          >
                            {lender.status === LenderStatus.LIVE ? (
                                <>
                                  <PauseCircle size={16} /> <span className="text-xs font-bold">Pause</span>
                                </>
                            ) : (
                                <>
                                  <PlayCircle size={16} /> <span className="text-xs font-bold">Go Live</span>
                                </>
                            )}
                          </button>
                          
                          <button className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100">
                            <MoreVertical size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
                <AlertCircle className="text-yellow-600 mt-0.5" size={20} />
                <div>
                <h4 className="text-sm font-semibold text-yellow-800">Automated Safeguards Active</h4>
                <p className="text-sm text-yellow-700 mt-1">
                    System monitors for rejection spikes ({'>'}35%) and SLA breaches. 
                    {lastCheckTime && <span className="font-bold ml-1">Last scan: {lastCheckTime}</span>}
                </p>
                </div>
            </div>
            <button 
                onClick={runRiskSafeguards}
                className="px-4 py-2 bg-yellow-100 text-yellow-800 border border-yellow-200 rounded-lg text-sm font-bold hover:bg-yellow-200 flex items-center gap-2"
            >
                <ShieldAlert size={16} /> Force Scan Now
            </button>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in-down">
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6 border-b pb-4">
               <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
                 <Building2 size={24} />
               </div>
               <div>
                 <h4 className="text-lg font-bold text-gray-800">Onboard New Lender Partner</h4>
                 <p className="text-sm text-gray-500">Configure connection details, limits and routing priority.</p>
               </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Lender Name</label>
                   <input 
                     type="text" 
                     className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                     placeholder="e.g. Axis Bank"
                     value={newLender.name}
                     onChange={(e) => setNewLender({...newLender, name: e.target.value})}
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Partner Type</label>
                   <select 
                     className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                     value={newLender.type}
                     onChange={(e) => setNewLender({...newLender, type: e.target.value as LenderType})}
                   >
                     {Object.values(LenderType).map(type => (
                       <option key={type} value={type}>{type}</option>
                     ))}
                   </select>
                 </div>
              </div>

               {/* Logo Upload Section */}
               <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Lender Logo</label>
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-full border border-gray-300 flex items-center justify-center bg-white overflow-hidden relative shadow-sm">
                            {newLender.logoUrl ? (
                                <img src={newLender.logoUrl} alt="Preview" className="w-full h-full object-contain p-1" />
                            ) : (
                                <ImageIcon className="text-gray-300" size={24} />
                            )}
                        </div>
                        <div className="flex-1">
                             <label className="cursor-pointer bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg inline-flex items-center gap-2 shadow-sm transition-colors mb-1">
                                <Upload size={16} />
                                <span>Upload Logo</span>
                                <input 
                                    type="file" 
                                    className="hidden" 
                                    accept="image/*" 
                                    onChange={handleLogoUpload} 
                                />
                             </label>
                             <div className="flex items-center gap-3">
                                <p className="text-xs text-gray-500">Supported formats: PNG, JPG. Max size: 2MB.</p>
                                {newLender.logoUrl && (
                                    <button onClick={removeLogo} className="text-xs text-red-500 hover:text-red-700 font-medium flex items-center gap-1">
                                        <X size={12}/> Remove
                                    </button>
                                )}
                             </div>
                        </div>
                    </div>
               </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Initial Status</label>
                   <select 
                     className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                     value={newLender.status}
                     onChange={(e) => setNewLender({...newLender, status: e.target.value as LenderStatus})}
                   >
                     {Object.values(LenderStatus).map(status => (
                       <option key={status} value={status}>{status}</option>
                     ))}
                   </select>
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Priority Rank (1-10)</label>
                   <input 
                     type="number" 
                     min="1" max="10"
                     className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                     value={newLender.priorityRank}
                     onChange={(e) => setNewLender({...newLender, priorityRank: Number(e.target.value)})}
                   />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">SLA (Minutes)</label>
                    <input 
                      type="number" 
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                      value={newLender.slaMinutes}
                      onChange={(e) => setNewLender({...newLender, slaMinutes: Number(e.target.value)})}
                    />
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-50 p-4 rounded-lg border border-gray-200">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Min Ticket Size (₹)</label>
                   <input 
                     type="number" 
                     className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                     value={newLender.minTicket}
                     onChange={(e) => setNewLender({...newLender, minTicket: Number(e.target.value)})}
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Max Ticket Size (₹)</label>
                   <input 
                     type="number" 
                     className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                     value={newLender.maxTicket}
                     onChange={(e) => setNewLender({...newLender, maxTicket: Number(e.target.value)})}
                   />
                 </div>
                 <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Max Daily Approvals (Cap)</label>
                    <input 
                      type="number" 
                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
                      value={newLender.maxDailyApprovals}
                      onChange={(e) => setNewLender({...newLender, maxDailyApprovals: Number(e.target.value)})}
                    />
                    <p className="text-xs text-gray-500 mt-1">Traffic will be rerouted once this limit is hit.</p>
                 </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button 
                  onClick={() => setActiveTab('list')}
                  className="px-6 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm text-sm font-medium transition-colors flex items-center gap-2"
                >
                  <Save size={18} /> Save New Lender
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
};

export default LenderManager;