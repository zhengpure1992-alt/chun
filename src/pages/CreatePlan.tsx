import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, Search, Plus, MapPin, Building, User as UserIcon, Calendar, Clock, Target, Info, CheckCircle2, ChevronDown, AlertTriangle, Clock4, X } from 'lucide-react';
import { useApp } from '../store';
import { BottomSheet } from '../components/ui';

// Mock DB
const initDoctors = [
  { id: '1', name: '张明', title: '采购经理', hospital: '广东九州通', department: '采购部', pinyin: 'zhangming', initial: 'zm', tag: 'recent', date: '2026-06-20', silence: 0 },
  { id: '2', name: '李华', title: '销售总监', hospital: '华润医药', department: '销售部', pinyin: 'lihua', initial: 'lh', tag: 'my', date: null, silence: 0 },
  { id: '3', name: '王伟', title: '财务主管', hospital: '国药控股', department: '财务部', pinyin: 'wangwei', initial: 'ww', tag: 'silence', date: '2026-04-10', silence: 75 },
  { id: '4', name: '陈磊', title: '物流专员', hospital: '上药控股', department: '物流部', pinyin: 'chenlei', initial: 'cl', tag: 'other', date: null, silence: 0 },
  { id: '5', name: '刘洋', title: '采购主管', hospital: '重药控股', department: '采购部', pinyin: 'liuyang', initial: 'ly', tag: 'other', date: null, silence: 0 },
];

const initHospitals = [
  { id: '1', name: '广东九州通', level: '一级商业', address: '广州市', province: '广东' },
  { id: '2', name: '华润医药', level: '二级商业', address: '北京市', province: '北京' },
  { id: '3', name: '国药控股', level: '一级商业', address: '上海市', province: '上海' },
  { id: '4', name: '上药控股', level: '连锁', address: '上海市', province: '上海' },
];

const departmentsList = ['采购部', '销售部', '财务部', '物流部', '一把手', '二把手', '其他'];

export function CreatePlan() {
  const { setActiveTab, setActiveSubView, toast, formContext, setFormContext } = useApp();
  
  const [doctorsDb, setDoctorsDb] = useState(initDoctors);
  const [hospitalsDb, setHospitalsDb] = useState(initHospitals);
  const [deptsDb, setDeptsDb] = useState(departmentsList);

  const [form, setForm] = useState({
    doctors: [] as any[], // full objects
    hospital: '',
    department: '',
    date: new Date().toISOString().split('T')[0],
    timeSlot: 'am',
    purpose: [] as string[],
    note: ''
  });
  
  const [contextSource, setContextSource] = useState<string | null>(null);

  useEffect(() => {
    if (formContext) {
      if (formContext.source) setContextSource(formContext.source);
      
      const prefillDocs = (formContext.doctors || []).map((name: string) => doctorsDb.find(d => d.name === name)).filter(Boolean);
      
      setForm({
        doctors: prefillDocs,
        hospital: formContext.hospital || '',
        department: formContext.department || '',
        date: formContext.date || new Date().toISOString().split('T')[0],
        timeSlot: formContext.timeSlot || 'am',
        purpose: formContext.purpose ? [formContext.purpose] : [],
        note: formContext.note || ''
      });
      setFormContext(null);
    }
  }, [formContext, setFormContext, doctorsDb]);

  // Derived state for hospital & department
  useEffect(() => {
    if (form.doctors.length > 0) {
      const hSet = new Set(form.doctors.map(d => d.hospital).filter(Boolean));
      const dSet = new Set(form.doctors.map(d => d.department).filter(Boolean));
      
      setForm(prev => ({
        ...prev,
        hospital: hSet.size === 1 ? Array.from(hSet)[0] : (hSet.size > 1 ? 'multiple' : ''),
        department: dSet.size === 1 ? Array.from(dSet)[0] : (dSet.size > 1 ? 'multiple' : '')
      }));
    } else {
      setForm(prev => ({ ...prev, hospital: '', department: '' }));
    }
  }, [form.doctors]);

  // UI States
  const [doctorSearch, setDoctorSearch] = useState('');
  const [showDoctorDropdown, setShowDoctorDropdown] = useState(false);
  
  const [showHospitalDropdown, setShowHospitalDropdown] = useState(false);
  const [hospitalSearch, setHospitalSearch] = useState('');
  
  const [showDeptDropdown, setShowDeptDropdown] = useState(false);

  // Add Doctor Sheet
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [newDocForm, setNewDocForm] = useState({ name: '', title: '', hospital: '', department: '', phone: '' });
  
  // Add Hospital Sub-form
  const [showAddHospitalSub, setShowAddHospitalSub] = useState(false);
  const [newHospForm, setNewHospForm] = useState({ name: '', isMatched: false, level: '', address: '' });

  // Add Custom Dept
  const [showAddDeptSub, setShowAddDeptSub] = useState(false);
  const [newDeptName, setNewDeptName] = useState('');

  const [coVisitors, setCoVisitors] = useState<any[]>([]);
  const [coVisitorSearch, setCoVisitorSearch] = useState('');
  const [showCoVisitorDropdown, setShowCoVisitorDropdown] = useState(false);
  const [coVisitType, setCoVisitType] = useState('上级协访');

  // Search logic
  const filteredDoctors = useMemo(() => {
    if (!doctorSearch) return doctorsDb;
    const lower = doctorSearch.toLowerCase();
    return doctorsDb.filter(d => 
      d.name.toLowerCase().includes(lower) || 
      d.pinyin.toLowerCase().includes(lower) || 
      d.initial.toLowerCase().includes(lower) || 
      d.hospital.toLowerCase().includes(lower) || 
      d.department.toLowerCase().includes(lower)
    ).sort((a, b) => {
      const tagOrder: Record<string, number> = { 'recent': 1, 'my': 2, 'other': 3, 'silence': 4 };
      if (tagOrder[a.tag] !== tagOrder[b.tag]) return tagOrder[a.tag] - tagOrder[b.tag];
      return a.pinyin.localeCompare(b.pinyin);
    });
  }, [doctorsDb, doctorSearch]);

  const mockColleagues = [
    { id: 'c1', name: '王经理', role: '大区经理', team: '心血管事业部' },
    { id: 'c2', name: '李市场', role: '产品经理', team: '心血管事业部' },
    { id: 'c3', name: '张KA', role: 'KA经理', team: '大客户部' },
    { id: 'c4', name: '刘医学', role: '医学联络官', team: '医学部' },
  ];

  const filteredColleagues = useMemo(() => {
    if (!coVisitorSearch) return mockColleagues;
    const lower = coVisitorSearch.toLowerCase();
    return mockColleagues.filter(c => 
      c.name.toLowerCase().includes(lower) || 
      c.role.toLowerCase().includes(lower) ||
      c.team.toLowerCase().includes(lower)
    );
  }, [coVisitorSearch]);

  const handleSave = () => {
    if (coVisitors.length > 0) {
      toast(`拜访计划已创建，并自动生成 ${coVisitors.length} 份协访计划`, 'success');
    } else {
      toast('拜访计划已创建', 'success');
    }
    setActiveTab('plan');
    setActiveSubView('main');
  };

  const handleRemoveDoctor = (id: string) => {
    setForm(prev => ({
      ...prev,
      doctors: prev.doctors.filter(d => d.id !== id)
    }));
  };

  const handleAddDoctorSubmit = () => {
    if (!newDocForm.name || !newDocForm.hospital || !newDocForm.department) return;
    const newDoc = {
      id: Math.random().toString(),
      name: newDocForm.name,
      title: newDocForm.title || '其他',
      hospital: newDocForm.hospital,
      department: newDocForm.department,
      pinyin: newDocForm.name,
      initial: '',
      tag: 'other',
      date: null,
      silence: 0
    };
    setDoctorsDb([newDoc, ...doctorsDb]);
    setForm(prev => ({
      ...prev,
      doctors: [...prev.doctors, newDoc]
    }));
    setShowAddDoctor(false);
    setDoctorSearch('');
  };

  const handleHospMatch = (val: string) => {
    setNewHospForm(prev => ({ ...prev, name: val }));
    if (val.length >= 2) {
      if (val.includes('仁济')) {
        setNewHospForm({ name: '上海交通大学医学院附属仁济商业客户', isMatched: true, level: '三甲', address: '上海市浦东新区' });
      } else {
        setNewHospForm(prev => ({ ...prev, isMatched: false, level: '', address: '' }));
      }
    }
  };

  const handleAddHospSubmit = () => {
    if (!newHospForm.name) return;
    const newHosp = { id: Math.random().toString(), name: newHospForm.name, level: newHospForm.level || '未知', address: newHospForm.address || '', province: '' };
    setHospitalsDb([...hospitalsDb, newHosp]);
    setNewDocForm(prev => ({ ...prev, hospital: newHosp.name }));
    setShowAddHospitalSub(false);
  };

  const handleAddDeptSubmit = () => {
    if (!newDeptName) return;
    setDeptsDb([...deptsDb, newDeptName]);
    setNewDocForm(prev => ({ ...prev, department: newDeptName }));
    setShowAddDeptSub(false);
  };

  // Change hospital for doctors
  const handleUpdateHospital = (hospName: string) => {
    const updatedDocs = form.doctors.map(d => ({ ...d, hospital: hospName }));
    setForm(prev => ({ ...prev, doctors: updatedDocs }));
    // Also update db
    setDoctorsDb(prev => prev.map(d => updatedDocs.find(ud => ud.id === d.id) || d));
    setShowHospitalDropdown(false);
  };

  // Change department for doctors
  const handleUpdateDepartment = (deptName: string) => {
    const updatedDocs = form.doctors.map(d => ({ ...d, department: deptName }));
    setForm(prev => ({ ...prev, doctors: updatedDocs }));
    setDoctorsDb(prev => prev.map(d => updatedDocs.find(ud => ud.id === d.id) || d));
    setShowDeptDropdown(false);
  };

  return (
    <div className="absolute inset-0 bg-gray-50 z-50 flex flex-col pt-safe">
      {/* Header */}
      <div className="bg-white px-4 h-14 flex items-center justify-between border-b border-gray-100 shrink-0 sticky top-0 z-10">
        <button 
          onClick={() => setActiveSubView('main')}
          className="p-2 -ml-2 text-gray-600 active:bg-gray-100 rounded-full"
        >
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold text-gray-900">新建拜访计划</h2>
        <div className="w-10"></div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {contextSource && (
          <div className="bg-primary-50 text-primary-700 px-4 py-2 text-xs font-medium flex items-center">
            <span className="mr-1.5">📌</span> {contextSource}
          </div>
        )}
        
        <div className="p-4 space-y-6">
          
          {/* 1. 联系人 Search */}
          <div className="space-y-2 relative">
            <label className="block text-[13px] font-bold text-gray-700">选择 商业联系人</label>
            <div className="relative z-20">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="搜索姓名、拼音、商业客户、部门..."
                className="w-full pl-10 pr-10 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 transition-colors"
                value={doctorSearch}
                onChange={(e) => { setDoctorSearch(e.target.value); setShowDoctorDropdown(true); }}
                onFocus={() => setShowDoctorDropdown(true)}
              />
              {doctorSearch && (
                <button onClick={() => setDoctorSearch('')} className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <X size={16} className="text-gray-400" />
                </button>
              )}
            </div>
            
            {/* Selected 联系人s chips */}
            {form.doctors.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {form.doctors.map(doc => (
                  <div key={doc.id} className="inline-flex items-center bg-primary-50 border border-primary-100 text-primary-800 text-[13px] px-2.5 py-1.5 rounded-lg shadow-sm">
                    <span className="font-bold">{doc.name}</span>
                    <span className="mx-1 text-primary-300">·</span>
                    <span className="text-primary-600 text-xs">{doc.hospital?.substring(0, 4)}</span>
                    <span className="mx-1 text-primary-300">·</span>
                    <span className="text-primary-600 text-xs">{doc.department}</span>
                    <button onClick={() => handleRemoveDoctor(doc.id)} className="ml-2 text-primary-400 hover:text-primary-600">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Dropdown */}
            {showDoctorDropdown && (
              <>
              <div className="fixed inset-0 z-10" onClick={() => setShowDoctorDropdown(false)}></div>
              <div className="absolute z-20 w-full bg-white border border-gray-100 rounded-xl shadow-xl mt-1 overflow-hidden animate-in fade-in slide-in-from-top-2 max-h-72 overflow-y-auto">
                {filteredDoctors.length > 0 ? (
                  filteredDoctors.map(d => {
                    const isSelected = form.doctors.some(fd => fd.id === d.id);
                    return (
                      <button
                        key={d.id}
                        onClick={() => {
                          if (!isSelected) {
                            setForm(prev => ({ ...prev, doctors: [...prev.doctors, d] }));
                          }
                          setDoctorSearch('');
                          setShowDoctorDropdown(false);
                        }}
                        disabled={isSelected}
                        className={`w-full text-left px-4 py-3 flex flex-col border-b border-gray-50 ${isSelected ? 'bg-gray-50 opacity-60' : 'bg-white hover:bg-primary-50 active:bg-primary-100'}`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center">
                            <span className="font-bold text-gray-900 text-[14px]">{d.name}</span>
                            <span className="ml-2 text-xs text-gray-500">{d.title}</span>
                          </div>
                          {d.tag === 'recent' && <span className="flex items-center text-[10px] bg-green-50 text-green-700 px-1.5 py-0.5 rounded border border-green-100"><Clock4 size={10} className="mr-1"/> 最近拜访 {d.date}</span>}
                          {d.tag === 'silence' && <span className="flex items-center text-[10px] bg-orange-50 text-orange-700 px-1.5 py-0.5 rounded border border-orange-100"><AlertTriangle size={10} className="mr-1"/> 沉默 {d.silence} 天</span>}
                        </div>
                        <div className="text-[12px] text-gray-500 flex items-center">
                          <Building size={12} className="mr-1 opacity-60" /> {d.hospital || '暂无商业客户'} 
                          <span className="mx-1.5 opacity-40">|</span> 
                          {d.department || '暂无部门'}
                        </div>
                      </button>
                    )
                  })
                ) : (
                  <div className="px-4 py-6 text-center text-gray-500 text-sm">
                    未找到相关 联系人
                  </div>
                )}
                {doctorSearch && (
                  <button
                    onClick={() => {
                      setNewDocForm(prev => ({ ...prev, name: doctorSearch }));
                      setShowAddDoctor(true);
                      setShowDoctorDropdown(false);
                    }}
                    className="w-full text-left px-4 py-3 flex items-center text-primary-600 bg-primary-50/50 hover:bg-primary-50 transition-colors text-[13px] font-bold border-t border-primary-100"
                  >
                    <Plus size={16} className="mr-2" /> 新增联系人 "{doctorSearch}"
                  </button>
                )}
                <div className="p-3 sticky bottom-0 bg-white border-t border-gray-100 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
                  <button
                    onClick={() => {
                      setNewDocForm({ name: '', title: '', hospital: '', department: '', phone: '' });
                      setShowAddDoctor(true);
                      setShowDoctorDropdown(false);
                    }}
                    className="w-full py-2.5 bg-primary-600 text-white rounded-lg text-[13px] font-bold shadow-sm active:bg-primary-700 flex justify-center items-center"
                  >
                    <Plus size={16} className="mr-2" /> 新建联系人
                  </button>
                </div>
              </div>
              </>
            )}
          </div>

          {/* 2. Hospital */}
          <div className="space-y-2 relative">
            <label className="block text-[13px] font-bold text-gray-700">所属商业客户</label>
            <div className="relative z-10">
              <div className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm flex items-center justify-between">
                <div className="flex items-center">
                  <Building size={16} className="text-gray-400 mr-2" />
                  {form.hospital === 'multiple' ? (
                    <span className="text-gray-900 font-medium">🏥 多家商业客户 ({new Set(form.doctors.map(d=>d.hospital)).size}家)</span>
                  ) : form.hospital ? (
                    <span className="text-gray-900 font-medium">{form.hospital}</span>
                  ) : form.doctors.length > 0 ? (
                    <span className="text-orange-600 font-medium flex items-center"><AlertTriangle size={14} className="mr-1"/> 未关联商业客户</span>
                  ) : (
                    <span className="text-gray-400">选择 联系人 后自动带出</span>
                  )}
                </div>
                {form.doctors.length > 0 && form.hospital !== 'multiple' && (
                  <button 
                    onClick={() => setShowHospitalDropdown(!showHospitalDropdown)}
                    className="text-primary-600 text-xs font-bold bg-primary-50 px-2 py-1 rounded hover:bg-primary-100 flex items-center"
                  >
                    {form.hospital ? '🔄 切换' : '+ 关联商业客户'}
                  </button>
                )}
              </div>
            </div>
            
            {showHospitalDropdown && (
              <>
              <div className="fixed inset-0 z-0" onClick={() => setShowHospitalDropdown(false)}></div>
              <div className="absolute z-20 w-full bg-white border border-gray-100 rounded-xl shadow-lg mt-1 overflow-hidden">
                 <div className="p-2 border-b border-gray-100">
                    <div className="relative">
                      <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
                      <input 
                        type="text" placeholder="搜索商业客户..." 
                        className="w-full bg-gray-50 border-none rounded-lg pl-8 pr-3 py-2 text-xs focus:ring-1 focus:ring-primary-500 outline-none"
                        value={hospitalSearch} onChange={e=>setHospitalSearch(e.target.value)}
                      />
                    </div>
                 </div>
                 <div className="max-h-48 overflow-y-auto">
                    {hospitalsDb.filter(h => !hospitalSearch || h.name.includes(hospitalSearch)).map(h => (
                      <button key={h.id} onClick={() => handleUpdateHospital(h.name)} className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm border-b border-gray-50">
                        {h.name}
                      </button>
                    ))}
                 </div>
              </div>
              </>
            )}
          </div>

          {/* 3. Department */}
          <div className="space-y-2 relative">
            <label className="block text-[13px] font-bold text-gray-700">所属部门</label>
            <div className="relative z-0">
              <div className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm flex items-center justify-between">
                <div className="flex items-center">
                  <UserIcon size={16} className="text-gray-400 mr-2" />
                  {form.department === 'multiple' ? (
                    <span className="text-gray-900 font-medium">🩺 多部门 ({new Set(form.doctors.map(d=>d.department)).size}个)</span>
                  ) : form.department ? (
                    <span className="text-gray-900 font-medium">{form.department}</span>
                  ) : form.doctors.length > 0 ? (
                    <span className="text-orange-600 font-medium flex items-center"><AlertTriangle size={14} className="mr-1"/> 未关联部门</span>
                  ) : (
                    <span className="text-gray-400">选择 联系人 后自动带出</span>
                  )}
                </div>
                {form.doctors.length > 0 && form.department !== 'multiple' && (
                  <button 
                    onClick={() => setShowDeptDropdown(!showDeptDropdown)}
                    className="text-primary-600 text-xs font-bold bg-primary-50 px-2 py-1 rounded hover:bg-primary-100 flex items-center"
                  >
                    {form.department ? '🔄 切换' : '+ 关联部门'}
                  </button>
                )}
              </div>
            </div>
            
            {showDeptDropdown && (
              <>
              <div className="fixed inset-0 z-0" onClick={() => setShowDeptDropdown(false)}></div>
              <div className="absolute z-20 w-full bg-white border border-gray-100 rounded-xl shadow-lg mt-1 overflow-hidden">
                 <div className="max-h-48 overflow-y-auto">
                    {deptsDb.map(d => (
                      <button key={d} onClick={() => handleUpdateDepartment(d)} className="w-full text-left px-4 py-2 hover:bg-gray-50 text-sm border-b border-gray-50">
                        {d}
                      </button>
                    ))}
                 </div>
              </div>
              </>
            )}
          </div>

          {/* Co-Visitors */}
          <div className="space-y-2 relative">
            <label className="block text-[13px] font-bold text-gray-700">协访人 <span className="text-gray-400 font-normal ml-1">(选填)</span></label>
            <div className="relative z-10">
              <div 
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl flex flex-wrap gap-2 items-center min-h-[46px] cursor-text"
                onClick={() => setShowCoVisitorDropdown(true)}
              >
                {coVisitors.map(c => (
                  <span key={c.id} className="inline-flex items-center bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-xs font-medium border border-indigo-100">
                    <UserIcon size={12} className="mr-1" />
                    {c.name}
                    <button 
                      onClick={(e) => { e.stopPropagation(); setCoVisitors(prev => prev.filter(p => p.id !== c.id)); }}
                      className="ml-1.5 hover:bg-indigo-200 rounded-full p-0.5 transition-colors"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
                <div className="flex-1 min-w-[60px]">
                  <input
                    type="text"
                    placeholder={coVisitors.length === 0 ? "搜索同事姓名/角色/团队..." : ""}
                    className="w-full bg-transparent border-none p-0 text-sm focus:ring-0 outline-none text-gray-700 placeholder-gray-400"
                    value={coVisitorSearch}
                    onChange={(e) => {
                      setCoVisitorSearch(e.target.value);
                      setShowCoVisitorDropdown(true);
                    }}
                    onFocus={() => setShowCoVisitorDropdown(true)}
                  />
                </div>
                <Search size={16} className="text-gray-400 ml-2 shrink-0" />
              </div>
            </div>
            
            {showCoVisitorDropdown && (
              <>
              <div className="fixed inset-0 z-0" onClick={() => setShowCoVisitorDropdown(false)}></div>
              <div className="absolute z-20 w-full bg-white border border-gray-100 rounded-xl shadow-lg mt-1 overflow-hidden">
                {filteredColleagues.length > 0 ? (
                  <div className="max-h-64 overflow-y-auto">
                    {filteredColleagues.map(c => {
                      const isSelected = coVisitors.some(v => v.id === c.id);
                      return (
                        <button
                          key={c.id}
                          onClick={() => {
                            if (isSelected) {
                              setCoVisitors(prev => prev.filter(v => v.id !== c.id));
                            } else {
                              setCoVisitors(prev => [...prev, c]);
                            }
                            setCoVisitorSearch('');
                            setShowCoVisitorDropdown(false);
                          }}
                          className={`w-full text-left px-4 py-3 flex items-center justify-between border-b border-gray-50 last:border-b-0 hover:bg-gray-50 transition-colors ${isSelected ? 'bg-indigo-50/30' : ''}`}
                        >
                          <div>
                            <div className="flex items-center mb-0.5">
                              <span className="font-bold text-gray-900 text-[13px] mr-2">{c.name}</span>
                              <span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">{c.role}</span>
                            </div>
                            <div className="text-xs text-gray-500 flex items-center">
                              <Building size={12} className="mr-1" /> {c.team}
                            </div>
                          </div>
                          {isSelected && <CheckCircle2 size={16} className="text-primary-600" />}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 text-center text-gray-500 text-sm">
                    未找到相关同事
                  </div>
                )}
              </div>
              </>
            )}
          </div>

          {coVisitors.length > 0 && (
            <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="block text-[13px] font-bold text-gray-700">协访类型</label>
              <div className="flex space-x-3">
                {['上级协访', '跨部门协访'].map(type => (
                  <label key={type} className="flex items-center space-x-2">
                    <input 
                      type="radio" 
                      name="covisitType" 
                      value={type}
                      checked={coVisitType === type}
                      onChange={(e) => setCoVisitType(e.target.value)}
                      className="text-primary-600 focus:ring-primary-500 w-4 h-4"
                    />
                    <span className="text-sm text-gray-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Date */}
          <div className="space-y-2">
            <label className="block text-[13px] font-bold text-gray-700">计划拜访日期</label>
            <div className="relative">
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                max={new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                value={form.date}
                onChange={(e) => setForm(prev => ({ ...prev, date: e.target.value }))}
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar size={16} className="text-gray-400" />
              </div>
            </div>
          </div>

          {/* Time */}
          <div className="space-y-2">
            <label className="block text-[13px] font-bold text-gray-700">计划拜访时段</label>
            <div className="flex bg-gray-100 p-1 rounded-xl">
              {[
                { id: 'am', label: '上午', sub: '9:00-12:00' },
                { id: 'pm', label: '下午', sub: '14:00-18:00' },
                { id: 'all', label: '全天', sub: '' }
              ].map(slot => (
                <button
                  key={slot.id}
                  onClick={() => setForm(prev => ({ ...prev, timeSlot: slot.id }))}
                  className={`flex-1 py-2 flex flex-col items-center justify-center rounded-lg text-sm transition-colors ${form.timeSlot === slot.id ? 'bg-white text-primary-600 font-bold shadow-sm' : 'text-gray-600 font-medium'}`}
                >
                  <span>{slot.label}</span>
                  {slot.sub && <span className="text-[10px] font-normal opacity-70 mt-0.5">{slot.sub}</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Purpose */}
          <div className="space-y-2">
            <label className="block text-[13px] font-bold text-gray-700">拜访目的 <span className="text-gray-400 font-normal ml-1">(可多选)</span></label>
            <div className="flex flex-wrap gap-2">
              {['业务运营', '客情维护', '业务赋能'].map(p => {
                const isSelected = form.purpose.includes(p);
                return (
                  <button
                    key={p}
                    onClick={() => {
                      if (isSelected) {
                        setForm(prev => ({ ...prev, purpose: prev.purpose.filter(item => item !== p) }));
                      } else {
                        setForm(prev => ({ ...prev, purpose: [...prev.purpose, p] }));
                      }
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isSelected ? 'bg-primary-50 text-primary-600 border border-primary-200' : 'bg-gray-50 text-gray-600 border border-gray-200'
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Note */}
          <div className="space-y-2">
            <label className="block text-[13px] font-bold text-gray-700">备注</label>
            <textarea
              placeholder="补充说明（选填）"
              className="w-full p-4 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none resize-none h-24"
              value={form.note}
              onChange={(e) => setForm(prev => ({ ...prev, note: e.target.value }))}
            />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 pb-6 flex space-x-3 z-10 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <button
          onClick={() => handleSave()}
          className="flex-1 py-3.5 bg-gray-100 text-gray-700 rounded-xl font-bold text-[14px]"
        >
          保存计划
        </button>
        <button
          onClick={() => handleSave()}
          className="flex-[2] py-3.5 bg-secondary-600 text-white rounded-xl font-bold text-[14px] shadow-lg shadow-secondary-200"
        >
          保存并生成 AI 建议
        </button>
      </div>

      {/* Add Doctor Sheet */}
      <BottomSheet isOpen={showAddDoctor} onClose={() => setShowAddDoctor(false)} title="新增联系人">
         <div className="-mx-4 -mb-12 flex flex-col h-[75vh] relative">
            <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
               <div>
                 <label className="text-[13px] font-bold text-gray-500 mb-1.5 block">联系人姓名 <span className="text-red-500">*</span></label>
                 <input 
                   type="text" placeholder="输入姓名，自动匹配行业库..." 
                   className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-primary-500" 
                   value={newDocForm.name}
                   onChange={e => {
                     setNewDocForm(prev => ({...prev, name: e.target.value}));
                     if(e.target.value === '赵四') {
                       // simulate match
                       setNewDocForm(prev => ({...prev, title: '采购经理', hospital: '广东九州通', department: '采购部'}));
                     }
                   }}
                 />
                 {newDocForm.name === '赵四' && <div className="text-xs text-green-600 mt-1.5 flex items-center bg-green-50 px-2 py-1 rounded inline-flex"><CheckCircle2 size={12} className="mr-1"/> 已关联行业库</div>}
                 {newDocForm.name && newDocForm.name !== '赵四' && <div className="text-xs text-gray-500 mt-1.5 flex items-center">未在行业库中找到匹配项，将作为自定义记录保存</div>}
               </div>

               <div>
                 <label className="text-[13px] font-bold text-gray-500 mb-1.5 block">关联商业客户 <span className="text-red-500">*</span></label>
                 <select 
                   className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-primary-500 bg-white"
                   value={newDocForm.hospital}
                   onChange={e => {
                     if (e.target.value === 'ADD_NEW') {
                       setShowAddHospitalSub(true);
                     } else {
                       setNewDocForm(prev => ({...prev, hospital: e.target.value}));
                     }
                   }}
                 >
                   <option value="">请选择商业客户</option>
                   {hospitalsDb.map(h => <option key={h.id} value={h.name}>{h.name}</option>)}
                   <option value="ADD_NEW" className="text-primary-600 font-bold">+ 新增商业客户</option>
                 </select>
               </div>

               {/* Inner Add Hospital Sub-form */}
               {showAddHospitalSub && (
                 <div className="bg-primary-50 border border-primary-100 rounded-xl p-3 space-y-3">
                   <div className="flex justify-between items-center mb-1">
                     <span className="font-bold text-[13px] text-primary-900">新增商业客户</span>
                     <button onClick={() => setShowAddHospitalSub(false)} className="text-primary-400 hover:text-primary-600"><X size={16}/></button>
                   </div>
                   <div>
                     <input 
                       type="text" placeholder="输入商业客户全称自动匹配..." 
                       className="w-full border border-primary-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary-500 bg-white" 
                       value={newHospForm.name}
                       onChange={e => handleHospMatch(e.target.value)}
                     />
                     {newHospForm.isMatched ? (
                        <div className="mt-2 text-xs bg-white p-2 rounded border border-primary-100 shadow-sm">
                          <div className="font-bold text-green-700 flex items-center mb-1"><CheckCircle2 size={12} className="mr-1"/> 行业库匹配成功</div>
                          <div className="text-gray-600">等级：{newHospForm.level}</div>
                          <div className="text-gray-600 truncate">地址：{newHospForm.address}</div>
                        </div>
                     ) : newHospForm.name.length >= 2 ? (
                        <div className="mt-1.5 text-xs text-primary-700 bg-primary-100/50 px-2 py-1 rounded">未在行业库中找到匹配项，将作为自定义记录保存</div>
                     ) : null}
                   </div>
                   <button onClick={handleAddHospSubmit} className="w-full py-2 bg-primary-600 text-white rounded-lg text-[13px] font-bold shadow-sm active:bg-primary-700">确认添加商业客户</button>
                 </div>
               )}

               <div>
                 <label className="text-[13px] font-bold text-gray-500 mb-1.5 block">关联部门 <span className="text-red-500">*</span></label>
                 <select 
                   className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-primary-500 bg-white"
                   value={newDocForm.department}
                   onChange={e => {
                     if (e.target.value === 'ADD_NEW') {
                       setShowAddDeptSub(true);
                     } else {
                       setNewDocForm(prev => ({...prev, department: e.target.value}));
                     }
                   }}
                 >
                   <option value="">请选择部门</option>
                   {deptsDb.map(d => <option key={d} value={d}>{d}</option>)}
                   <option value="ADD_NEW" className="text-primary-600 font-bold">+ 自定义部门</option>
                 </select>
               </div>

               {showAddDeptSub && (
                 <div className="bg-primary-50 border border-primary-100 rounded-xl p-3 flex space-x-2">
                   <input 
                     type="text" placeholder="输入自定义部门..." 
                     className="flex-1 border border-primary-200 rounded-lg px-2 text-sm focus:ring-1 focus:ring-primary-500 bg-white" 
                     value={newDeptName}
                     onChange={e => setNewDeptName(e.target.value)}
                   />
                   <button onClick={handleAddDeptSubmit} className="px-3 py-2 bg-primary-600 text-white rounded-lg text-[13px] font-bold shadow-sm active:bg-primary-700">确定</button>
                 </div>
               )}

               <div className="flex space-x-3">
                 <div className="flex-1">
                   <label className="text-[13px] font-bold text-gray-500 mb-1.5 block">职务</label>
                   <select className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-primary-500 bg-white"
                     value={newDocForm.title} onChange={e=>setNewDocForm(prev=>({...prev, title: e.target.value}))}>
                     <option value="">请选择</option>
                     <option value="采购经理">采购经理</option>
                     <option value="销售经理">销售经理</option>
                     <option value="财务经理">财务经理</option>
                     <option value="物流经理">物流经理</option>
                     <option value="企业负责人">企业负责人</option>
                     <option value="其他">其他</option>
                   </select>
                 </div>
                 <div className="flex-1">
                   <label className="text-[13px] font-bold text-gray-500 mb-1.5 block">联系方式 <span className="text-gray-400 font-normal ml-1">(选填)</span></label>
                   <input type="tel" className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-1 focus:ring-primary-500" 
                     value={newDocForm.phone} onChange={e=>setNewDocForm(prev=>({...prev, phone: e.target.value}))} placeholder="手机号"/>
                 </div>
               </div>
            </div>
            <div className="absolute bottom-0 inset-x-0 p-4 pb-8 border-t border-gray-100 flex space-x-3 bg-white z-10 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] rounded-b-2xl">
               <button onClick={() => setShowAddDoctor(false)} className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold text-sm active:bg-gray-200">取消</button>
               <button onClick={handleAddDoctorSubmit} className="flex-[2] py-3 bg-primary-600 text-white rounded-xl font-bold text-sm shadow-md active:bg-primary-700">确认添加</button>
            </div>
         </div>
      </BottomSheet>
    </div>
  );
}
