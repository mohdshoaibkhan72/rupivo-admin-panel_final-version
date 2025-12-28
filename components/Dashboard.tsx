import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  ArrowUpRight, 
  Clock, 
  CheckCircle, 
  XCircle, 
  FileText, 
  IndianRupee, 
  TrendingUp, 
  Activity,
  Filter,
  MoreHorizontal,
  ArrowDown
} from 'lucide-react';

// --- MOCK DATA ---

const lenderPerformanceData = [
  { name: 'HDFC Bank', approval: 65, volume: 400, disbursed: 320 },
  { name: 'KreditBee', approval: 45, volume: 300, disbursed: 150 },
  { name: 'MoneyView', approval: 78, volume: 550, disbursed: 480 },
  { name: 'Axis Bank', approval: 55, volume: 200, disbursed: 110 },
  { name: 'Bajaj', approval: 30, volume: 150, disbursed: 45 },
];

const rejectionReasonsData = [
  { name: 'Low Credit Score', value: 35 },
  { name: 'High DPD', value: 25 },
  { name: 'Income Threshold', value: 20 },
  { name: 'Geo Restriction', value: 15 },
  { name: 'Profile Mismatch', value: 5 },
];

const trendData = [
  { day: 'Mon', applications: 120, disbursed: 45 },
  { day: 'Tue', applications: 132, disbursed: 52 },
  { day: 'Wed', applications: 101, disbursed: 38 },
  { day: 'Thu', applications: 145, disbursed: 65 },
  { day: 'Fri', applications: 190, disbursed: 90 },
  { day: 'Sat', applications: 160, disbursed: 75 },
  { day: 'Sun', applications: 110, disbursed: 40 },
];

const recentActivity = [
  { id: 1, text: 'Disbursal of ₹1.5L approved by HDFC', time: '2 mins ago', type: 'success' },
  { id: 2, text: 'New Rule "Bihar High Risk" activated', time: '15 mins ago', type: 'warning' },
  { id: 3, text: 'KreditBee API latency spike detected', time: '32 mins ago', type: 'error' },
  { id: 4, text: 'User Rahul S. (ID: 1045) verified', time: '1 hr ago', type: 'info' },
];

const COLORS = ['#3b82f6', '#ef4444', '#f59e0b', '#6b7280', '#8b5cf6'];

const Dashboard: React.FC = () => {
  const lastUpdated = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Header with Timestamp */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Executive Dashboard</h2>
          <p className="text-sm text-gray-500">Overview of lending performance, disbursals, and system health.</p>
        </div>
        <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2">
                <Clock size={14} className="text-blue-600"/>
                Last Sync: {lastUpdated}
            </span>
            <button className="p-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 shadow-sm">
                <Filter size={18} />
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-blue-700 transition-colors">
                Download Report
            </button>
        </div>
      </div>

      {/* KPI Cards - Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Disbursed (Highlight) */}
        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-6 rounded-2xl shadow-lg text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 transform scale-150 group-hover:scale-125 transition-transform duration-500">
                <IndianRupee size={100} />
            </div>
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 opacity-90">
                    <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur-sm">
                        <IndianRupee size={16} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider">Total Disbursed (MTD)</span>
                </div>
                <h3 className="text-3xl font-bold mb-1">₹ 4.25 Cr</h3>
                <div className="flex items-center gap-2 text-sm opacity-90">
                    <span className="bg-green-400/20 px-1.5 py-0.5 rounded text-green-100 font-bold text-xs flex items-center gap-1">
                        <TrendingUp size={12} /> +18%
                    </span>
                    <span className="text-indigo-100">vs last month</span>
                </div>
                <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-end">
                    <div>
                        <p className="text-2xl font-bold">542</p>
                        <p className="text-[10px] uppercase opacity-70">Loans Disbursed</p>
                    </div>
                    <div className="text-right">
                         <p className="text-lg font-bold">₹ 78.4k</p>
                         <p className="text-[10px] uppercase opacity-70">Avg Ticket</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Applications */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative group hover:border-blue-300 transition-colors">
            <div className="flex justify-between items-start mb-4">
                 <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Total Applications</p>
                    <h3 className="text-3xl font-bold text-gray-900 mt-2">1,245</h3>
                 </div>
                 <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-100 transition-colors">
                    <FileText size={24} />
                 </div>
            </div>
            <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden mb-2">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: '70%' }}></div>
            </div>
            <p className="text-xs text-gray-500"><strong>70%</strong> form completion rate</p>
        </div>

        {/* Approval Rate */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative group hover:border-green-300 transition-colors">
             <div className="flex justify-between items-start mb-4">
                 <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Approval Rate</p>
                    <h3 className="text-3xl font-bold text-gray-900 mt-2">42.8%</h3>
                 </div>
                 <div className="p-3 bg-green-50 text-green-600 rounded-xl group-hover:bg-green-100 transition-colors">
                    <CheckCircle size={24} />
                 </div>
            </div>
             <div className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded w-fit">
                <ArrowUpRight size={14} className="mr-1" />
                <span>+2.4% vs Yesterday</span>
            </div>
        </div>

        {/* Rejection */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative group hover:border-red-300 transition-colors">
             <div className="flex justify-between items-start mb-4">
                 <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Rejected</p>
                    <h3 className="text-3xl font-bold text-gray-900 mt-2">568</h3>
                 </div>
                 <div className="p-3 bg-red-50 text-red-600 rounded-xl group-hover:bg-red-100 transition-colors">
                    <XCircle size={24} />
                 </div>
            </div>
            <p className="text-xs text-gray-500">Top Reason: <strong>Low Credit Score (35%)</strong></p>
        </div>
      </div>

      {/* Row 2: Trend Chart & Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Growth Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h4 className="text-lg font-bold text-gray-800">Growth Trend (7 Days)</h4>
                    <p className="text-sm text-gray-500">Applications vs Disbursed Loans</p>
                </div>
                <div className="flex gap-2">
                     <span className="flex items-center text-xs font-medium text-gray-600"><span className="w-2 h-2 rounded-full bg-blue-500 mr-1"></span> Apps</span>
                     <span className="flex items-center text-xs font-medium text-gray-600"><span className="w-2 h-2 rounded-full bg-indigo-500 mr-1"></span> Disbursed</span>
                </div>
            </div>
            <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorDisbursed" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                        <Tooltip 
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Area type="monotone" dataKey="applications" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorApps)" />
                        <Area type="monotone" dataKey="disbursed" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorDisbursed)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Funnel & Activity - STACKED */}
        <div className="space-y-6">
            {/* Conversion Funnel */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full min-h-[400px]">
                <h4 className="text-lg font-bold text-gray-800 mb-6">Conversion Funnel</h4>
                
                <div className="relative flex-1 flex flex-col justify-between px-2">
                    {/* Connecting Line */}
                    <div className="absolute left-[34px] top-10 bottom-10 w-0.5 bg-gray-100 -z-10"></div>

                    {/* Stage 1: Applications */}
                    <div className="flex items-center gap-4 mb-2">
                        <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm border border-blue-100 z-10">
                            <FileText size={24} />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-end mb-1">
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Total Leads</span>
                                <span className="text-lg font-bold text-gray-900">1,245</span>
                            </div>
                            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-blue-500 h-full rounded-full" style={{ width: '100%' }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Connector 1 */}
                    <div className="pl-[60px] -mt-2 mb-2">
                        <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                             <ArrowDown size={14} className="text-gray-300"/> 
                             <span className="bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-full">43% Conversion</span>
                        </div>
                    </div>

                    {/* Stage 2: Approved */}
                    <div className="flex items-center gap-4 mb-2">
                         <div className="w-14 h-14 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shadow-sm border border-purple-100 z-10">
                            <CheckCircle size={24} />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-end mb-1">
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Approved</span>
                                <span className="text-lg font-bold text-gray-900">532</span>
                            </div>
                            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-purple-500 h-full rounded-full" style={{ width: '43%' }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Connector 2 */}
                     <div className="pl-[60px] -mt-2 mb-2">
                        <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                             <ArrowDown size={14} className="text-gray-300"/> 
                             <span className="bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-full">73% Acceptance</span>
                        </div>
                    </div>

                    {/* Stage 3: Disbursed */}
                    <div className="flex items-center gap-4">
                         <div className="w-14 h-14 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shadow-sm border border-green-100 z-10">
                            <IndianRupee size={24} />
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-end mb-1">
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Disbursed</span>
                                <span className="text-lg font-bold text-gray-900">390</span>
                            </div>
                            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-green-500 h-full rounded-full" style={{ width: '31%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Row 3: Lender Performance & Rejection Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h4 className="text-lg font-bold text-gray-800 mb-6">Lender Volume vs Disbursals</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={lenderPerformanceData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                barSize={20}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} tick={{fill: '#6b7280'}} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} tick={{fill: '#6b7280'}} />
                <Tooltip 
                  cursor={{ fill: '#f9fafb' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" />
                <Bar dataKey="volume" name="Applications" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
                <Bar dataKey="disbursed" name="Disbursed" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h4 className="text-lg font-bold text-gray-800 mb-6">Rejection Reasons Distribution</h4>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="h-64 w-full md:w-1/2">
                <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                    data={rejectionReasonsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                    >
                    {rejectionReasonsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }} />
                </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 space-y-3">
                {rejectionReasonsData.map((entry, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                            <span className="text-gray-600">{entry.name}</span>
                        </div>
                        <span className="font-bold text-gray-900">{entry.value}%</span>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Live Activity (Moved to bottom or kept in row? Removed from funnel row to save space for chart/funnel) 
          Let's add it as a full width row at the bottom for "Operational Feed"
      */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <Activity size={18} className="text-green-500 animate-pulse"/> Operational Live Feed
                </h4>
                <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={18}/></button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentActivity.map(act => (
                <div key={act.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <div className={`w-2 h-2 mt-1.5 rounded-full flex-shrink-0 ${
                        act.type === 'success' ? 'bg-green-500' : 
                        act.type === 'error' ? 'bg-red-500' : 
                        act.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                    }`}></div>
                    <div>
                        <p className="text-sm text-gray-800 font-medium leading-tight">{act.text}</p>
                        <p className="text-xs text-gray-400 mt-1">{act.time}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;