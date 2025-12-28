import React, { useState } from 'react';
import { RiskConfig } from '../types';
import { Shield, AlertTriangle, UserX, Lock, MapPin } from 'lucide-react';

const RiskControls: React.FC = () => {
  const [config, setConfig] = useState<RiskConfig>({
    hardStopDpd: 30,
    minIncome: 12000,
    minAge: 21,
    maxApps30Days: 3,
    blacklistedStates: ['StateX', 'StateY'] // Placeholders
  });

  return (
    <div className="space-y-6">
      <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg mb-6">
        <div className="flex items-start gap-3">
          <Shield className="text-red-600 mt-1" size={24} />
          <div>
            <h3 className="text-lg font-bold text-red-800">Risk & Fraud Control Center</h3>
            <p className="text-sm text-red-700">Changes here apply immediately across all lenders. Proceed with caution.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hard Stops */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-6 border-b pb-2">
            <Lock className="text-gray-500" size={20} />
            <h4 className="text-lg font-bold text-gray-800">Global Hard Stops</h4>
          </div>

          <div className="space-y-6">
            <div>
              <label className="flex justify-between text-sm font-medium text-gray-700 mb-2">
                <span>Max DPD Allowed</span>
                <span className="text-red-600 font-bold">{config.hardStopDpd} days</span>
              </label>
              <input
                type="range"
                min="0"
                max="90"
                value={config.hardStopDpd}
                onChange={(e) => setConfig({ ...config, hardStopDpd: Number(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
              <p className="text-xs text-gray-500 mt-1">Users with past dues {'>'} {config.hardStopDpd} days are auto-rejected.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Min Income (₹)</label>
                <input
                  type="number"
                  value={config.minIncome}
                  onChange={(e) => setConfig({ ...config, minIncome: Number(e.target.value) })}
                  className="w-full border border-gray-300 rounded p-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Min Age (Years)</label>
                <input
                  type="number"
                  value={config.minAge}
                  onChange={(e) => setConfig({ ...config, minAge: Number(e.target.value) })}
                  className="w-full border border-gray-300 rounded p-2 text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Fraud Checks */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-6 border-b pb-2">
            <AlertTriangle className="text-orange-500" size={20} />
            <h4 className="text-lg font-bold text-gray-800">Velocity & Fraud</h4>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-gray-700">Max Applications (30 days)</label>
                <p className="text-xs text-gray-500">Prevent loan stacking</p>
              </div>
              <div className="flex items-center">
                <button
                  className="w-8 h-8 bg-gray-100 rounded-l flex items-center justify-center hover:bg-gray-200"
                  onClick={() => setConfig({ ...config, maxApps30Days: Math.max(1, config.maxApps30Days - 1) })}
                >-</button>
                <input
                  type="text"
                  readOnly
                  value={config.maxApps30Days}
                  className="w-12 h-8 text-center border-t border-b border-gray-100 text-sm font-bold"
                />
                <button
                  className="w-8 h-8 bg-gray-100 rounded-r flex items-center justify-center hover:bg-gray-200"
                  onClick={() => setConfig({ ...config, maxApps30Days: config.maxApps30Days + 1 })}
                >+</button>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-700">Device Fingerprint Mismatch</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                </label>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-700">Disposable Email Check</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Geo Blocking */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="text-blue-500" size={20} />
            <h4 className="text-lg font-bold text-gray-800">Blacklisted Geography</h4>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-sm text-gray-600 mb-3">Service is disabled for these states due to high fraud rates.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm text-gray-700 flex items-center gap-2">
                Bihar <button className="text-gray-400 hover:text-red-500">×</button>
              </span>
              <span className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm text-gray-700 flex items-center gap-2">
                Assam <button className="text-gray-400 hover:text-red-500">×</button>
              </span>
              <button className="px-3 py-1 bg-white border border-dashed border-gray-400 rounded-full text-sm text-gray-500 hover:border-gray-600 hover:text-gray-700">
                + Add State
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskControls;