import React, { useState, useRef } from 'react';
import { Rule, RuleCondition, RuleConditionGroup } from '../types';
import { 
  Trash2, Plus, ArrowRight, Save, X, GripVertical, 
  History, RotateCcw, Download, Upload, Play, CheckCircle, XCircle, AlertCircle, Copy,
  AlertTriangle, RefreshCw
} from 'lucide-react';

// --- MOCK DATA ---
const MOCK_RULES: Rule[] = [
  {
    id: '1',
    name: 'Prime Customers to HDFC',
    description: 'High credit score salaried employees route to HDFC',
    isActive: true,
    priority: 1,
    version: 1,
    lastUpdated: '2023-10-24 10:00 AM',
    history: [],
    conditionGroups: [
      {
        id: 'g1',
        conditions: [
          { field: 'Credit Score', operator: 'gte', value: 750 },
          { field: 'Employment', operator: 'eq', value: 'Salaried' },
          { field: 'Income', operator: 'gte', value: 50000 },
        ]
      }
    ],
    action: { type: 'ROUTE', target: 'HDFC Bank' }
  },
  {
    id: '2',
    name: 'Reject Low Income OR High Risk',
    description: 'Block if income < 15k OR DPD > 30',
    isActive: true,
    priority: 2,
    version: 1,
    lastUpdated: '2023-10-25 14:30 PM',
    history: [],
    conditionGroups: [
      {
        id: 'g1',
        conditions: [{ field: 'Income', operator: 'lt', value: 15000 }]
      },
      {
        id: 'g2',
        conditions: [{ field: 'DPD', operator: 'gt', value: 30 }]
      }
    ],
    action: { type: 'BLOCK' }
  },
  {
    id: '3',
    name: 'Bihar Ticket Cap',
    description: 'Limit max ticket size in Bihar due to high delinquencies',
    isActive: true,
    priority: 3,
    version: 1,
    lastUpdated: '2023-10-26 09:15 AM',
    history: [],
    conditionGroups: [
      {
        id: 'g1',
        conditions: [{ field: 'State', operator: 'eq', value: 'Bihar' }]
      }
    ],
    action: { type: 'LIMIT_TICKET', value: 50000 }
  }
];

// Human Readable Field Config
const FIELD_CONFIG: Record<string, { label: string, type: 'number' | 'text', unit?: string }> = {
  'Credit Score': { label: 'Credit Score (CIBIL)', type: 'number', unit: 'pts' },
  'Income': { label: 'Monthly Income', type: 'number', unit: '₹' },
  'Employment': { label: 'Employment Type', type: 'text' },
  'Age': { label: 'Applicant Age', type: 'number', unit: 'yrs' },
  'State': { label: 'State', type: 'text' },
  'City Tier': { label: 'City Tier', type: 'text' },
  'Existing Loans': { label: 'Active Loans Count', type: 'number' },
  'DPD': { label: 'Max Days Past Due', type: 'number', unit: 'days' }
};

const AVAILABLE_FIELDS = Object.keys(FIELD_CONFIG);

const RuleEngine: React.FC = () => {
  const [rules, setRules] = useState<Rule[]>(MOCK_RULES);
  const [isEditing, setIsEditing] = useState(false);
  const [activeRuleId, setActiveRuleId] = useState<string | null>(null);
  
  // Safety / Confirmation State
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingSaveRule, setPendingSaveRule] = useState<Partial<Rule> | null>(null);
  
  // Simulation State
  const [isSimulating, setIsSimulating] = useState(false);
  const [simInputs, setSimInputs] = useState<Record<string, string>>({
    'Credit Score': '700',
    'Income': '25000',
    'State': 'Delhi',
    'Employment': 'Salaried',
    'DPD': '0'
  });
  const [simResults, setSimResults] = useState<{ruleId: string, triggered: boolean, outcome?: string, matchedGroups?: number[]}[]>([]);

  // History State
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [selectedHistoryRule, setSelectedHistoryRule] = useState<Rule | null>(null);

  // Drag State
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  // Import Ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [formRule, setFormRule] = useState<Partial<Rule>>({
    name: '',
    conditionGroups: [],
    action: { type: 'ROUTE' }
  });

  // --- HELPERS ---

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const operators = [
    { value: 'gte', label: '≥ (Greater/Equal)' },
    { value: 'lte', label: '≤ (Less/Equal)' },
    { value: 'eq', label: '= (Equals)' },
    { value: 'neq', label: '≠ (Not Equal)' },
    { value: 'gt', label: '> (Greater)' },
    { value: 'lt', label: '< (Less)' },
  ];

  const getRuleLogicSummary = () => {
    if (!formRule.conditionGroups || formRule.conditionGroups.length === 0) return 'No conditions defined';
    return formRule.conditionGroups.map((group, idx) => {
        const conditions = group.conditions.map(c => {
            const opLabel = operators.find(o => o.value === c.operator)?.label.split(' ')[0] || c.operator;
            const fieldLabel = FIELD_CONFIG[c.field]?.label || c.field;
            return `${fieldLabel} ${opLabel} ${c.value || '?'}`;
        }).join(' AND ');
        return `(${conditions})`;
    }).join(' OR ');
  };

  // --- ACTIONS: EDITOR ---

  const initCreate = () => {
    setActiveRuleId(null);
    setFormRule({
      name: '',
      description: '',
      version: 1,
      conditionGroups: [{ id: generateId(), conditions: [{ id: generateId(), field: 'Credit Score', operator: 'gte', value: '' }] }],
      action: { type: 'ROUTE' }
    });
    setIsEditing(true);
  };

  const initEdit = (rule: Rule) => {
    setActiveRuleId(rule.id);
    setFormRule(JSON.parse(JSON.stringify(rule)));
    setIsEditing(true);
  };

  // Trigger Confirmation instead of direct save
  const handleSaveClick = () => {
     if (!formRule.name) {
         alert("Rule Name is required");
         return;
     }
     setPendingSaveRule(formRule);
     setShowConfirmModal(true);
  };

  const confirmSaveRule = () => {
    if (!pendingSaveRule) return;

    if (activeRuleId) {
      // UPDATE EXISTING with VERSIONING
      setRules(prev => prev.map(r => {
        if (r.id === activeRuleId) {
          const oldVersion = JSON.parse(JSON.stringify(r));
          delete oldVersion.history; 
          
          return {
            ...r,
            ...pendingSaveRule,
            version: r.version + 1,
            lastUpdated: new Date().toLocaleString(),
            history: [oldVersion, ...(r.history || [])],
            id: activeRuleId 
          } as Rule;
        }
        return r;
      }));
    } else {
      // CREATE NEW
      const newRuleObj: Rule = {
        id: generateId(),
        name: pendingSaveRule.name!,
        description: pendingSaveRule.description || '',
        isActive: true,
        priority: rules.length + 1,
        version: 1,
        lastUpdated: new Date().toLocaleString(),
        history: [],
        conditionGroups: pendingSaveRule.conditionGroups as RuleConditionGroup[] || [],
        action: pendingSaveRule.action as Rule['action'],
      };
      setRules([...rules, newRuleObj]);
    }
    setShowConfirmModal(false);
    setIsEditing(false);
    setPendingSaveRule(null);
  };

  const deleteRule = (id: string) => {
    if (window.confirm('Are you sure you want to delete this rule? This will affect live traffic.')) {
      setRules(rules.filter(r => r.id !== id));
    }
  };

  // --- ACTIONS: CONDITION BUILDER ---

  const addGroup = () => {
    const newGroups = [...(formRule.conditionGroups || [])];
    newGroups.push({
      id: generateId(),
      conditions: [{ id: generateId(), field: 'Credit Score', operator: 'gte', value: '' }]
    });
    setFormRule({ ...formRule, conditionGroups: newGroups });
  };

  const duplicateGroup = (gIdx: number) => {
    const newGroups = [...(formRule.conditionGroups || [])];
    const groupToCopy = newGroups[gIdx];
    // Deep copy conditions with new IDs
    const copiedConditions = groupToCopy.conditions.map(c => ({...c, id: generateId()}));
    newGroups.splice(gIdx + 1, 0, {
      id: generateId(),
      conditions: copiedConditions
    });
    setFormRule({ ...formRule, conditionGroups: newGroups });
  };

  const removeGroup = (gIdx: number) => {
    const newGroups = [...(formRule.conditionGroups || [])];
    newGroups.splice(gIdx, 1);
    setFormRule({ ...formRule, conditionGroups: newGroups });
  };

  const addCondition = (gIdx: number) => {
    const newGroups = [...(formRule.conditionGroups || [])];
    newGroups[gIdx].conditions.push({ id: generateId(), field: 'Credit Score', operator: 'gte', value: '' });
    setFormRule({ ...formRule, conditionGroups: newGroups });
  };

  const updateCondition = (gIdx: number, cIdx: number, key: keyof RuleCondition, val: any) => {
    const newGroups = [...(formRule.conditionGroups || [])];
    newGroups[gIdx].conditions[cIdx] = { ...newGroups[gIdx].conditions[cIdx], [key]: val };
    setFormRule({ ...formRule, conditionGroups: newGroups });
  };

  const removeCondition = (gIdx: number, cIdx: number) => {
    const newGroups = [...(formRule.conditionGroups || [])];
    newGroups[gIdx].conditions.splice(cIdx, 1);
    if(newGroups[gIdx].conditions.length === 0) {
        newGroups.splice(gIdx, 1);
    }
    setFormRule({ ...formRule, conditionGroups: newGroups });
  };

  const resetToDefault = () => {
      if(window.confirm("Reset all conditions in this rule to default?")) {
        setFormRule({
            ...formRule,
            conditionGroups: [{ id: generateId(), conditions: [{ id: generateId(), field: 'Credit Score', operator: 'gte', value: '' }] }]
        });
      }
  };

  // --- ACTIONS: DRAG & DROP ---

  const handleSort = () => {
    if (dragItem.current === null || dragOverItem.current === null) return;
    
    const items = [...rules];
    const draggedItemContent = items[dragItem.current];
    items.splice(dragItem.current, 1);
    items.splice(dragOverItem.current, 0, draggedItemContent);

    // Update priorities
    const reordered = items.map((item, index) => ({
      ...item,
      priority: index + 1
    }));

    dragItem.current = null;
    dragOverItem.current = null;
    setRules(reordered);
  };

  // --- ACTIONS: IMPORT / EXPORT ---

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(rules, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "rupivo_rules_export.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedRules = JSON.parse(e.target?.result as string);
        if (Array.isArray(importedRules)) {
           // Advanced Import: Merge or Replace
           if (window.confirm(`Found ${importedRules.length} rules.\n\nClick OK to MERGE/UPDATE existing rules.\nClick Cancel to REPLACE all rules.`)) {
              setRules(prev => {
                  const ruleMap = new Map<string, Rule>(prev.map(r => [r.id, r] as [string, Rule]));
                  importedRules.forEach((r: Rule) => ruleMap.set(r.id, r));
                  return Array.from(ruleMap.values()).sort((a, b) => a.priority - b.priority);
              });
           } else {
              setRules(importedRules);
           }
        } else {
          alert('Invalid JSON format: Expected an array of rules.');
        }
      } catch (err) {
        alert('Error parsing JSON file.');
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // --- ACTIONS: SIMULATION ---

  const openSimulationForRule = (rule: Rule) => {
    const newInputs = { ...simInputs };
    if (rule.conditionGroups.length > 0) {
      rule.conditionGroups[0].conditions.forEach(cond => {
         newInputs[cond.field] = String(cond.value);
      });
    }
    setSimInputs(newInputs);
    setIsSimulating(true);
  };

  const evaluateCondition = (condition: RuleCondition, inputs: Record<string, string>): boolean => {
    const inputValue = inputs[condition.field];
    if (inputValue === undefined || inputValue === '') return false;

    const numInput = Number(inputValue);
    const numCond = Number(condition.value);
    const isNum = !isNaN(numInput) && !isNaN(numCond);

    const valA = isNum ? numInput : inputValue.toLowerCase();
    const valB = isNum ? numCond : String(condition.value).toLowerCase();

    switch (condition.operator) {
      case 'eq': return valA == valB;
      case 'neq': return valA != valB;
      case 'gt': return valA > valB;
      case 'lt': return valA < valB;
      case 'gte': return valA >= valB;
      case 'lte': return valA <= valB;
      default: return false;
    }
  };

  const runSimulation = () => {
    const results = rules.map(rule => {
      // Find all matching groups to support OR logic feedback
      const matchingGroupIndices: number[] = [];
      rule.conditionGroups.forEach((group, idx) => {
        const match = group.conditions.every(cond => evaluateCondition(cond, simInputs));
        if (match) matchingGroupIndices.push(idx + 1);
      });

      const isTriggered = matchingGroupIndices.length > 0;
      
      let outcome = '';
      if (isTriggered) {
          if (rule.action.type === 'ROUTE') outcome = `Route -> ${rule.action.target}`;
          if (rule.action.type === 'BLOCK') outcome = `BLOCK Application`;
          if (rule.action.type === 'LIMIT_TICKET') outcome = `Limit -> ₹${rule.action.value}`;
      }

      return { ruleId: rule.id, triggered: isTriggered, outcome, matchedGroups: matchingGroupIndices };
    });
    setSimResults(results);
  };

  // --- ACTIONS: HISTORY ---

  const openHistory = (rule: Rule) => {
    setSelectedHistoryRule(rule);
    setHistoryModalOpen(true);
  };

  const restoreVersion = (oldVersion: Rule) => {
    if (!selectedHistoryRule) return;
    
    const currentRule = rules.find(r => r.id === selectedHistoryRule.id);
    if(!currentRule) return;

    const snapshotOfCurrent = { ...currentRule };
    delete snapshotOfCurrent.history; 

    const newHistory = [snapshotOfCurrent, ...(currentRule.history || [])];

    const restoredRule: Rule = {
        ...oldVersion,
        version: currentRule.version + 1,
        lastUpdated: new Date().toLocaleString(),
        history: newHistory,
        id: currentRule.id
    };

    setRules(prev => prev.map(r => r.id === currentRule.id ? restoredRule : r));
    setHistoryModalOpen(false);
    setSelectedHistoryRule(null);
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Eligibility Rule Engine</h3>
          <p className="text-sm text-gray-500">Define logic for routing, blocking, and limits with version control.</p>
        </div>
        <div className="flex flex-wrap gap-2">
           <button 
            onClick={() => setIsSimulating(true)}
            className="bg-purple-50 text-purple-700 border border-purple-200 px-3 py-2 rounded-lg text-sm font-medium hover:bg-purple-100 flex items-center gap-2 transition-colors"
          >
            <Play size={16} /> Simulator
          </button>
          <div className="flex bg-white rounded-lg border border-gray-300 overflow-hidden">
            <button 
                onClick={handleExport}
                className="px-3 py-2 text-gray-700 text-sm font-medium hover:bg-gray-50 flex items-center gap-2 border-r border-gray-200"
                title="Export Rules as JSON"
            >
                <Download size={16} /> Export
            </button>
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-2 text-gray-700 text-sm font-medium hover:bg-gray-50 flex items-center gap-2"
                title="Import Rules JSON"
            >
                <Upload size={16} /> Import
            </button>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImport} 
            className="hidden" 
            accept=".json" 
          />
          <button 
            onClick={initCreate}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm flex items-center gap-2 transition-colors"
          >
            <Plus size={18} /> Create Rule
          </button>
        </div>
      </div>

      {/* --- EDITOR MODAL --- */}
      {isEditing && (
        <div className="bg-white rounded-xl shadow-lg border border-indigo-100 p-6 animate-fade-in-down mb-8">
          <div className="flex justify-between items-start mb-6">
            <h4 className="text-lg font-bold text-gray-800">
              {activeRuleId ? `Edit Rule (v${formRule.version})` : 'Create New Rule'}
            </h4>
            <div className="flex gap-2">
                 <button onClick={resetToDefault} className="text-gray-500 hover:text-gray-700 px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-1">
                     <RefreshCw size={14}/> Reset
                 </button>
                 <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rule Name</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                placeholder="e.g., High Income Route to Bank A"
                value={formRule.name}
                onChange={(e) => setFormRule({...formRule, name: e.target.value})}
              />
            </div>
             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                placeholder="Short description for audit"
                value={formRule.description}
                onChange={(e) => setFormRule({...formRule, description: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-end">
                <label className="block text-sm font-bold text-gray-700">Conditions Logic</label>
                {/* Logic Preview Badge */}
                <div className="text-xs text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200 max-w-md truncate font-mono" title={getRuleLogicSummary()}>
                    <span className="font-bold text-gray-400 mr-2">LOGIC:</span>
                    {getRuleLogicSummary()}
                </div>
            </div>
            
            {formRule.conditionGroups?.map((group, gIdx) => (
              <div key={group.id} className="relative">
                {/* OR Separator */}
                {gIdx > 0 && (
                  <div className="relative flex py-3 items-center">
                    <div className="flex-grow border-t border-gray-200"></div>
                    <span className="flex-shrink-0 mx-4 text-purple-600 text-xs font-bold uppercase tracking-wider bg-purple-50 border border-purple-100 px-3 py-1 rounded-full">OR</span>
                    <div className="flex-grow border-t border-gray-200"></div>
                  </div>
                )}
                
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 shadow-sm relative group-hover:border-indigo-300 transition-colors">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Condition Group {gIdx + 1} (AND)</span>
                    <div className="flex gap-2">
                       <button onClick={() => addCondition(gIdx)} className="text-indigo-600 text-xs font-bold hover:underline bg-indigo-50 px-2 py-1 rounded">+ Condition</button>
                       <button onClick={() => duplicateGroup(gIdx)} className="text-blue-600 text-xs font-bold hover:underline bg-blue-50 px-2 py-1 rounded flex items-center gap-1"><Copy size={12}/> Duplicate</button>
                       {formRule.conditionGroups!.length > 1 && (
                         <button onClick={() => removeGroup(gIdx)} className="text-red-500 text-xs hover:underline px-2 py-1">Remove Group</button>
                       )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {group.conditions.map((cond, cIdx) => (
                      <React.Fragment key={cond.id || cIdx}>
                          {cIdx > 0 && (
                              <div className="flex items-center gap-2 py-1">
                                  <div className="h-px bg-gray-200 flex-1"></div>
                                  <span className="text-[10px] font-bold text-gray-400 uppercase">AND</span>
                                  <div className="h-px bg-gray-200 flex-1"></div>
                              </div>
                          )}
                          <div className="flex gap-3 items-center bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
                            <div className="flex-1">
                                <select 
                                    className="w-full border-none bg-transparent text-sm focus:ring-0 font-medium text-gray-700"
                                    value={cond.field}
                                    onChange={(e) => updateCondition(gIdx, cIdx, 'field', e.target.value)}
                                >
                                {AVAILABLE_FIELDS.map(f => <option key={f} value={f}>{FIELD_CONFIG[f].label}</option>)}
                                </select>
                            </div>
                            <div className="w-px h-4 bg-gray-300"></div>
                            <div className="w-40">
                                <select 
                                className="w-full border-none bg-transparent text-sm focus:ring-0 text-blue-600 font-bold"
                                value={cond.operator}
                                onChange={(e) => updateCondition(gIdx, cIdx, 'operator', e.target.value)}
                                >
                                {operators.map(op => <option key={op.value} value={op.value}>{op.label}</option>)}
                                </select>
                            </div>
                            <div className="w-px h-4 bg-gray-300"></div>
                            <div className="flex-1 flex items-center gap-2">
                                <input 
                                    type={FIELD_CONFIG[cond.field]?.type || 'text'}
                                    className="flex-1 border-none bg-transparent text-sm focus:ring-0"
                                    placeholder="Value"
                                    value={cond.value}
                                    onChange={(e) => updateCondition(gIdx, cIdx, 'value', e.target.value)}
                                />
                                {FIELD_CONFIG[cond.field]?.unit && (
                                    <span className="text-xs text-gray-400 font-medium pr-2">{FIELD_CONFIG[cond.field]?.unit}</span>
                                )}
                            </div>
                            <button onClick={() => removeCondition(gIdx, cIdx)} className="text-gray-400 hover:text-red-500 p-1">
                            <Trash2 size={16} />
                            </button>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <button 
              onClick={addGroup}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 text-sm font-medium hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
            >
              + Add Condition Group (OR)
            </button>
          </div>

          <div className="bg-indigo-50 p-5 rounded-xl mb-6 border border-indigo-100 flex items-center justify-between">
             <div className="flex items-center gap-4 flex-1">
                <label className="text-sm font-bold text-indigo-900 whitespace-nowrap">THEN (Action):</label>
                <select 
                  className="w-48 border border-indigo-200 rounded-lg p-2.5 text-sm font-medium focus:ring-2 focus:ring-indigo-500"
                  value={formRule.action?.type}
                  onChange={(e) => setFormRule({...formRule, action: { ...formRule.action, type: e.target.value as any }})}
                >
                  <option value="ROUTE">Route To Specific Lender</option>
                  <option value="BLOCK">Block Application</option>
                  <option value="LIMIT_TICKET">Limit Ticket Size</option>
                </select>

                {formRule.action?.type === 'ROUTE' && (
                  <input 
                    type="text" 
                    className="flex-1 border border-indigo-200 rounded-lg p-2.5 text-sm"
                    placeholder="Lender Name (e.g. HDFC)"
                    value={formRule.action.target || ''}
                    onChange={(e) => setFormRule({...formRule, action: { ...formRule.action, target: e.target.value }})}
                  />
                )}
                 {formRule.action?.type === 'LIMIT_TICKET' && (
                  <input 
                    type="number" 
                    className="flex-1 border border-indigo-200 rounded-lg p-2.5 text-sm"
                    placeholder="Max Amount"
                    value={formRule.action.value || ''}
                    onChange={(e) => setFormRule({...formRule, action: { ...formRule.action, value: Number(e.target.value) }})}
                  />
                )}
             </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button onClick={() => setIsEditing(false)} className="px-5 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg font-medium text-sm">Cancel</button>
            <button onClick={handleSaveClick} className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2 font-medium text-sm shadow-sm">
              <Save size={18} /> Review & Save
            </button>
          </div>
        </div>
      )}

      {/* --- SAFETY CONFIRMATION MODAL --- */}
      {showConfirmModal && pendingSaveRule && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[60] p-4 backdrop-blur-sm animate-fade-in">
              <div className="bg-white rounded-xl max-w-lg w-full shadow-2xl overflow-hidden">
                  <div className="bg-yellow-50 p-6 border-b border-yellow-100">
                      <div className="flex items-start gap-4">
                          <div className="p-2 bg-yellow-100 rounded-full text-yellow-600">
                              <AlertTriangle size={24} />
                          </div>
                          <div>
                              <h3 className="text-lg font-bold text-gray-900">Confirm Rule Changes</h3>
                              <p className="text-sm text-gray-600 mt-1">
                                  You are about to modify <strong>{pendingSaveRule.name}</strong>. This will immediately affect live customer eligibility.
                              </p>
                          </div>
                      </div>
                  </div>
                  <div className="p-6 space-y-4">
                      <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-200">
                          <span className="text-sm font-medium text-gray-500">Action Type</span>
                          <span className="text-sm font-bold text-gray-900 flex items-center gap-2">
                             {activeRuleId ? rules.find(r => r.id === activeRuleId)?.action.type : 'NEW'} 
                             <ArrowRight size={14} className="text-gray-400"/>
                             {pendingSaveRule.action?.type}
                          </span>
                      </div>
                      <div>
                          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Change Summary</p>
                          <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
                              <li>Condition logic has been updated.</li>
                              {activeRuleId && <li>Version will increment from <strong>v{rules.find(r => r.id === activeRuleId)?.version}</strong> to <strong>v{(rules.find(r => r.id === activeRuleId)?.version || 0) + 1}</strong></li>}
                          </ul>
                      </div>
                  </div>
                  <div className="flex justify-end gap-3 p-6 bg-gray-50 border-t border-gray-100">
                      <button 
                        onClick={() => setShowConfirmModal(false)}
                        className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-200 rounded-lg text-sm"
                      >
                          Cancel
                      </button>
                      <button 
                        onClick={confirmSaveRule}
                        className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 text-sm shadow-sm"
                      >
                          Confirm & Save
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* --- RULES LIST --- */}
      <div className="space-y-3">
        {rules.map((rule, index) => (
          <div 
            key={rule.id}
            draggable
            onDragStart={() => (dragItem.current = index)}
            onDragEnter={() => (dragOverItem.current = index)}
            onDragEnd={handleSort}
            onDragOver={(e) => e.preventDefault()}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-0 flex flex-col md:flex-row md:items-stretch group hover:border-blue-300 transition-all cursor-move overflow-hidden"
          >
            {/* Drag Handle */}
            <div className="w-10 bg-gray-50 border-r border-gray-100 flex items-center justify-center cursor-grab text-gray-300 group-hover:text-gray-500 transition-colors">
                 <GripVertical size={20} />
            </div>

            <div className="flex-1 p-5 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-2">
                <h4 className="text-base font-bold text-gray-900">{rule.name}</h4>
                <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full uppercase tracking-wide border ${
                  rule.action.type === 'BLOCK' ? 'bg-red-50 text-red-700 border-red-100' :
                  rule.action.type === 'LIMIT_TICKET' ? 'bg-orange-50 text-orange-700 border-orange-100' :
                  'bg-green-50 text-green-700 border-green-100'
                }`}>
                  {rule.action.type === 'ROUTE' ? `Route -> ${rule.action.target}` : 
                   rule.action.type === 'LIMIT_TICKET' ? `Limit -> ₹${rule.action.value}` : 'BLOCK'}
                </span>
                <span className="text-xs text-gray-400 font-mono">v{rule.version}</span>
              </div>
              
              <p className="text-sm text-gray-500 mb-3 line-clamp-1">{rule.description}</p>
              
              <div className="flex flex-wrap gap-2 text-xs text-gray-600">
                {rule.conditionGroups.map((group, gIdx) => (
                   <React.Fragment key={group.id}>
                     {gIdx > 0 && <span className="font-bold text-purple-600 self-center">OR</span>}
                     <span className="bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg flex items-center gap-1">
                       {group.conditions.map((c, i) => (
                         <span key={i} className="font-mono flex items-center">
                           {i > 0 && <span className="text-gray-400 mx-1">&</span>}
                           <span className="font-semibold text-gray-700">{FIELD_CONFIG[c.field]?.label || c.field}</span> 
                           <span className="text-blue-500 mx-1 font-bold">{operators.find(o => o.value === c.operator)?.label.split(' ')[0]}</span> 
                           <span className="font-semibold text-gray-900">{c.value} {FIELD_CONFIG[c.field]?.unit}</span>
                         </span>
                       ))}
                     </span>
                   </React.Fragment>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 p-4 md:border-l border-gray-100 bg-gray-50/50">
              <button 
                onClick={() => openSimulationForRule(rule)}
                className="p-2 text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-100"
                title="Test Rule Logic"
              >
                <Play size={18} />
              </button>
              <button 
                onClick={() => openHistory(rule)}
                className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-100"
                title="View Version History"
              >
                <History size={18} />
              </button>
              <button 
                onClick={() => initEdit(rule)}
                className="p-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors border border-indigo-100"
                title="Edit Rule"
              >
                <ArrowRight size={18} className="transform -rotate-45" /> 
              </button>
              <button 
                onClick={() => deleteRule(rule.id)}
                className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors border border-red-100"
                title="Delete Rule"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- HISTORY MODAL --- */}
      {historyModalOpen && selectedHistoryRule && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 sticky top-0">
                 <div>
                   <h3 className="text-xl font-bold text-gray-900">Version History</h3>
                   <p className="text-sm text-gray-500">Audit trail for: {selectedHistoryRule.name}</p>
                 </div>
                 <button onClick={() => setHistoryModalOpen(false)} className="text-gray-400 hover:text-gray-700"><X size={24} /></button>
              </div>
              <div className="p-6 space-y-4">
                 <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <div className="flex justify-between items-start">
                       <div>
                         <span className="font-bold text-blue-800 text-sm uppercase tracking-wide">Current Version (v{selectedHistoryRule.version})</span>
                         <p className="text-xs text-blue-600 mt-1">
                           Last Updated: {selectedHistoryRule.lastUpdated || 'Just now'}
                         </p>
                       </div>
                       <CheckCircle size={20} className="text-blue-600" />
                    </div>
                    <div className="mt-3 pt-3 border-t border-blue-200/50">
                      <p className="text-sm text-blue-900 font-medium">Action: {selectedHistoryRule.action.type} {selectedHistoryRule.action.target}</p>
                      <p className="text-xs text-blue-700 mt-1">{selectedHistoryRule.conditionGroups.length} Condition Group(s)</p>
                    </div>
                 </div>

                 {selectedHistoryRule.history && selectedHistoryRule.history.length > 0 ? (
                    selectedHistoryRule.history.map((hist, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-xl border border-gray-200 flex justify-between items-center hover:border-gray-300 transition-colors">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-gray-700">v{hist.version}</span>
                              <span className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-500">{hist.lastUpdated}</span>
                            </div>
                            <div className="text-xs text-gray-500 mt-1 flex gap-2">
                              <span>Action: {hist.action.type}</span>
                              <span>•</span>
                              <span>{hist.conditionGroups.length} Groups</span>
                            </div>
                          </div>
                          <button 
                            onClick={() => restoreVersion(hist)}
                            className="px-3 py-1.5 text-sm bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200 hover:border-indigo-200 transition-all flex items-center gap-2"
                          >
                             <RotateCcw size={14} /> Restore
                          </button>
                      </div>
                    ))
                 ) : (
                   <div className="text-center py-8 text-gray-400">
                     <History size={48} className="mx-auto mb-2 opacity-20" />
                     <p>No previous versions available.</p>
                   </div>
                 )}
              </div>
            </div>
         </div>
      )}

      {/* --- SIMULATION MODAL --- */}
      {isSimulating && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
             <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-purple-50">
               <div className="flex items-center gap-3">
                 <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                    <Play size={20} />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-purple-900">Rule Simulator</h3>
                   <p className="text-sm text-purple-700">Validate logic against test data before going live.</p>
                 </div>
               </div>
               <button onClick={() => { setIsSimulating(false); setSimResults([]); }} className="text-gray-400 hover:text-gray-700"><X size={24} /></button>
             </div>
             
             <div className="flex-1 overflow-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Inputs */}
                <div className="md:col-span-1 space-y-5 border-r border-gray-100 pr-6">
                   <div>
                     <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                       <Upload size={16} className="text-gray-400" /> Test Inputs
                     </h4>
                     <div className="space-y-3">
                       {AVAILABLE_FIELDS.map(field => (
                         <div key={field}>
                            <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">{FIELD_CONFIG[field].label}</label>
                            <div className="relative">
                                <input 
                                    type={FIELD_CONFIG[field].type}
                                    className="w-full border border-gray-200 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-purple-500 outline-none bg-gray-50 focus:bg-white transition-colors"
                                    value={simInputs[field] || ''}
                                    onChange={(e) => setSimInputs({...simInputs, [field]: e.target.value})} 
                                />
                                {FIELD_CONFIG[field].unit && (
                                    <span className="absolute right-3 top-2.5 text-xs text-gray-400 font-medium">{FIELD_CONFIG[field].unit}</span>
                                )}
                            </div>
                         </div>
                       ))}
                     </div>
                   </div>
                   <button 
                    onClick={runSimulation}
                    className="w-full bg-purple-600 text-white py-3 rounded-xl font-bold hover:bg-purple-700 shadow-lg shadow-purple-200 transition-all active:scale-95"
                   >
                     Run Simulation
                   </button>
                </div>

                {/* Output */}
                <div className="md:col-span-2 space-y-4">
                   <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                     <CheckCircle size={16} className="text-gray-400" /> Results Analysis
                   </h4>
                   {simResults.length === 0 ? (
                     <div className="h-full flex flex-col items-center justify-center text-gray-400 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 p-8">
                        <Play size={48} className="mb-4 opacity-20" />
                        <p className="font-medium">Enter inputs and click "Run Simulation"</p>
                        <p className="text-sm opacity-70">See which rules trigger in real-time</p>
                     </div>
                   ) : (
                     <div className="space-y-3">
                        <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                          <span className="text-sm font-bold text-gray-500">Rule Name</span>
                          <span className="text-sm font-bold text-gray-500">Outcome</span>
                        </div>
                        {rules.map(rule => {
                           const res = simResults.find(r => r.ruleId === rule.id);
                           const triggered = res?.triggered;
                           return (
                             <div key={rule.id} className={`p-4 rounded-xl border transition-all ${
                               triggered 
                                ? 'bg-green-50 border-green-200 shadow-sm' 
                                : 'bg-white border-gray-100 opacity-60 grayscale'
                             }`}>
                                <div className="flex justify-between items-center">
                                  <div className="flex items-center gap-3">
                                     {triggered 
                                      ? <div className="p-1 bg-green-200 rounded-full"><CheckCircle className="text-green-700" size={16} /></div> 
                                      : <div className="p-1 bg-gray-200 rounded-full"><XCircle className="text-gray-500" size={16} /></div>
                                     }
                                     <div>
                                       <p className={`font-bold text-sm ${triggered ? 'text-gray-900' : 'text-gray-500'}`}>{rule.name}</p>
                                       {triggered && res?.matchedGroups && (
                                           <p className="text-xs text-green-700 font-medium mt-0.5">
                                               Matched Logic Group(s): {res.matchedGroups.join(', ')}
                                           </p>
                                       )}
                                       {triggered && !res?.matchedGroups && <p className="text-xs text-green-700 font-medium">Condition Matched</p>}
                                     </div>
                                  </div>
                                  {triggered && (
                                    <div className="text-right">
                                      <span className="px-3 py-1 bg-white border border-green-200 text-green-800 text-xs font-bold rounded-lg shadow-sm">
                                        {res?.outcome?.split('(')[0]}
                                      </span>
                                    </div>
                                  )}
                                </div>
                             </div>
                           );
                        })}
                     </div>
                   )}
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RuleEngine;