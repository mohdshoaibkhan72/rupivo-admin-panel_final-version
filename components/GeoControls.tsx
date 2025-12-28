import React, { useState, useRef } from 'react';
import { 
  Map, 
  AlertTriangle, 
  Search, 
  MapPin, 
  Navigation, 
  Plus, 
  Trash2, 
  Globe, 
  Building,
  XCircle,
  Upload
} from 'lucide-react';

// --- Types ---
interface GeoRegion {
  id: string;
  state: string;
  status: 'Active' | 'Blocked' | 'Restricted';
  riskLevel: 'Low' | 'Medium' | 'High';
  lendersCount: number;
}

interface ServiceLocation {
  id: string;
  pincode: string;
  city: string;
  state: string;
  tier: 'Tier 1' | 'Tier 2' | 'Tier 3';
  status: 'Active' | 'Blocked';
}

// --- Mock Data ---
const MOCK_REGIONS: GeoRegion[] = [
  { id: '1', state: 'Maharashtra', status: 'Active', riskLevel: 'Low', lendersCount: 8 },
  { id: '2', state: 'Karnataka', status: 'Active', riskLevel: 'Low', lendersCount: 7 },
  { id: '3', state: 'Delhi NCR', status: 'Active', riskLevel: 'Medium', lendersCount: 6 },
  { id: '4', state: 'Bihar', status: 'Restricted', riskLevel: 'High', lendersCount: 2 },
  { id: '5', state: 'Assam', status: 'Blocked', riskLevel: 'High', lendersCount: 0 },
  { id: '6', state: 'Tamil Nadu', status: 'Active', riskLevel: 'Low', lendersCount: 6 },
  { id: '7', state: 'Gujarat', status: 'Active', riskLevel: 'Low', lendersCount: 5 },
  { id: '8', state: 'West Bengal', status: 'Restricted', riskLevel: 'Medium', lendersCount: 3 },
  { id: '9', state: 'Rajasthan', status: 'Active', riskLevel: 'Medium', lendersCount: 4 },
];

const MOCK_LOCATIONS: ServiceLocation[] = [
  { id: '101', pincode: '400001', city: 'Mumbai', state: 'Maharashtra', tier: 'Tier 1', status: 'Active' },
  { id: '102', pincode: '560001', city: 'Bangalore', state: 'Karnataka', tier: 'Tier 1', status: 'Active' },
  { id: '103', pincode: '110001', city: 'New Delhi', state: 'Delhi', tier: 'Tier 1', status: 'Active' },
  { id: '104', pincode: '411001', city: 'Pune', state: 'Maharashtra', tier: 'Tier 2', status: 'Active' },
  { id: '105', pincode: '800001', city: 'Patna', state: 'Bihar', tier: 'Tier 3', status: 'Blocked' },
  { id: '106', pincode: '600001', city: 'Chennai', state: 'Tamil Nadu', tier: 'Tier 1', status: 'Active' },
];

const GeoControls: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'states' | 'locations'>('states');
  
  // State Policies
  const [regions, setRegions] = useState<GeoRegion[]>(MOCK_REGIONS);
  const [stateSearch, setStateSearch] = useState('');

  // Service Locations
  const [locations, setLocations] = useState<ServiceLocation[]>(MOCK_LOCATIONS);
  const [locSearch, setLocSearch] = useState('');
  const [isAddingLoc, setIsAddingLoc] = useState(false);
  const [newLoc, setNewLoc] = useState<Partial<ServiceLocation>>({
    pincode: '', city: '', state: '', tier: 'Tier 2', status: 'Active'
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Handlers: States ---
  const toggleStateStatus = (id: string) => {
    setRegions(regions.map(r => {
      if (r.id === id) {
        const nextStatus = r.status === 'Active' ? 'Blocked' : 'Active'; 
        return { ...r, status: nextStatus };
      }
      return r;
    }));
  };

  const updateRiskLevel = (id: string, level: GeoRegion['riskLevel']) => {
    setRegions(regions.map(r => r.id === id ? { ...r, riskLevel: level } : r));
  };

  // --- Handlers: Locations ---
  const handleAddLocation = () => {
    if (!newLoc.pincode || !newLoc.city) return;
    const loc: ServiceLocation = {
      id: Date.now().toString(),
      pincode: newLoc.pincode!,
      city: newLoc.city!,
      state: newLoc.state || 'Unknown',
      tier: newLoc.tier as any,
      status: 'Active'
    };
    setLocations([loc, ...locations]);
    setIsAddingLoc(false);
    setNewLoc({ pincode: '', city: '', state: '', tier: 'Tier 2', status: 'Active' });
  };

  const deleteLocation = (id: string) => {
    setLocations(locations.filter(l => l.id !== id));
  };

  const toggleLocationStatus = (id: string) => {
    setLocations(locations.map(l => 
        l.id === id ? { ...l, status: l.status === 'Active' ? 'Blocked' : 'Active' } : l
    ));
  };

  const handleImportPincodes = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (!text) return;

      const lines = text.split('\n');
      const newLocations: ServiceLocation[] = [];
      
      // Simple CSV parser assuming Order: Pincode, City, State, Tier
      // Skip header if first row looks like header
      let startIndex = 0;
      if (lines[0] && lines[0].toLowerCase().includes('pincode')) startIndex = 1;

      for (let i = startIndex; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        
        // Handle CSV split, removing potential quotes
        const parts = line.split(',').map(p => p.trim().replace(/^"|"$/g, ''));
        
        if (parts.length >= 2) {
             const loc: ServiceLocation = {
                id: `imp-${Date.now()}-${i}`,
                pincode: parts[0],
                city: parts[1],
                state: parts[2] || 'Unknown',
                tier: (parts[3] as any) || 'Tier 3',
                status: 'Active'
             };
             // Basic validation
             if(loc.pincode && loc.city) {
                newLocations.push(loc);
             }
        }
      }

      if (newLocations.length > 0) {
          setLocations(prev => [...newLocations, ...prev]);
          alert(`Successfully imported ${newLocations.length} locations.`);
      } else {
          alert('No valid locations found in CSV. Expected format: Pincode, City, State, Tier');
      }
      
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    
    reader.onerror = () => {
        alert("Failed to read file");
    };
    
    reader.readAsText(file);
  };

  // --- Filtering ---
  const filteredRegions = regions.filter(r => 
    r.state.toLowerCase().includes(stateSearch.toLowerCase())
  );

  const filteredLocations = locations.filter(l => 
    l.pincode.includes(locSearch) || 
    l.city.toLowerCase().includes(locSearch.toLowerCase()) ||
    l.state.toLowerCase().includes(locSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Geography Controls</h3>
          <p className="text-sm text-gray-500">Manage serviceable areas, risk policies, and city-tier definitions.</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('states')}
          className={`px-6 py-3 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
            activeTab === 'states'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          <Globe size={18} />
          State Policies
        </button>
        <button
          onClick={() => setActiveTab('locations')}
          className={`px-6 py-3 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
            activeTab === 'locations'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          }`}
        >
          <Navigation size={18} />
          Service Locations (Pincodes)
        </button>
      </div>

      {activeTab === 'states' && (
        <div className="animate-fade-in space-y-6">
            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">Operational States</p>
                        <h4 className="text-2xl font-bold text-gray-900">{regions.filter(r => r.status === 'Active').length} <span className="text-sm font-normal text-gray-400">/ {regions.length}</span></h4>
                    </div>
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Map size={24} /></div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">High Risk Regions</p>
                        <h4 className="text-2xl font-bold text-red-600">{regions.filter(r => r.riskLevel === 'High').length}</h4>
                    </div>
                    <div className="p-2 bg-red-50 text-red-600 rounded-lg"><AlertTriangle size={24} /></div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">Blocked Regions</p>
                        <h4 className="text-2xl font-bold text-gray-900">{regions.filter(r => r.status === 'Blocked').length}</h4>
                    </div>
                    <div className="p-2 bg-gray-100 text-gray-600 rounded-lg"><XCircle size={24} /></div>
                </div>
            </div>

            {/* Controls */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <h4 className="text-lg font-bold text-gray-800">Regional Policy Config</h4>
                    <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                        type="text"
                        placeholder="Search State..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        value={stateSearch}
                        onChange={(e) => setStateSearch(e.target.value)}
                    />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredRegions.map(region => (
                    <div key={region.id} className={`border rounded-xl p-5 transition-all relative overflow-hidden ${
                        region.status === 'Blocked' ? 'bg-red-50/50 border-red-100' : 
                        region.status === 'Restricted' ? 'bg-orange-50/50 border-orange-100' : 'bg-white border-gray-200 hover:border-blue-300'
                    }`}>
                        {region.status === 'Blocked' && <div className="absolute top-0 right-0 w-16 h-16 bg-red-100 rounded-bl-full -mr-8 -mt-8 z-0"></div>}
                        
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${
                                        region.status === 'Blocked' ? 'bg-white text-red-500' : 'bg-blue-50 text-blue-600'
                                    }`}>
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-gray-900">{region.state}</h5>
                                        <p className="text-xs text-gray-500">{region.lendersCount} Lenders Active</p>
                                    </div>
                                </div>
                                <button 
                                onClick={() => toggleStateStatus(region.id)}
                                className={`text-xs font-bold px-3 py-1 rounded-full border transition-colors ${
                                    region.status === 'Active' ? 'bg-green-100 text-green-700 border-green-200 hover:bg-green-200' :
                                    region.status === 'Restricted' ? 'bg-orange-100 text-orange-700 border-orange-200 hover:bg-orange-200' :
                                    'bg-red-100 text-red-700 border-red-200 hover:bg-red-200'
                                }`}
                                >
                                {region.status}
                                </button>
                            </div>
                            
                            <div className="space-y-3">
                                <div>
                                    <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Risk Profile</label>
                                    <div className="flex items-center gap-2">
                                        <select 
                                            value={region.riskLevel}
                                            onChange={(e) => updateRiskLevel(region.id, e.target.value as any)}
                                            className={`w-full text-sm font-medium border rounded px-2 py-1.5 outline-none focus:ring-1 focus:ring-blue-500 ${
                                                region.riskLevel === 'High' ? 'text-red-600 border-red-200 bg-red-50' :
                                                region.riskLevel === 'Medium' ? 'text-orange-600 border-orange-200 bg-orange-50' :
                                                'text-green-600 border-green-200 bg-green-50'
                                            }`}
                                        >
                                            <option value="Low">Low Risk</option>
                                            <option value="Medium">Medium Risk</option>
                                            <option value="High">High Risk</option>
                                        </select>
                                    </div>
                                </div>
                                {region.riskLevel === 'High' && (
                                    <div className="flex items-start gap-2 text-xs text-red-600 bg-red-50 p-2 rounded">
                                        <AlertTriangle size={14} className="mt-0.5 flex-shrink-0" />
                                        <span>Manual verification required for tickets &gt; ₹50k</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
            </div>
        </div>
      )}

      {activeTab === 'locations' && (
        <div className="animate-fade-in space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                    <div>
                        <h4 className="text-lg font-bold text-gray-800">Serviceable Locations</h4>
                        <p className="text-sm text-gray-500">Whitelist specific cities or pincodes for lending.</p>
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                type="text"
                                placeholder="Search Pincode or City..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                                value={locSearch}
                                onChange={(e) => setLocSearch(e.target.value)}
                            />
                        </div>
                        <button 
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-2 whitespace-nowrap"
                          title="Import CSV (Pincode, City, State, Tier)"
                        >
                            <Upload size={18} /> Import Pincodes
                        </button>
                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleImportPincodes} 
                            accept=".csv"
                            className="hidden"
                        />
                        <button 
                          onClick={() => setIsAddingLoc(true)}
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center gap-2 whitespace-nowrap"
                        >
                            <Plus size={18} /> Add Location
                        </button>
                    </div>
                </div>

                {isAddingLoc && (
                    <div className="mb-6 bg-blue-50 p-4 rounded-xl border border-blue-100 animate-fade-in-down">
                        <h5 className="text-sm font-bold text-blue-900 mb-3">Add New Service Area</h5>
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                            <input 
                                type="text" 
                                placeholder="Pincode (e.g. 110001)" 
                                className="border border-gray-300 rounded p-2 text-sm"
                                value={newLoc.pincode}
                                onChange={(e) => setNewLoc({...newLoc, pincode: e.target.value})}
                            />
                            <input 
                                type="text" 
                                placeholder="City Name" 
                                className="border border-gray-300 rounded p-2 text-sm"
                                value={newLoc.city}
                                onChange={(e) => setNewLoc({...newLoc, city: e.target.value})}
                            />
                             <input 
                                type="text" 
                                placeholder="State" 
                                className="border border-gray-300 rounded p-2 text-sm"
                                value={newLoc.state}
                                onChange={(e) => setNewLoc({...newLoc, state: e.target.value})}
                            />
                            <select 
                                className="border border-gray-300 rounded p-2 text-sm"
                                value={newLoc.tier}
                                onChange={(e) => setNewLoc({...newLoc, tier: e.target.value as any})}
                            >
                                <option value="Tier 1">Tier 1</option>
                                <option value="Tier 2">Tier 2</option>
                                <option value="Tier 3">Tier 3</option>
                            </select>
                            <div className="flex gap-2">
                                <button onClick={handleAddLocation} className="flex-1 bg-blue-600 text-white rounded font-medium text-sm">Add</button>
                                <button onClick={() => setIsAddingLoc(false)} className="px-3 bg-white border border-gray-300 rounded text-gray-600 text-sm">Cancel</button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location Details</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">State</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tier</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredLocations.map(loc => (
                                <tr key={loc.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="p-2 bg-gray-100 rounded-lg text-gray-500 mr-3">
                                                <Building size={16} />
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-gray-900">{loc.city}</div>
                                                <div className="text-xs text-gray-500 font-mono">{loc.pincode}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {loc.state}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 py-0.5 text-xs rounded border ${
                                            loc.tier === 'Tier 1' ? 'bg-purple-50 text-purple-700 border-purple-100' :
                                            loc.tier === 'Tier 2' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                            'bg-gray-50 text-gray-700 border-gray-100'
                                        }`}>
                                            {loc.tier}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                         <button 
                                            onClick={() => toggleLocationStatus(loc.id)}
                                            className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full cursor-pointer ${
                                            loc.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}
                                        >
                                            {loc.status}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button 
                                            onClick={() => deleteLocation(loc.id)}
                                            className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-full transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredLocations.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                                        <div className="flex flex-col items-center">
                                            <Search size={32} className="mb-2 opacity-20" />
                                            <p>No locations found matching "{locSearch}"</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default GeoControls;