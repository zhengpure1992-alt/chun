import React, { useState, useEffect } from 'react';
import { Bell, Search, Plus, Calendar, Activity, MapPin, UserSquare2, ChevronRight, Clock, AlertCircle, Sparkles, Brain, ArrowRight, ArrowLeft, ChevronLeft, X } from 'lucide-react';
import { useApp } from '../store';
import { ProgressRing, BottomSheet } from '../components/ui';
import { AiSuggestionSheet } from '../components/AiSuggestionSheet';
import { IntelligenceDashboard } from '../components/IntelligenceDashboard';

const MOCK_HOSPITALS = [
  { name: '北京协和医院', city: '北京' },
  { name: '北京大学第一医院', city: '北京' },
  { name: '上海交通大学医学院附属瑞金医院', city: '上海' },
  { name: '复旦大学附属中山医院', city: '上海' },
  { name: '中山大学附属第一医院', city: '广州' }
];

const MOCK_PRODUCTS = ['安可达', '安维汀', '安加维', '安圣莎', '泰圣奇', '赫赛汀', '帕捷特'];

export function Home() {
  const [view, setView] = useState<'personal' | 'intelligence'>('personal');
  const [showAI, setShowAI] = useState(false);
  const [hasPlan, setHasPlan] = useState(true);
  const { setActiveTab, setActiveSubView, setHcpDetailVisible, toast } = useApp();

  // Pharmacy Committee Report States
  const [showPharmacyReport, setShowPharmacyReport] = useState(false);
  const [hospitalSearch, setHospitalSearch] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [hospitalResults, setHospitalResults] = useState<{name: string, city: string}[]>([]);
  const [hasExistingReport, setHasExistingReport] = useState(false);

  const [isFuzzyTime, setIsFuzzyTime] = useState(false);
  const [exactDate, setExactDate] = useState('');
  const [fuzzyMonth, setFuzzyMonth] = useState('7月');
  const [fuzzyPeriod, setFuzzyPeriod] = useState(''); 

  const [infoSource, setInfoSource] = useState('');
  const [reliability, setReliability] = useState(''); 

  const [productSearch, setProductSearch] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showProductDropdown, setShowProductDropdown] = useState(false);

  const [extraNotes, setExtraNotes] = useState('');
  const [formErrors, setFormErrors] = useState<{hospital?: boolean, time?: boolean, source?: boolean, reliability?: boolean}>({});

  useEffect(() => {
    if (hospitalSearch.length >= 2) {
      setHospitalResults(MOCK_HOSPITALS.filter(h => h.name.includes(hospitalSearch) || h.city.includes(hospitalSearch)));
    } else {
      setHospitalResults([]);
    }
  }, [hospitalSearch]);

  useEffect(() => {
    if (hospitalName) {
      if (hospitalName.includes('协和') || hospitalName.includes('瑞金')) {
        setHasExistingReport(true);
      } else {
        setHasExistingReport(false);
      }
    } else {
      setHasExistingReport(false);
    }
  }, [hospitalName]);

  const handlePharmacySubmit = () => {
    const errors: any = {};
    if (!hospitalName) errors.hospital = true;
    if (!isFuzzyTime && !exactDate) errors.time = true;
    if (isFuzzyTime && (!fuzzyMonth || !fuzzyPeriod)) errors.time = true;
    if (!infoSource) errors.source = true;
    if (!reliability) errors.reliability = true;
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      toast('请填写必填字段', 'error');
      return;
    }
    
    toast('情报提交成功', 'success');
    setShowPharmacyReport(false);
    setHospitalName('');
    setHospitalSearch('');
    setIsFuzzyTime(false);
    setExactDate('');
    setFuzzyMonth('7月');
    setFuzzyPeriod('');
    setInfoSource('');
    setReliability('');
    setSelectedProducts([]);
    setExtraNotes('');
    setFormErrors({});
  };

  const handleOpenReport = (name?: string) => {
    if (name && typeof name === 'string') {
      setHospitalName(name);
    } else {
      setHospitalName('');
    }
    setShowPharmacyReport(true);
  };

  return (
    <div className={`flex flex-col h-full bg-gray-100 overflow-y-auto ${view === 'intelligence' ? '' : 'pb-24'} relative`}>
      {/* Dev toggle */}
      <button 
        onClick={() => setHasPlan(!hasPlan)}
        className="absolute top-2 right-2 text-[10px] bg-white border border-gray-200 px-2 py-1 rounded z-50 text-gray-500 shadow-sm"
      >
        Toggle {hasPlan ? 'Empty' : 'Full'}
      </button>

      {/* Header */}
      <div className="bg-primary-600 text-white pt-12 pb-6 px-4 rounded-b-[24px]">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center overflow-hidden border border-white/30">
              <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-lg font-bold">李伟</h2>
              <div className="flex items-center mt-0.5">
                <span className="text-[11px] text-primary-100 bg-primary-700/50 px-2 py-0.5 rounded-full border border-primary-500/30">
                  医药代表 · 肾科事业部
                </span>
              </div>
            </div>
          </div>
          <div className="text-right flex items-center h-12">
            <div className="text-[12px] text-primary-50 font-medium bg-primary-700/40 px-2.5 py-1.5 rounded-lg border border-primary-500/30">
              9月15日 星期四
            </div>
          </div>
        </div>

        {/* View Toggle */}
        <div className="bg-white/20 p-1 rounded-lg flex mb-2 backdrop-blur-sm">
          <button 
            className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${view === 'personal' ? 'bg-white text-primary-600 shadow-sm' : 'text-white'}`}
            onClick={() => setView('personal')}
          >
            个人视图
          </button>
          <button 
            className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${view === 'intelligence' ? 'bg-white text-primary-600 shadow-sm' : 'text-white'}`}
            onClick={() => setView('intelligence')}
          >
            情报看板
          </button>
        </div>
      </div>

      {view === 'personal' && (
        <div className="px-4 py-4 space-y-4">
          {/* Quick Actions */}
          <div className="flex gap-2">
            <button 
              onClick={() => { setActiveTab('plan'); setActiveSubView('create-plan'); }}
              className="flex-1 bg-white p-2.5 flex flex-col justify-center rounded-xl shadow-sm active:scale-95 transition-transform items-center border border-gray-100"
            >
               <span className="text-xl mb-1">📋</span> 
               <span className="text-gray-800 font-bold text-xs truncate">新建拜访</span>
            </button>
            <button 
              onClick={() => { setActiveTab('visit'); setActiveSubView('follow-up'); }}
              className="flex-1 bg-white p-2.5 flex flex-col justify-center rounded-xl shadow-sm active:scale-95 transition-transform items-center border border-gray-100"
            >
               <span className="text-xl mb-1">⏰</span> 
               <span className="text-gray-800 font-bold text-xs truncate">待跟进</span>
            </button>
            <button 
              onClick={() => { setActiveSubView('my-hospitals'); }}
              className="flex-1 bg-white p-2.5 flex flex-col justify-center rounded-xl shadow-sm active:scale-95 transition-transform items-center border border-gray-100"
            >
               <span className="text-xl mb-1">🏢</span> 
               <span className="text-gray-800 font-bold text-xs truncate">我负责的商业</span>
            </button>
          </div>

          {/* Pharmacy Committee Intel Banner */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex justify-between items-center shadow-sm">
            <div className="flex items-center text-blue-800 text-[13px] font-bold">
              <span className="mr-2 text-base">📢</span> 你知道最近哪些医院有药事会吗？
            </div>
            <button
              onClick={() => handleOpenReport()}
              className="bg-white text-primary-600 border border-primary-200 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm active:bg-primary-50 transition-colors shrink-0"
            >
              📝 立即上报
            </button>
          </div>

          {/* Today Tasks */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-gray-900">今日待办</h3>
              {hasPlan && <span className="text-sm text-primary-600 font-medium">查看全部</span>}
            </div>
            
            {hasPlan ? (
              <div className="space-y-3">
                <TaskCard 
                  hospital="广东九州通" 
                  hcp="采购部 张明" 
                  time="10:00 星期一" 
                  status="🔴超期未访"
                  statusColor="bg-red-50 text-red-600 border-red-100"
                  isOverdue={true}
                  onShowAI={() => setShowAI(true)}
                />
                <TaskCard 
                  hospital="华润医药" 
                  hcp="物流部 李晓峰" 
                  time="下午 14:30" 
                  status="🟢按计划"
                  statusColor="bg-green-50 text-green-600 border-green-100"
                  onShowAI={() => setShowAI(true)}
                />
                <TaskCard 
                  hospital="国药控股" 
                  hcp="财务部 王强" 
                  time="下午 16:00" 
                  status="🟢按计划"
                  statusColor="bg-green-50 text-green-600 border-green-100"
                  isCoVisit={true}
                  onShowAI={() => setShowAI(true)}
                />
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 text-center flex flex-col items-center">
                <span className="text-4xl mb-3">📅</span>
                <p className="text-sm font-bold text-gray-800 mb-2">今日暂无拜访计划</p>
                <p className="text-xs text-gray-500 mb-4">去计划页安排拜访吧</p>
                <button 
                  onClick={() => setActiveTab('plan')}
                  className="bg-primary-600 text-white font-medium px-6 py-2 rounded-lg text-sm shadow-sm active:scale-95 transition-transform"
                >
                  去安排
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      {view === 'intelligence' && (
        <IntelligenceDashboard onReport={handleOpenReport} />
      )}
      <AiSuggestionSheet isOpen={showAI} onClose={() => setShowAI(false)} />

      {/* Pharmacy Committee Report BottomSheet */}
      <BottomSheet isOpen={showPharmacyReport} onClose={() => setShowPharmacyReport(false)} title="药事会情报上报">
        <div className="p-4 space-y-5 pb-8 h-[75vh] overflow-y-auto">
          {/* 1. Target Hospital */}
          <div>
            <label className="text-[14px] font-bold text-gray-800 flex items-center mb-1.5">
              🏥 医院名称 <span className="text-red-500 ml-1">*</span>
            </label>
            {hospitalName ? (
              <div className="flex items-center justify-between border border-primary-200 bg-primary-50 px-3 py-2.5 rounded-xl">
                <span className="text-[14px] font-bold text-primary-900">{hospitalName}</span>
                <button onClick={() => setHospitalName('')} className="text-primary-400 p-1 active:bg-primary-100 rounded-full"><X size={16} /></button>
              </div>
            ) : (
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={16} className="text-gray-400" />
                </div>
                <input 
                  type="text" 
                  value={hospitalSearch}
                  onChange={e => setHospitalSearch(e.target.value)}
                  placeholder="搜索医院名称..." 
                  className={`w-full border ${formErrors.hospital ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-300'} rounded-xl pl-9 pr-3 py-2.5 text-[14px] focus:ring-1 focus:ring-primary-500 outline-none`}
                />
                {hospitalResults.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-48 overflow-y-auto">
                    {hospitalResults.map((h, i) => (
                      <div 
                        key={i} 
                        className="px-3 py-2.5 border-b border-gray-50 active:bg-gray-100 flex justify-between items-center"
                        onClick={() => {
                          setHospitalName(h.name);
                          setHospitalSearch('');
                          setHospitalResults([]);
                          setFormErrors({...formErrors, hospital: false});
                        }}
                      >
                        <span className="font-medium text-[14px] text-gray-800">{h.name}</span>
                        <span className="text-[11px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">{h.city}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 2. Expected Time */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[14px] font-bold text-gray-800 flex items-center">
                📅 预计药事会时间 <span className="text-red-500 ml-1">*</span>
              </label>
              <button 
                onClick={() => {
                  setIsFuzzyTime(!isFuzzyTime);
                  setExactDate('');
                  setFuzzyPeriod('');
                  setFormErrors({...formErrors, time: false});
                }}
                className="text-[12px] font-medium text-primary-600 bg-primary-50 px-2 py-0.5 rounded flex items-center active:bg-primary-100 transition-colors"
              >
                {isFuzzyTime ? '精确 ▾' : '模糊 ▾'}
              </button>
            </div>
            
            <div className={`border ${formErrors.time ? 'border-red-500 ring-1 ring-red-500' : 'border-transparent'} rounded-xl`}>
              {isFuzzyTime ? (
                <div className="flex space-x-2">
                  <select 
                    value={fuzzyMonth}
                    onChange={(e) => setFuzzyMonth(e.target.value)}
                    className="flex-[1.5] border border-gray-300 rounded-xl px-3 py-2.5 text-[14px] focus:ring-1 focus:ring-primary-500 outline-none bg-white font-medium"
                  >
                    {[6, 7, 8, 9, 10, 11, 12].map(m => (
                      <option key={m} value={`${m}月`}>{m}月</option>
                    ))}
                  </select>
                  <select
                    value={fuzzyPeriod}
                    onChange={(e) => {
                      setFuzzyPeriod(e.target.value);
                      setFormErrors({...formErrors, time: false});
                    }}
                    className="flex-[2] border border-gray-300 rounded-xl px-3 py-2.5 text-[14px] focus:ring-1 focus:ring-primary-500 outline-none bg-white font-medium"
                  >
                    <option value="" disabled>请选择时间段</option>
                    <option value="月初">月初</option>
                    <option value="上旬">上旬</option>
                    <option value="中旬">中旬</option>
                    <option value="下旬">下旬</option>
                    <option value="月末">月末</option>
                  </select>
                </div>
              ) : (
                <input 
                  type="date"
                  value={exactDate}
                  onChange={e => {
                    setExactDate(e.target.value);
                    setFormErrors({...formErrors, time: false});
                  }}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-[14px] focus:ring-1 focus:ring-primary-500 outline-none bg-white font-medium"
                />
              )}
            </div>
          </div>

          {/* 3. Info Source */}
          <div>
            <label className="text-[14px] font-bold text-gray-800 flex items-center mb-2">
              📨 信息来源 <span className="text-red-500 ml-1">*</span>
            </label>
            <div className={`grid grid-cols-2 gap-2 ${formErrors.source ? 'p-1 border border-red-500 rounded-xl ring-1 ring-red-500' : ''}`}>
              {['联系人告知', '药剂科确认', '商业公司', '同行交流', '其他'].map(src => (
                <button
                  key={src}
                  onClick={() => {
                    setInfoSource(src);
                    setFormErrors({...formErrors, source: false});
                  }}
                  className={`py-2 text-[13px] font-medium rounded-lg border transition-colors ${infoSource === src ? 'bg-primary-50 border-primary-400 text-primary-700 font-bold shadow-sm' : 'bg-white border-gray-200 text-gray-600 active:bg-gray-50'}`}
                >
                  {infoSource === src && <span className="mr-1">✓</span>}
                  {src}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Reliability */}
          <div>
            <label className="text-[14px] font-bold text-gray-800 flex items-center mb-2">
              🏷️ 信息可靠度 <span className="text-red-500 ml-1">*</span>
            </label>
            <div className={`flex gap-2 ${formErrors.reliability ? 'p-1 border border-red-500 rounded-xl ring-1 ring-red-500' : ''}`}>
              {['🟢 已确认', '🟡 较可靠', '🔴 待核实'].map(rel => {
                const isSelected = reliability === rel;
                let colorClasses = 'bg-white border-gray-200 text-gray-600';
                if (isSelected) {
                  if (rel.includes('确认')) colorClasses = 'bg-green-50 border-green-300 text-green-700 font-bold';
                  else if (rel.includes('可靠')) colorClasses = 'bg-yellow-50 border-yellow-300 text-yellow-700 font-bold';
                  else colorClasses = 'bg-red-50 border-red-300 text-red-700 font-bold';
                }
                return (
                  <button
                    key={rel}
                    onClick={() => {
                      setReliability(rel);
                      setFormErrors({...formErrors, reliability: false});
                    }}
                    className={`flex-1 py-2 text-[13px] rounded-lg border transition-colors shadow-sm active:scale-[0.98] ${colorClasses}`}
                  >
                    {rel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Involved Products */}
          <div>
            <label className="text-[14px] font-bold text-gray-800 flex items-center mb-1.5">
              💊 涉及产品
            </label>
            <div className="relative">
              <div 
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 min-h-[44px] flex flex-wrap gap-1.5 items-center bg-white cursor-pointer"
                onClick={() => setShowProductDropdown(!showProductDropdown)}
              >
                {selectedProducts.length === 0 ? (
                  <span className="text-[14px] text-gray-400">请选择产品（可多选，选填）</span>
                ) : (
                  selectedProducts.map(p => (
                    <span key={p} className="text-[12px] font-medium bg-secondary-50 text-secondary-700 border border-secondary-200 px-2 py-0.5 rounded flex items-center">
                      {p}
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProducts(selectedProducts.filter(sp => sp !== p));
                        }}
                        className="ml-1 text-secondary-400 hover:text-secondary-600 focus:outline-none"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))
                )}
              </div>
              
              {showProductDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg p-2">
                  <div className="relative mb-2">
                    <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                      <Search size={14} className="text-gray-400" />
                    </div>
                    <input 
                      type="text" 
                      value={productSearch}
                      onChange={e => setProductSearch(e.target.value)}
                      placeholder="搜索产品..." 
                      className="w-full border border-gray-200 rounded-lg pl-7 pr-2 py-1.5 text-[13px] focus:ring-1 focus:ring-primary-500 outline-none bg-gray-50"
                      onClick={e => e.stopPropagation()}
                    />
                  </div>
                  <div className="max-h-40 overflow-y-auto space-y-1">
                    {MOCK_PRODUCTS.filter(p => p.includes(productSearch)).map(p => {
                      const isSelected = selectedProducts.includes(p);
                      return (
                        <div 
                          key={p} 
                          className="flex items-center px-2 py-1.5 active:bg-gray-50 rounded"
                          onClick={() => {
                            if (isSelected) {
                              setSelectedProducts(selectedProducts.filter(sp => sp !== p));
                            } else {
                              setSelectedProducts([...selectedProducts, p]);
                            }
                          }}
                        >
                          <div className={`w-4 h-4 rounded border flex items-center justify-center mr-2 ${isSelected ? 'bg-primary-500 border-primary-500 text-white' : 'border-gray-300'}`}>
                            {isSelected && <span className="text-[10px] font-bold">✓</span>}
                          </div>
                          <span className="text-[13px] text-gray-800">{p}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 6. Extra Notes */}
          <div>
            <label className="text-[14px] font-bold text-gray-800 flex items-center mb-1.5">
              📝 补充说明
            </label>
            <div className="relative">
              <textarea
                value={extraNotes}
                onChange={e => setExtraNotes(e.target.value.slice(0, 200))}
                placeholder="补充信息（选填，如联系人、竞品动态、注意事项等）"
                className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-[14px] h-24 focus:ring-1 focus:ring-primary-500 outline-none bg-white resize-none"
              ></textarea>
              <span className="absolute bottom-2 right-2 text-[11px] text-gray-400 font-medium">
                {extraNotes.length}/200
              </span>
            </div>
          </div>

          {/* Existing Report Prompt */}
          {hasExistingReport && (
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 shadow-sm flex justify-between items-center animate-in fade-in slide-in-from-bottom-2">
              <div className="flex items-center">
                <span className="text-blue-500 mr-2 mt-0.5 self-start">💡</span>
                <p className="text-[13px] text-blue-900 font-medium leading-tight">
                  该医院本月已有 2 人上报情报
                </p>
              </div>
              <button 
                className="text-[12px] font-bold text-primary-600 bg-white border border-primary-200 px-2 py-1 rounded shadow-sm shrink-0 ml-2 active:bg-primary-50"
                onClick={() => toast('查看现有情报 (演示)')}
              >
                查看
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button
            onClick={handlePharmacySubmit}
            className="w-full py-3.5 bg-primary-600 text-white rounded-xl font-bold text-[16px] shadow-sm active:bg-primary-700 transition-colors flex items-center justify-center mt-4"
          >
            <span className="mr-2">📤</span> 提 交 情 报
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}

function TaskCard({ hospital, hcp, time, status, statusColor, onShowAI, isOverdue, isCoVisit }: any) {
  const { setActiveTab, setActiveSubView } = useApp();

  return (
    <div 
      className={`p-4 rounded-xl shadow-sm border cursor-pointer active:scale-[0.98] transition-transform ${isOverdue ? 'bg-red-50/50 border-red-200 border-l-4 border-l-red-500' : 'bg-white border-gray-100'}`}
      onClick={() => {
        setActiveTab('visit');
        setActiveSubView('main');
      }}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-bold text-gray-900 leading-tight flex items-center flex-wrap gap-1">
            {hospital} · <span className="font-medium text-gray-700">{hcp}</span>
            {isCoVisit && (
              <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-1.5 py-0.5 rounded border border-indigo-100/50 flex items-center shrink-0">
                🤝 协访
              </span>
            )}
          </h4>
          <p className="text-sm text-gray-500 mt-1 flex items-center">
            <Clock size={14} className="mr-1" />
            {time}
          </p>
        </div>
        <span className={`text-xs px-2 py-1 rounded border font-medium ${statusColor}`}>
          {status}
        </span>
      </div>
      <div className="flex items-center justify-end mt-4">
        <div className="flex space-x-2">
          <button 
            onClick={(e) => { e.stopPropagation(); onShowAI(e); }}
            className="flex items-center text-sm font-medium text-secondary-600 bg-secondary-50 border border-secondary-200 px-3 py-1.5 rounded-lg hover:bg-secondary-100 transition-colors shadow-sm"
          >
            🤖 AI建议
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setActiveTab('visit');
              setActiveSubView('main');
            }}
            className="bg-secondary-600 text-white shadow-sm shadow-secondary-200 px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-secondary-700 transition-colors flex items-center"
          >
            📍 签到
          </button>
        </div>
      </div>
    </div>
  );
}
