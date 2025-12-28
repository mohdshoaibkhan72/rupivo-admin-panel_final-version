import React, { useState } from 'react';
import { Customer } from '../types';
import { 
  Search, 
  UserX, 
  UserCheck, 
  MoreVertical, 
  Save, 
  Users, 
  UserPlus, 
  Eye, 
  ArrowLeft, 
  Mail, 
  Phone, 
  CreditCard, 
  Calendar, 
  FileText,
  Activity,
  CheckCircle,
  Clock,
  Briefcase
} from 'lucide-react';

const MOCK_CUSTOMERS: Customer[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    email: 'rahul.s@example.com',
    phone: '9876543210',
    pan: 'ABCDE1234F',
    creditScore: 750,
    status: 'Active',
    registrationDate: '2023-10-01'
  },
  {
    id: '2',
    name: 'Priya Singh',
    email: 'priya.singh@example.com',
    phone: '8765432109',
    pan: 'FGHIJ5678K',
    creditScore: 680,
    status: 'Active',
    registrationDate: '2023-10-15'
  },
  {
    id: '3',
    name: 'Vikram Malhotra',
    email: 'vikram.m@example.com',
    phone: '7654321098',
    pan: 'KLMNO9012P',
    creditScore: 550,
    status: 'Blocked',
    registrationDate: '2023-09-20'
  }
];

const CustomerManager: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [activeTab, setActiveTab] = useState<'list' | 'add'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const [newCustomer, setNewCustomer] = useState<Partial<Customer>>({
    name: '',
    email: '',
    phone: '',
    pan: '',
    creditScore: 700,
    status: 'Active'
  });

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  const toggleStatus = (id: string) => {
    setCustomers(prev => prev.map(c => 
      c.id === id ? { ...c, status: c.status === 'Active' ? 'Blocked' : 'Active' } : c
    ));

    if (selectedCustomer && selectedCustomer.id === id) {
      setSelectedCustomer(prev => prev ? { ...prev, status: prev.status === 'Active' ? 'Blocked' : 'Active' } : null);
    }
  };

  const handleSave = () => {
    if (!newCustomer.name || !newCustomer.email) return;
    
    const customer: Customer = {
      id: Date.now().toString(),
      name: newCustomer.name!,
      email: newCustomer.email!,
      phone: newCustomer.phone || '',
      pan: newCustomer.pan || '',
      creditScore: newCustomer.creditScore || 300,
      status: 'Active',
      registrationDate: new Date().toISOString().split('T')[0]
    };

    setCustomers([customer, ...customers]);
    setActiveTab('list');
    setNewCustomer({
      name: '',
      email: '',
      phone: '',
      pan: '',
      creditScore: 700,
      status: 'Active'
    });
  };

  if (selectedCustomer) {
    return (
      <div className="space-y-6 animate-fade-in h-[calc(100vh-140px)] flex flex-col">
        {/* Detail View Header */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <button 
            onClick={() => setSelectedCustomer(null)} 
            className="p-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors shadow-sm"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h3 className="text-xl font-bold text-gray-900">{selectedCustomer.name}</h3>
            <p className="text-sm text-gray-500">Customer ID: #{selectedCustomer.id}</p>
          </div>
          <div className="ml-auto flex gap-2">
            <button 
              onClick={() => toggleStatus(selectedCustomer.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors border shadow-sm ${
                selectedCustomer.status === 'Active' 
                  ? 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50' 
                  : 'bg-green-600 border-transparent text-white hover:bg-green-700'
              }`}
            >
              {selectedCustomer.status === 'Active' ? <UserX size={16}/> : <UserCheck size={16}/>}
              {selectedCustomer.status === 'Active' ? 'Block Customer' : 'Unblock Customer'}
            </button>
          </div>
        </div>

        {/* Detail Content Grid */}
        <div className="flex-1 overflow-y-auto pr-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Column 1: Applicant Info */}
            <div className="md:col-span-1 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="bg-gray-50 p-4 border-b border-gray-100">
                        <h4 className="font-bold text-gray-800 flex items-center gap-2">
                            <Briefcase size={18} className="text-gray-500"/> Applicant Info
                        </h4>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-col items-center text-center pb-6 border-b border-gray-100 mb-6">
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-blue-700 text-2xl font-bold mb-3 shadow-inner">
                                {selectedCustomer.name.substring(0, 2).toUpperCase()}
                            </div>
                            <h4 className="text-lg font-bold text-gray-900">{selectedCustomer.name}</h4>
                            <span className={`mt-2 px-3 py-0.5 rounded-full text-xs font-bold border ${
                                selectedCustomer.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
                            }`}>
                                {selectedCustomer.status}
                            </span>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="group">
                                <p className="text-xs text-gray-400 uppercase font-bold mb-1">Email Address</p>
                                <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                                    <Mail size={14} className="text-gray-400" /> {selectedCustomer.email}
                                </div>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase font-bold mb-1">Phone Number</p>
                                <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                                    <Phone size={14} className="text-gray-400" /> {selectedCustomer.phone}
                                </div>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase font-bold mb-1">PAN Card</p>
                                <div className="flex items-center gap-2 text-sm font-medium text-gray-900 font-mono">
                                    <CreditCard size={14} className="text-gray-400" /> {selectedCustomer.pan}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Column 2 & 3: Eligibility & Timeline */}
            <div className="md:col-span-2 space-y-6">
                {/* Stats Row */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
                        <div className="relative z-10">
                            <p className="text-xs text-gray-500 uppercase font-bold mb-1">Credit Eligibility</p>
                            <div className="flex items-center gap-3">
                                <h3 className={`text-3xl font-bold ${
                                    selectedCustomer.creditScore >= 750 ? 'text-green-600' : 
                                    selectedCustomer.creditScore >= 650 ? 'text-yellow-600' : 'text-red-600'
                                }`}>{selectedCustomer.creditScore}</h3>
                                <div className="text-xs">
                                    <span className="block text-gray-900 font-bold">Excellent</span>
                                    <span className="text-gray-400">CIBIL Score</span>
                                </div>
                            </div>
                        </div>
                        <div className="absolute right-0 bottom-0 p-4 opacity-5">
                            <Activity size={80} />
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                        <p className="text-xs text-gray-500 uppercase font-bold mb-1">System Decision</p>
                        <h3 className="text-2xl font-bold text-gray-900">Recommended</h3>
                        <p className="text-xs text-green-600 font-medium mt-1">Eligible for 3 Lenders</p>
                    </div>
                </div>

                {/* Timeline */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-between items-center">
                        <h4 className="font-bold text-gray-800 flex items-center gap-2">
                            <Clock size={18} className="text-gray-500"/> Application Timeline
                        </h4>
                        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">Latest Update: 2h ago</span>
                    </div>
                    
                    <div className="p-6">
                        <div className="space-y-8 relative before:absolute before:left-5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
                            {/* Item 1 */}
                            <div className="relative pl-12">
                                <div className="absolute left-0 top-0 w-10 h-10 bg-white rounded-full border-2 border-blue-500 flex items-center justify-center text-blue-600 z-10 shadow-sm">
                                    <FileText size={18} />
                                </div>
                                <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                                    <div className="flex justify-between items-start mb-1">
                                        <p className="text-sm font-bold text-gray-900">Loan Application #1045 Submitted</p>
                                        <span className="text-xs font-bold text-gray-400">2 days ago</span>
                                    </div>
                                    <p className="text-xs text-gray-600">Applied for ₹50,000 personal loan via KreditBee integration.</p>
                                </div>
                            </div>

                            {/* Item 2 */}
                            <div className="relative pl-12">
                                <div className="absolute left-0 top-0 w-10 h-10 bg-white rounded-full border-2 border-green-500 flex items-center justify-center text-green-600 z-10 shadow-sm">
                                    <CheckCircle size={18} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900">Documents Verified</p>
                                    <p className="text-xs text-gray-600 mt-1">KYC (Aadhaar, PAN) successfully verified via API.</p>
                                    <p className="text-xs text-gray-400 mt-2">3 days ago</p>
                                </div>
                            </div>

                             {/* Item 3 */}
                             <div className="relative pl-12">
                                <div className="absolute left-0 top-0 w-10 h-10 bg-gray-100 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 z-10">
                                    <UserPlus size={18} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900">Customer Registered</p>
                                    <p className="text-xs text-gray-600 mt-1">Account created via mobile app.</p>
                                    <p className="text-xs text-gray-400 mt-2">{selectedCustomer.registrationDate}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0">
        <h3 className="text-xl font-bold text-gray-900">Customer Manager</h3>
        <p className="text-sm text-gray-500">View and manage registered users, check credit profiles, and handle account status.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 flex-shrink-0">
        <button 
          onClick={() => setActiveTab('list')} 
          className={`px-6 py-3 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
            activeTab === 'list' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          <Users size={18} />
          All Customers
        </button>
        <button 
          onClick={() => setActiveTab('add')} 
          className={`px-6 py-3 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
            activeTab === 'add' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          <UserPlus size={18} />
          Add Customer
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'list' ? (
        <div className="animate-fade-in flex-1 flex flex-col min-h-0">
          <div className="flex justify-end mb-4 flex-shrink-0">
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text"
                placeholder="Search by Name, Email, Phone..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex-1 flex flex-col">
            <div className="overflow-auto flex-1">
              <table className="min-w-full divide-y divide-gray-200 relative">
                <thead className="bg-gray-50 sticky top-0 z-10 shadow-sm">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Contact</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">PAN / Credit Score</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Joined</th>
                    <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredCustomers.length > 0 ? (
                    filteredCustomers.map((customer) => (
                      <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                              {customer.name.substring(0, 2).toUpperCase()}
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                              <div className="text-xs text-gray-500">ID: {customer.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{customer.email}</div>
                          <div className="text-xs text-gray-500">{customer.phone}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-mono text-gray-900">{customer.pan}</div>
                          <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                            customer.creditScore >= 750 ? 'bg-green-50 text-green-700 border border-green-100' :
                            customer.creditScore >= 650 ? 'bg-yellow-50 text-yellow-700 border border-yellow-100' :
                            'bg-red-50 text-red-700 border border-red-100'
                          }`}>
                            Score: {customer.creditScore}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${
                            customer.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
                          }`}>
                            {customer.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {customer.registrationDate}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex items-center justify-end gap-3">
                            <button 
                              onClick={() => setSelectedCustomer(customer)}
                              className="text-blue-600 hover:text-blue-900 p-1.5 rounded-full hover:bg-blue-50"
                              title="View Details"
                            >
                              <Eye size={18} />
                            </button>
                            <button 
                              onClick={() => toggleStatus(customer.id)}
                              className={`p-1.5 rounded-full transition-colors ${
                                customer.status === 'Active' 
                                  ? 'text-red-600 hover:bg-red-50' 
                                  : 'text-green-600 hover:bg-green-50'
                              }`}
                              title={customer.status === 'Active' ? "Block User" : "Activate User"}
                            >
                              {customer.status === 'Active' ? <UserX size={18} /> : <UserCheck size={18} />}
                            </button>
                            <button className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100">
                              <MoreVertical size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                        No customers found matching your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in-down overflow-y-auto">
          <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h4 className="text-lg font-bold text-gray-800 mb-6 border-b pb-4">Create New Customer Profile</h4>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
                  value={newCustomer.name}
                  onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})}
                  placeholder="e.g. John Doe"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
                    value={newCustomer.email}
                    onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
                    value={newCustomer.phone}
                    onChange={(e) => setNewCustomer({...newCustomer, phone: e.target.value})}
                    placeholder="9876543210"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">PAN Card Number</label>
                  <input 
                    type="text" 
                    className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none uppercase transition-shadow"
                    value={newCustomer.pan}
                    onChange={(e) => setNewCustomer({...newCustomer, pan: e.target.value.toUpperCase()})}
                    placeholder="ABCDE1234F"
                    maxLength={10}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Credit Score (Simulated)</label>
                  <input 
                    type="number" 
                    className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
                    value={newCustomer.creditScore}
                    onChange={(e) => setNewCustomer({...newCustomer, creditScore: Number(e.target.value)})}
                    min={300}
                    max={900}
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 flex justify-end gap-3">
                 <button 
                   onClick={() => setActiveTab('list')}
                   className="px-5 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium transition-colors"
                 >
                   Cancel
                 </button>
                 <button 
                   onClick={handleSave}
                   className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm text-sm font-medium transition-colors flex items-center gap-2"
                 >
                   <Save size={18} /> Save Customer Profile
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerManager;