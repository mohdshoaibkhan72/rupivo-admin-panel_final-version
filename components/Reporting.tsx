import React, { useState } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, ComposedChart
} from 'recharts';
import {
    Users,
    Handshake,
    TrendingUp,
    DollarSign,
    Calendar,
    Filter,
    Download,
    Target,
    Award,
    MapPin,
    Briefcase,
    UserCheck,
    ChevronDown,
    ArrowRight
} from 'lucide-react';

// --- CONSTANTS & COLORS ---
const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#6366f1'];

// --- MOCK DATA: PARTNER PERFORMANCE ---
const partnerTrendData = [
    { month: 'Jan', active: 45, volume: 120 },
    { month: 'Feb', active: 52, volume: 150 },
    { month: 'Mar', active: 58, volume: 180 },
    { month: 'Apr', active: 65, volume: 220 },
    { month: 'May', active: 80, volume: 350 },
    { month: 'Jun', active: 95, volume: 420 },
];

const partnerTypeData = [
    { name: 'DSA Agencies', value: 45 },
    { name: 'Individual Agents', value: 35 },
    { name: 'Connectors', value: 20 },
];

const partnersList = [
    { id: 1, name: 'LoanWala Associates', type: 'DSA Agency', manager: 'Rohan Kumar', location: 'Mumbai', leads: 450, disbursed: 28000000, payout: 420000, status: 'Active' },
    { id: 2, name: 'Amit Verma', type: 'Individual', manager: 'Amit Sharma', location: 'Pune', leads: 45, disbursed: 2200000, payout: 22000, status: 'Active' },
    { id: 3, name: 'QuickFin Solutions', type: 'DSA Agency', manager: 'Vikram Singh', location: 'Delhi', leads: 320, disbursed: 18000000, payout: 270000, status: 'Active' },
    { id: 4, name: 'Sneha & Co', type: 'Connector', manager: 'Sneha Patil', location: 'Nasik', leads: 12, disbursed: 800000, payout: 4000, status: 'Inactive' },
    { id: 5, name: 'Credit King', type: 'DSA Agency', manager: 'Rahul Verma', location: 'Bangalore', leads: 150, disbursed: 9500000, payout: 142500, status: 'Active' },
];

// --- MOCK DATA: SALES MANAGERS ---
const managerPerformance = [
    { id: 1, name: 'Rohan Kumar', designation: 'Area Manager', region: 'Mumbai South', partners: 12, target: 500, achieved: 620, incentives: 45000 },
    { id: 2, name: 'Vikram Singh', designation: 'Regional Head', region: 'Delhi NCR', partners: 25, target: 800, achieved: 750, incentives: 25000 },
    { id: 3, name: 'Amit Sharma', designation: 'Sales Officer', region: 'Pune', partners: 8, target: 200, achieved: 180, incentives: 12000 },
    { id: 4, name: 'Rahul Verma', designation: 'Area Manager', region: 'Bangalore', partners: 15, target: 400, achieved: 410, incentives: 30000 },
    { id: 5, name: 'Sneha Patil', designation: 'Sales Officer', region: 'Nasik', partners: 5, target: 150, achieved: 90, incentives: 0 },
];

const managerChartData = managerPerformance.map(m => ({
    name: m.name.split(' ')[0],
    Target: m.target,
    Achieved: m.achieved
}));

const Reporting: React.FC = () => {
    const [activeReport, setActiveReport] = useState<'partners' | 'managers'>('partners');

    const formatCurrency = (val: number) => {
        if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
        if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
        return `₹${val.toLocaleString()}`;
    };

    return (
        <div className="space-y-6 animate-fade-in pb-12">
            {/* --- HEADER --- */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Business Reports</h2>
                    <p className="text-sm text-gray-500">Deep dive into Partner Network & Sales Team performance.</p>
                </div>

                {/* Toggle Switch */}
                <div className="bg-white p-1 rounded-xl border border-gray-200 shadow-sm flex">
                    <button
                        onClick={() => setActiveReport('partners')}
                        className={`px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${activeReport === 'partners'
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                    >
                        <Handshake size={18} /> Referral Partners
                    </button>
                    <button
                        onClick={() => setActiveReport('managers')}
                        className={`px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${activeReport === 'managers'
                                ? 'bg-purple-600 text-white shadow-md'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                    >
                        <Briefcase size={18} /> Sales Managers
                    </button>
                </div>
            </div>

            {/* --- CONTROLS --- */}
            <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 px-2">
                    <span className="text-sm font-medium text-gray-500">Period:</span>
                    <button className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-100">
                        <Calendar size={14} /> This Month <ChevronDown size={14} />
                    </button>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-lg border border-transparent hover:border-gray-200">
                        <Filter size={18} />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-bold hover:bg-blue-100">
                        <Download size={16} /> Export Report
                    </button>
                </div>
            </div>

            {/* =====================================================================================
          REPORT 1: REFERRAL PARTNERS (DSA/Agents)
         ===================================================================================== */}
            {activeReport === 'partners' && (
                <div className="space-y-6 animate-fade-in">
                    {/* KPI Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Handshake size={24} /></div>
                                <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">+12% MoM</span>
                            </div>
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Active Partners</p>
                            <h3 className="text-2xl font-bold text-gray-900">142</h3>
                            <p className="text-xs text-gray-400 mt-1">Total Onboarded: 185</p>
                        </div>

                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-green-50 text-green-600 rounded-lg"><DollarSign size={24} /></div>
                            </div>
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Total Disbursed Volume</p>
                            <h3 className="text-2xl font-bold text-gray-900">₹ 6.45 Cr</h3>
                            <p className="text-xs text-gray-400 mt-1">Avg Ticket: ₹ 3.2L</p>
                        </div>

                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Award size={24} /></div>
                            </div>
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Commissions Paid</p>
                            <h3 className="text-2xl font-bold text-gray-900">₹ 8.52 Lakhs</h3>
                            <p className="text-xs text-gray-400 mt-1">Payout Ratio: 1.32%</p>
                        </div>

                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Target size={24} /></div>
                            </div>
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Lead Conversion</p>
                            <h3 className="text-2xl font-bold text-gray-900">34.5%</h3>
                            <p className="text-xs text-gray-400 mt-1">Leads: 1,204 -{'>'} Loans: 415</p>
                        </div>
                    </div>

                    {/* Charts Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Chart 1: Volume Growth */}
                        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                            <h4 className="text-lg font-bold text-gray-800 mb-6">Partner Volume Growth (Last 6 Months)</h4>
                            <div className="h-72">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={partnerTrendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorVol" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} tickFormatter={(val) => `₹${val}L`} />
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                        <Area type="monotone" dataKey="volume" stroke="#3b82f6" fillOpacity={1} fill="url(#colorVol)" name="Volume (Lakhs)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Chart 2: Partner Mix */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                            <h4 className="text-lg font-bold text-gray-800 mb-2">Partner Type Mix</h4>
                            <p className="text-sm text-gray-500 mb-6">Distribution by category</p>
                            <div className="h-56">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={partnerTypeData}
                                            cx="50%" cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {partnerTypeData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="space-y-2">
                                {partnerTypeData.map((item, index) => (
                                    <div key={index} className="flex justify-between items-center text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                            <span className="text-gray-600">{item.name}</span>
                                        </div>
                                        <span className="font-bold text-gray-900">{item.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Detailed Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h4 className="text-lg font-bold text-gray-800">Top Performing Partners</h4>
                            <button className="text-blue-600 text-sm font-bold hover:underline">View All Partners</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Partner Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Type & Location</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Managed By</th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Disbursed Vol</th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Earnings</th>
                                        <th className="px-6 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {partnersList.map((partner) => (
                                        <tr key={partner.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="font-bold text-gray-900">{partner.name}</div>
                                                <div className="text-xs text-gray-400">ID: PT-{1000 + partner.id}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="text-xs font-medium bg-gray-100 text-gray-700 px-2 py-0.5 rounded">{partner.type}</span>
                                                <div className="text-xs text-gray-500 mt-1 flex items-center gap-1"><MapPin size={10} /> {partner.location}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-medium">
                                                {partner.manager}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right font-bold text-gray-900">
                                                {formatCurrency(partner.disbursed)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-green-600 font-bold text-sm">
                                                ₹{partner.payout.toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <span className={`px-2 py-1 text-xs font-bold rounded-full ${partner.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                                    {partner.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* =====================================================================================
          REPORT 2: SALES WORKFORCE (Internal Employees)
         ===================================================================================== */}
            {activeReport === 'managers' && (
                <div className="space-y-6 animate-fade-in">
                    {/* KPI Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Users size={24} /></div>
                            </div>
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Sales Team Size</p>
                            <h3 className="text-2xl font-bold text-gray-900">18</h3>
                            <p className="text-xs text-gray-400 mt-1">Managers & Officers</p>
                        </div>

                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-green-50 text-green-600 rounded-lg"><TrendingUp size={24} /></div>
                                <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">92%</span>
                            </div>
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Overall Quota Achievement</p>
                            <h3 className="text-2xl font-bold text-gray-900">₹ 8.05 Cr</h3>
                            <p className="text-xs text-gray-400 mt-1">Target: ₹ 8.75 Cr</p>
                        </div>

                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><MapPin size={24} /></div>
                            </div>
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Top Performing Region</p>
                            <h3 className="text-2xl font-bold text-gray-900">Delhi NCR</h3>
                            <p className="text-xs text-gray-400 mt-1">Volume: ₹ 2.5 Cr</p>
                        </div>

                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-200">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Award size={24} /></div>
                            </div>
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Incentives Due</p>
                            <h3 className="text-2xl font-bold text-gray-900">₹ 1.12 Lakhs</h3>
                            <p className="text-xs text-gray-400 mt-1">For this month</p>
                        </div>
                    </div>

                    {/* Charts */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                            <h4 className="text-lg font-bold text-gray-800 mb-6">Manager Performance: Target vs Actual (Lakhs)</h4>
                            <div className="h-80">
                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart data={managerChartData} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} dy={10} />
                                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                                        <Tooltip
                                            cursor={{ fill: '#f9fafb' }}
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        />
                                        <Legend iconType="circle" />
                                        <Bar dataKey="Achieved" fill="#3b82f6" barSize={30} radius={[4, 4, 0, 0]} />
                                        <Line type="monotone" dataKey="Target" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-center">
                            <div className="text-center mb-8">
                                <h4 className="text-lg font-bold text-gray-800">Sales Leaderboard</h4>
                                <p className="text-sm text-gray-500">Ranked by target achievement %</p>
                            </div>
                            <div className="space-y-4 px-4">
                                {managerPerformance.sort((a, b) => (b.achieved / b.target) - (a.achieved / a.target)).slice(0, 5).map((m, idx) => {
                                    const pct = Math.round((m.achieved / m.target) * 100);
                                    return (
                                        <div key={m.id} className="relative">
                                            <div className="flex justify-between items-center mb-1 text-sm">
                                                <div className="flex items-center gap-3">
                                                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${idx < 3 ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}`}>#{idx + 1}</span>
                                                    <span className="font-bold text-gray-800">{m.name}</span>
                                                </div>
                                                <span className={`font-bold ${pct >= 100 ? 'text-green-600' : 'text-gray-600'}`}>{pct}%</span>
                                            </div>
                                            <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                                                <div className={`h-full rounded-full ${pct >= 100 ? 'bg-green-500' : pct >= 80 ? 'bg-blue-500' : 'bg-red-400'}`} style={{ width: `${Math.min(pct, 100)}%` }}></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Manager List */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-6 border-b border-gray-100">
                            <h4 className="text-lg font-bold text-gray-800">Workforce Performance Matrix</h4>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Sales Manager</th>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Role & Region</th>
                                        <th className="px-6 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Partners Managed</th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Volume (Achieved)</th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Target</th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Incentive</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {managerPerformance.map((m) => (
                                        <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="font-bold text-gray-900">{m.name}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="text-xs font-medium bg-gray-100 text-gray-700 px-2 py-0.5 rounded">{m.designation}</span>
                                                <div className="text-xs text-gray-500 mt-1 flex items-center gap-1"><MapPin size={10} /> {m.region}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <span className="bg-blue-50 text-blue-700 font-bold px-2 py-1 rounded-full text-xs">{m.partners}</span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right font-bold text-gray-900">
                                                ₹ {m.achieved} L
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-gray-500 text-sm">
                                                ₹ {m.target} L
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-green-600 font-bold text-sm">
                                                ₹ {m.incentives.toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Reporting;
