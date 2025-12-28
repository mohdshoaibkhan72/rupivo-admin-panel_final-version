import React, { useState } from 'react';
import { AdminUser, UserRole, SalesEmployee, ReferralPartner } from '../types';
import { 
  Users, 
  Shield, 
  Search, 
  Plus, 
  MoreVertical, 
  CheckCircle2, 
  XCircle, 
  Lock, 
  Mail, 
  Briefcase,
  Key,
  Edit3,
  Trash2,
  ShieldCheck,
  Store,
  MapPin,
  TrendingUp,
  Handshake,
  DollarSign,
  Smartphone,
  Copy,
  Banknote,
  UserPlus,
  FileText,
  BadgeCheck,
  Target
} from 'lucide-react';

// --- MOCK DATA ---
const MOCK_USERS: AdminUser[] = [
  { id: '1', name: 'Arjun Mehta', email: 'arjun.m@rupivo.com', role: UserRole.SUPER_ADMIN, status: 'Active', lastLogin: 'Today, 09:30 AM', department: 'Executive' },
  { id: '2', name: 'Sarah Jenkins', email: 'sarah.j@rupivo.com', role: UserRole.RISK_HEAD, status: 'Active', lastLogin: 'Yesterday, 04:15 PM', department: 'Risk' },
  { id: '3', name: 'Vikram Singh', email: 'vikram.s@rupivo.com', role: UserRole.BUSINESS_HEAD, status: 'Active', lastLogin: '2 days ago', department: 'Business' },
  { id: '4', name: 'Neha Gupta', email: 'neha.g@rupivo.com', role: UserRole.OPS_TEAM, status: 'Inactive', lastLogin: '1 week ago', department: 'Operations' },
  { id: '5', name: 'Dev Patel', email: 'dev.p@rupivo.com', role: UserRole.TECH, status: 'Active', lastLogin: 'Today, 10:00 AM', department: 'Engineering' }
];

const MOCK_SALES_MANAGERS: SalesEmployee[] = [
  { id: 'sm1', name: 'Rohan Kumar', employeeId: 'RU-S01', designation: 'Area Manager', region: 'Mumbai South', status: 'Active', partnersOnboarded: 12, directSalesVolume: 4500000 },
  { id: 'sm2', name: 'Amit Sharma', employeeId: 'RU-S04', designation: 'Sales Officer', region: 'Pune City', status: 'Active', partnersOnboarded: 5, directSalesVolume: 1200000 },
  { id: 'sm3', name: 'Suresh Yadav', employeeId: 'RU-S09', designation: 'Regional Head', region: 'Bihar', status: 'Inactive', partnersOnboarded: 45, directSalesVolume: 0 },
];

const MOCK_PARTNERS: ReferralPartner[] = [
  { id: 'rp1', name: 'LoanWala Agency', type: 'Agency', referralCode: 'LWA-2023', commissionRate: 1.5, totalReferrals: 145, earnings: 450000, status: 'Active', phone: '9876543210', managedBy: 'Rohan Kumar' },
  { id: 'rp2', name: 'Amit Kumar', type: 'Individual', referralCode: 'AMIT-K', commissionRate: 0.75, totalReferrals: 12, earnings: 15000, status: 'Active', phone: '9988776655', managedBy: 'Amit Sharma' },
  { id: 'rp3', name: 'FinTech Connect', type: 'App', referralCode: 'FT-APP', commissionRate: 1.2, totalReferrals: 500, earnings: 1200000, status: 'Suspended', phone: 'N/A' },
];

const PERMISSION_MATRIX = [
  { module: 'Lender Manager', permissions: { [UserRole.SUPER_ADMIN]: 'Full', [UserRole.BUSINESS_HEAD]: 'Priority Only', [UserRole.RISK_HEAD]: 'View', [UserRole.OPS_TEAM]: 'View', [UserRole.TECH]: 'View' } },
  { module: 'Rule Engine', permissions: { [UserRole.SUPER_ADMIN]: 'Full', [UserRole.BUSINESS_HEAD]: 'View', [UserRole.RISK_HEAD]: 'Full', [UserRole.OPS_TEAM]: 'View', [UserRole.TECH]: 'Debug' } },
  { module: 'Risk Controls', permissions: { [UserRole.SUPER_ADMIN]: 'Full', [UserRole.BUSINESS_HEAD]: 'View', [UserRole.RISK_HEAD]: 'Full', [UserRole.OPS_TEAM]: 'View', [UserRole.TECH]: 'Logs' } },
  { module: 'User Management', permissions: { [UserRole.SUPER_ADMIN]: 'Full', [UserRole.BUSINESS_HEAD]: 'None', [UserRole.RISK_HEAD]: 'None', [UserRole.OPS_TEAM]: 'None', [UserRole.TECH]: 'View' } },
  { module: 'Audit Logs', permissions: { [UserRole.SUPER_ADMIN]: 'View', [UserRole.BUSINESS_HEAD]: 'View', [UserRole.RISK_HEAD]: 'View', [UserRole.OPS_TEAM]: 'None', [UserRole.TECH]: 'Full' } },
];

type ModalType = 'USER' | 'SALES_MANAGER' | 'PARTNER' | 'DIRECT_LOAN' | null;

const UserManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'sales' | 'partners' | 'roles'>('users');
  
  // Data States
  const [users, setUsers] = useState<AdminUser[]>(MOCK_USERS);
  const [salesManagers, setSalesManagers] = useState<SalesEmployee[]>(MOCK_SALES_MANAGERS);
  const [partners, setPartners] = useState<ReferralPartner[]>(MOCK_PARTNERS);

  const [searchTerm, setSearchTerm] = useState('');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedManagerId, setSelectedManagerId] = useState<string | null>(null); // To contextually add partners/loans
  
  // Form States
  const [userForm, setUserForm] = useState<Partial<AdminUser>>({ name: '', email: '', role: UserRole.OPS_TEAM, status: 'Active', department: '' });
  const [managerForm, setManagerForm] = useState<Partial<SalesEmployee>>({ name: '', designation: 'Sales Officer', employeeId: '', region: '', status: 'Active' });
  const [partnerForm, setPartnerForm] = useState<Partial<ReferralPartner>>({ name: '', type: 'Individual', commissionRate: 1.0, status: 'Active', phone: '' });
  const [loanForm, setLoanForm] = useState({ customerName: '', phone: '', amount: '', type: 'Personal Loan', pan: '' });

  // --- HANDLERS: INTERNAL USERS ---
  const handleAddUser = () => {
      if(!userForm.name || !userForm.email) return;
      const newUser: AdminUser = {
          id: Date.now().toString(),
          name: userForm.name!,
          email: userForm.email!,
          role: userForm.role || UserRole.OPS_TEAM,
          status: userForm.status as any || 'Active',
          lastLogin: 'Never',
          department: userForm.department || 'General'
      };
      setUsers([...users, newUser]);
      closeModal();
  };
  const toggleUserStatus = (id: string) => setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u));
  const deleteUser = (id: string) => window.confirm('Remove user?') && setUsers(users.filter(u => u.id !== id));

  // --- HANDLERS: SALES MANAGERS ---
  const handleAddSalesManager = () => {
    if(!managerForm.name || !managerForm.region) return;
    const newManager: SalesEmployee = {
        id: `sm-${Date.now()}`,
        name: managerForm.name!,
        employeeId: managerForm.employeeId || `RU-${Math.floor(Math.random()*1000)}`,
        designation: managerForm.designation as any,
        region: managerForm.region!,
        status: managerForm.status as any || 'Active',
        partnersOnboarded: 0,
        directSalesVolume: 0
    };
    setSalesManagers([...salesManagers, newManager]);
    closeModal();
  };
  const toggleManagerStatus = (id: string) => setSalesManagers(salesManagers.map(s => s.id === id ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' } : s));
  const deleteManager = (id: string) => window.confirm('Remove Sales Manager?') && setSalesManagers(salesManagers.filter(s => s.id !== id));

  // --- HANDLERS: REFERRAL PARTNERS ---
  const handleAddPartner = () => {
    if(!partnerForm.name) return;
    const code = partnerForm.name.substring(0, 3).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 9000);
    const managingEmployee = selectedManagerId ? salesManagers.find(m => m.id === selectedManagerId)?.name : 'Unassigned';
    
    const newPartner: ReferralPartner = {
        id: `rp-${Date.now()}`,
        name: partnerForm.name!,
        type: partnerForm.type as any,
        referralCode: code,
        commissionRate: Number(partnerForm.commissionRate),
        totalReferrals: 0,
        earnings: 0,
        status: 'Active',
        phone: partnerForm.phone || '',
        managedBy: managingEmployee
    };
    
    // Update manager stats if applicable
    if (selectedManagerId) {
        setSalesManagers(salesManagers.map(m => 
            m.id === selectedManagerId ? { ...m, partnersOnboarded: m.partnersOnboarded + 1 } : m
        ));
    }

    setPartners([...partners, newPartner]);
    closeModal();
  };
  const togglePartnerStatus = (id: string) => setPartners(partners.map(p => p.id === id ? { ...p, status: p.status === 'Active' ? 'Suspended' : 'Active' } : p));
  const deletePartner = (id: string) => window.confirm('Delete Partner?') && setPartners(partners.filter(p => p.id !== id));

  // --- HANDLERS: DIRECT LOAN ---
  const handleSellDirectLoan = () => {
      if(!loanForm.customerName || !loanForm.amount) return;
      
      const salesPerson = selectedManagerId ? salesManagers.find(m => m.id === selectedManagerId) : null;
      const salesPersonName = salesPerson ? salesPerson.name : 'Unassigned';

      // Update manager stats
      if (selectedManagerId) {
        setSalesManagers(salesManagers.map(m => 
            m.id === selectedManagerId ? { ...m, directSalesVolume: m.directSalesVolume + Number(loanForm.amount) } : m
        ));
      }

      alert(`✅ Lead Generated Successfully!\n\nCustomer: ${loanForm.customerName}\nAmount: ₹${Number(loanForm.amount).toLocaleString()}\n\nTagged to: ${salesPersonName} (Direct Sales)`);
      closeModal();
  };

  const openActionModal = (type: ModalType, managerId?: string) => {
      setSelectedManagerId(managerId || null);
      setActiveModal(type);
  };

  const closeModal = () => {
      setActiveModal(null);
      setSelectedManagerId(null);
      setUserForm({ name: '', email: '', role: UserRole.OPS_TEAM, status: 'Active', department: '' });
      setManagerForm({ name: '', designation: 'Sales Officer', employeeId: '', region: '', status: 'Active' });
      setPartnerForm({ name: '', type: 'Individual', commissionRate: 1.0, status: 'Active', phone: '' });
      setLoanForm({ customerName: '', phone: '', amount: '', type: 'Personal Loan', pan: '' });
  };

  const getRoleBadgeColor = (role: UserRole) => {
      switch(role) {
          case UserRole.SUPER_ADMIN: return 'bg-purple-100 text-purple-700 border-purple-200';
          case UserRole.RISK_HEAD: return 'bg-red-100 text-red-700 border-red-200';
          case UserRole.BUSINESS_HEAD: return 'bg-blue-100 text-blue-700 border-blue-200';
          case UserRole.TECH: return 'bg-gray-100 text-gray-700 border-gray-200';
          default: return 'bg-green-100 text-green-700 border-green-200';
      }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-gray-900">User & Channel Management</h3>
          <p className="text-sm text-gray-500">Manage internal teams, sales employees, and referral partners.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 overflow-x-auto">
        <button 
          onClick={() => setActiveTab('users')} 
          className={`px-6 py-3 border-b-2 font-medium text-sm flex items-center gap-2 whitespace-nowrap transition-colors ${
            activeTab === 'users' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          <Users size={18} /> Internal Team
        </button>
        <button 
          onClick={() => setActiveTab('sales')} 
          className={`px-6 py-3 border-b-2 font-medium text-sm flex items-center gap-2 whitespace-nowrap transition-colors ${
            activeTab === 'sales' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          <Briefcase size={18} /> Sales Managers (Employees)
        </button>
        <button 
          onClick={() => setActiveTab('partners')} 
          className={`px-6 py-3 border-b-2 font-medium text-sm flex items-center gap-2 whitespace-nowrap transition-colors ${
            activeTab === 'partners' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          <Handshake size={18} /> Referral Partners
        </button>
        <button 
          onClick={() => setActiveTab('roles')} 
          className={`px-6 py-3 border-b-2 font-medium text-sm flex items-center gap-2 whitespace-nowrap transition-colors ${
            activeTab === 'roles' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          <ShieldCheck size={18} /> Access Matrix
        </button>
      </div>

      {/* --- CONTENT: INTERNAL USERS --- */}
      {activeTab === 'users' && (
          <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                 <div className="relative w-72">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                        type="text"
                        placeholder="Search team members..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                 </div>
                 <button 
                    onClick={() => openActionModal('USER')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm"
                 >
                     <Plus size={18} /> Invite User
                 </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                          <tr>
                              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">User</th>
                              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Role & Dept</th>
                              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Last Login</th>
                              <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                          </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                          {users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase())).map((user) => (
                              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                  <td className="px-6 py-4 whitespace-nowrap">
                                      <div className="flex items-center">
                                          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center text-gray-700 font-bold text-sm shadow-inner">
                                              {user.name.substring(0, 2).toUpperCase()}
                                          </div>
                                          <div className="ml-4">
                                              <div className="text-sm font-bold text-gray-900">{user.name}</div>
                                              <div className="text-xs text-gray-500 flex items-center gap-1">
                                                  <Mail size={10}/> {user.email}
                                              </div>
                                          </div>
                                      </div>
                                  </td>
                                  <td className="px-6 py-4 whitespace-nowrap">
                                      <span className={`px-2 py-0.5 inline-flex text-xs leading-5 font-bold rounded-full border mb-1 ${getRoleBadgeColor(user.role)}`}>
                                          {user.role}
                                      </span>
                                      <div className="text-xs text-gray-500">{user.department}</div>
                                  </td>
                                  <td className="px-6 py-4 whitespace-nowrap">
                                      <span className={`px-2 py-1 inline-flex text-xs font-semibold rounded-full items-center gap-1 ${
                                          user.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'
                                      }`}>
                                          {user.status === 'Active' ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                                          {user.status}
                                      </span>
                                  </td>
                                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                      {user.lastLogin}
                                  </td>
                                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                      <div className="flex justify-end gap-2">
                                          <button onClick={() => toggleUserStatus(user.id)} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
                                              {user.status === 'Active' ? <Lock size={16} /> : <CheckCircle2 size={16} />}
                                          </button>
                                          <button onClick={() => deleteUser(user.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                                              <Trash2 size={16} />
                                          </button>
                                      </div>
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </div>
      )}

      {/* --- CONTENT: SALES MANAGERS --- */}
      {activeTab === 'sales' && (
          <div className="animate-fade-in">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                 <div>
                    <h4 className="text-lg font-bold text-gray-800">Sales Team</h4>
                    <p className="text-sm text-gray-500">Company employees responsible for partner management & direct sales.</p>
                 </div>
                 <div className="flex gap-2">
                     <button 
                        onClick={() => openActionModal('SALES_MANAGER')}
                        className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm"
                     >
                         <Plus size={16} /> New Sales Employee
                     </button>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {salesManagers.map((emp) => (
                    <div key={emp.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:border-blue-300 transition-colors flex flex-col">
                        <div className="p-5 border-b border-gray-100">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-sm ${
                                        emp.designation.includes('Head') ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                                    }`}>
                                        {emp.name.substring(0,2).toUpperCase()}
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-gray-900">{emp.name}</h5>
                                        <span className="text-xs text-gray-500 flex items-center gap-1">
                                            <BadgeCheck size={12} className="text-blue-500"/> {emp.designation}
                                        </span>
                                    </div>
                                </div>
                                <span className={`px-2 py-0.5 text-xs font-bold rounded-full border ${
                                    emp.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200'
                                }`}>
                                    {emp.status}
                                </span>
                            </div>
                            
                            <div className="flex items-center justify-between text-xs text-gray-500 bg-gray-50 p-2 rounded mb-2">
                                <span className="flex items-center gap-1"><MapPin size={12}/> Region: {emp.region}</span>
                                <span className="font-mono">{emp.employeeId}</span>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mt-4">
                                <div className="p-2 border border-gray-100 rounded text-center">
                                    <p className="text-xs text-gray-400 font-bold uppercase">Partners</p>
                                    <p className="text-lg font-bold text-gray-800">{emp.partnersOnboarded}</p>
                                </div>
                                <div className="p-2 border border-gray-100 rounded text-center">
                                    <p className="text-xs text-gray-400 font-bold uppercase">Direct Sales</p>
                                    <p className="text-lg font-bold text-green-600">₹{(emp.directSalesVolume/100000).toFixed(1)}L</p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons for this Manager */}
                        <div className="p-3 bg-gray-50 flex gap-2 mt-auto">
                             <button 
                                onClick={() => openActionModal('PARTNER', emp.id)}
                                className="flex-1 py-2 text-xs font-bold bg-white border border-gray-200 rounded hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-colors flex items-center justify-center gap-1 shadow-sm"
                                title="Onboard a partner under this manager"
                             >
                                 <UserPlus size={14} /> Onboard Partner
                             </button>
                             <button 
                                onClick={() => openActionModal('DIRECT_LOAN', emp.id)}
                                className="flex-1 py-2 text-xs font-bold bg-white border border-gray-200 rounded hover:bg-green-50 hover:text-green-600 hover:border-green-200 transition-colors flex items-center justify-center gap-1 shadow-sm"
                                title="Sell a loan directly"
                             >
                                 <Banknote size={14} /> Sell Loan
                             </button>
                        </div>
                        <div className="px-3 pb-3 bg-gray-50 flex justify-between items-center text-xs text-gray-400">
                             <button onClick={() => toggleManagerStatus(emp.id)} className="hover:text-gray-600 hover:underline">
                                 {emp.status === 'Active' ? 'Deactivate User' : 'Activate User'}
                             </button>
                             <button onClick={() => deleteManager(emp.id)} className="hover:text-red-500 hover:underline">
                                 Remove
                             </button>
                        </div>
                    </div>
                 ))}
              </div>
          </div>
      )}

      {/* --- CONTENT: REFERRAL PARTNERS --- */}
      {activeTab === 'partners' && (
          <div className="animate-fade-in">
              <div className="flex justify-between items-center mb-6">
                 <div>
                    <h4 className="text-lg font-bold text-gray-800">Referral Partners</h4>
                    <p className="text-sm text-gray-500">Agents, DSAs, and Affiliate Apps managed by Sales Team.</p>
                 </div>
                 <button 
                    onClick={() => openActionModal('PARTNER')}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm"
                 >
                     <Plus size={18} /> Add Partner
                 </button>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                          <tr>
                              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Partner Name</th>
                              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Type & Manager</th>
                              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Commission</th>
                              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Performance</th>
                              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                              <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                          </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                          {partners.map((partner) => (
                              <tr key={partner.id} className="hover:bg-gray-50 transition-colors">
                                  <td className="px-6 py-4 whitespace-nowrap">
                                      <div className="flex items-center">
                                          <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-sm">
                                              {partner.name.substring(0, 2).toUpperCase()}
                                          </div>
                                          <div className="ml-4">
                                              <div className="text-sm font-bold text-gray-900">{partner.name}</div>
                                              <div className="text-xs text-gray-500 flex items-center gap-1">
                                                 <Smartphone size={10} /> {partner.phone || 'N/A'}
                                              </div>
                                          </div>
                                      </div>
                                  </td>
                                  <td className="px-6 py-4 whitespace-nowrap">
                                      <div className="flex flex-col">
                                          <span className="text-xs font-bold text-gray-700">{partner.type}</span>
                                          <span className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                              By: {partner.managedBy || 'Direct'}
                                          </span>
                                          <span className="text-[10px] font-mono text-gray-400 mt-0.5">{partner.referralCode}</span>
                                      </div>
                                  </td>
                                  <td className="px-6 py-4 whitespace-nowrap">
                                      <span className="text-sm font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-100">
                                          {partner.commissionRate}%
                                      </span>
                                  </td>
                                  <td className="px-6 py-4 whitespace-nowrap">
                                      <div className="text-sm text-gray-900 font-medium">₹{(partner.earnings/1000).toFixed(1)}k Earned</div>
                                      <div className="text-xs text-gray-500">{partner.totalReferrals} Loans Sold</div>
                                  </td>
                                  <td className="px-6 py-4 whitespace-nowrap">
                                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${
                                          partner.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
                                      }`}>
                                          {partner.status}
                                      </span>
                                  </td>
                                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                      <div className="flex justify-end gap-2">
                                          <button onClick={() => togglePartnerStatus(partner.id)} className="text-gray-400 hover:text-blue-600 p-1.5 rounded-full hover:bg-blue-50">
                                              {partner.status === 'Active' ? <Lock size={16} /> : <CheckCircle2 size={16} />}
                                          </button>
                                          <button onClick={() => deletePartner(partner.id)} className="text-gray-400 hover:text-red-600 p-1.5 rounded-full hover:bg-red-50">
                                              <Trash2 size={16} />
                                          </button>
                                      </div>
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </div>
      )}

      {/* --- CONTENT: ACCESS MATRIX --- */}
      {activeTab === 'roles' && (
          <div className="animate-fade-in bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-100 bg-gray-50">
                  <h4 className="font-bold text-gray-800">Role-Based Access Control (RBAC)</h4>
                  <p className="text-sm text-gray-500">Matrix defining read/write permissions for each module.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider bg-gray-100 border-r border-gray-200">Module</th>
                            {Object.values(UserRole).map(role => (
                                <th key={role} className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    {role}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {PERMISSION_MATRIX.map((row, idx) => (
                            <tr key={idx} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 border-r border-gray-100 bg-gray-50/50">
                                    {row.module}
                                </td>
                                {Object.values(UserRole).map(role => {
                                    const perm = row.permissions[role];
                                    let colorClass = 'text-gray-400 bg-gray-100';
                                    if(perm === 'Full') colorClass = 'text-green-700 bg-green-100 border-green-200';
                                    if(perm === 'View') colorClass = 'text-blue-700 bg-blue-100 border-blue-200';
                                    if(perm === 'Debug') colorClass = 'text-purple-700 bg-purple-100 border-purple-200';
                                    if(perm === 'Priority Only') colorClass = 'text-orange-700 bg-orange-100 border-orange-200';

                                    return (
                                        <td key={role} className="px-6 py-4 text-center whitespace-nowrap">
                                            <span className={`px-2 py-1 text-xs font-bold rounded border ${colorClass}`}>
                                                {perm || 'None'}
                                            </span>
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
              </div>
          </div>
      )}

      {/* --- MODALS --- */}
      {activeModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fade-in">
              <div className="bg-white rounded-xl max-w-md w-full shadow-2xl overflow-hidden">
                  <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                      <h4 className="font-bold text-gray-900">
                        {activeModal === 'USER' ? 'Invite Team Member' : 
                         activeModal === 'SALES_MANAGER' ? 'Add Sales Employee' : 
                         activeModal === 'DIRECT_LOAN' ? 'Direct Loan Lead' : 'Register Partner'}
                      </h4>
                      <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                          <XCircle size={20} />
                      </button>
                  </div>
                  
                  <div className="p-6 space-y-4">
                      {/* USER FORM */}
                      {activeModal === 'USER' && (
                          <>
                             <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none" placeholder="e.g. John Doe" value={userForm.name} onChange={e => setUserForm({...userForm, name: e.target.value})} />
                             </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input type="email" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none" placeholder="name@rupivo.com" value={userForm.email} onChange={e => setUserForm({...userForm, email: e.target.value})} />
                             </div>
                             <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Dept</label>
                                    <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none" value={userForm.department} onChange={e => setUserForm({...userForm, department: e.target.value})} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                                    <select className="w-full border border-gray-300 rounded-lg p-2.5 outline-none bg-white" value={userForm.role} onChange={e => setUserForm({...userForm, role: e.target.value as UserRole})}>
                                        {Object.values(UserRole).map(r => <option key={r} value={r}>{r}</option>)}
                                    </select>
                                </div>
                             </div>
                          </>
                      )}

                      {/* SALES MANAGER FORM */}
                      {activeModal === 'SALES_MANAGER' && (
                           <>
                             <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Employee Name</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none" placeholder="e.g. Rohan Kumar" value={managerForm.name} onChange={e => setManagerForm({...managerForm, name: e.target.value})} />
                             </div>
                             <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Designation</label>
                                    <select className="w-full border border-gray-300 rounded-lg p-2.5 outline-none bg-white" value={managerForm.designation} onChange={e => setManagerForm({...managerForm, designation: e.target.value as any})}>
                                        <option value="Sales Officer">Sales Officer</option>
                                        <option value="Area Manager">Area Manager</option>
                                        <option value="Regional Head">Regional Head</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Employee ID</label>
                                    <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none" placeholder="RU-S001" value={managerForm.employeeId} onChange={e => setManagerForm({...managerForm, employeeId: e.target.value})} />
                                </div>
                             </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Region / Branch</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none" placeholder="e.g. Mumbai South" value={managerForm.region} onChange={e => setManagerForm({...managerForm, region: e.target.value})} />
                             </div>
                          </>
                      )}

                      {/* PARTNER FORM */}
                      {activeModal === 'PARTNER' && (
                           <>
                             {selectedManagerId && (
                                 <div className="bg-blue-50 p-2 rounded text-xs text-blue-700 mb-2 border border-blue-100 flex items-center gap-1">
                                     <UserPlus size={14} /> Onboarding under manager: <strong>{salesManagers.find(m => m.id === selectedManagerId)?.name}</strong>
                                 </div>
                             )}
                             <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Partner Name / Agency</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none" placeholder="e.g. LoanWala" value={partnerForm.name} onChange={e => setPartnerForm({...partnerForm, name: e.target.value})} />
                             </div>
                             <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Partner Type</label>
                                    <select className="w-full border border-gray-300 rounded-lg p-2.5 outline-none bg-white" value={partnerForm.type} onChange={e => setPartnerForm({...partnerForm, type: e.target.value as any})}>
                                        <option value="Individual">Individual Agent</option>
                                        <option value="Agency">Agency (DSA)</option>
                                        <option value="App">Affiliate App</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Mobile</label>
                                    <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none" placeholder="987..." value={partnerForm.phone} onChange={e => setPartnerForm({...partnerForm, phone: e.target.value})} />
                                </div>
                             </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Commission Rate (%)</label>
                                <div className="relative">
                                    <input type="number" step="0.1" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none" value={partnerForm.commissionRate} onChange={e => setPartnerForm({...partnerForm, commissionRate: Number(e.target.value)})} />
                                    <DollarSign size={14} className="absolute right-3 top-3 text-gray-400" />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">Paid on successful disbursal.</p>
                             </div>
                          </>
                      )}

                      {/* DIRECT LOAN FORM */}
                      {activeModal === 'DIRECT_LOAN' && (
                           <>
                             <div className="bg-green-50 p-3 rounded-lg border border-green-100 mb-2 text-xs text-green-800 flex items-center gap-2">
                                <Banknote size={14} />
                                <span>Generating lead for: <strong>{selectedManagerId ? salesManagers.find(m => m.id === selectedManagerId)?.name : 'Unassigned'}</strong></span>
                             </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Customer Full Name</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none" placeholder="e.g. Rahul Sharma" value={loanForm.customerName} onChange={e => setLoanForm({...loanForm, customerName: e.target.value})} />
                             </div>
                             <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                                    <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none" placeholder="987..." value={loanForm.phone} onChange={e => setLoanForm({...loanForm, phone: e.target.value})} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">PAN Card</label>
                                    <input type="text" className="w-full border border-gray-300 rounded-lg p-2.5 outline-none uppercase" placeholder="ABCDE..." value={loanForm.pan} onChange={e => setLoanForm({...loanForm, pan: e.target.value.toUpperCase()})} />
                                </div>
                             </div>
                             <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Loan Amount</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-2.5 text-gray-500">₹</span>
                                        <input type="number" className="w-full border border-gray-300 rounded-lg pl-7 pr-3 py-2.5 outline-none" placeholder="50000" value={loanForm.amount} onChange={e => setLoanForm({...loanForm, amount: e.target.value})} />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Loan Type</label>
                                    <select className="w-full border border-gray-300 rounded-lg p-2.5 outline-none bg-white" value={loanForm.type} onChange={e => setLoanForm({...loanForm, type: e.target.value})}>
                                        <option>Personal Loan</option>
                                        <option>Business Loan</option>
                                        <option>Home Loan</option>
                                    </select>
                                </div>
                             </div>
                          </>
                      )}

                  </div>
                  <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                      <button onClick={closeModal} className="px-4 py-2 text-gray-600 text-sm font-medium hover:bg-gray-200 rounded-lg">Cancel</button>
                      <button 
                        onClick={
                            activeModal === 'USER' ? handleAddUser : 
                            activeModal === 'SALES_MANAGER' ? handleAddSalesManager : 
                            activeModal === 'DIRECT_LOAN' ? handleSellDirectLoan :
                            handleAddPartner
                        } 
                        className={`px-4 py-2 text-white text-sm font-bold rounded-lg shadow-sm ${
                            activeModal === 'DIRECT_LOAN' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                      >
                          {activeModal === 'DIRECT_LOAN' ? 'Generate Lead' : 'Save Record'}
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default UserManager;
