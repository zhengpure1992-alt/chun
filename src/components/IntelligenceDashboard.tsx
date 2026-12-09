import React, { useState } from 'react';
import { Calendar, List, ChevronDown, ChevronRight, Activity, Search, X } from 'lucide-react';
import { BottomSheet } from './ui';
import { useApp } from '../store';

const MOCK_INTELLIGENCE = [
  {
    id: 1,
    hospitalName: '北京协和医院',
    exactDate: '2026-07-02',
    fuzzyDate: '',
    highestReliability: '🟢 已确认',
    reportCount: 3,
    sources: ['联系人告知', '药剂科确认', '同行交流'],
    daysDiff: 1,
    isOverdue: false,
    reports: [
      { id: 101, reporter: '李伟 · 肾科事业部 · 医药代表', time: '2026-06-28', reliability: '🟢 已确认', source: '药剂科确认', notes: '药剂科李主任口头确认，本月2号上会。' },
      { id: 102, reporter: '张强 · 肾科事业部 · 地区经理', time: '2026-06-25', reliability: '🟡 较可靠', source: '联系人告知', notes: '心内科王联系人说月初可能会开。' },
      { id: 103, reporter: '赵敏 · 肾科事业部 · 医药代表', time: '2026-06-20', reliability: '🔴 待核实', source: '同行交流', notes: '竞品代表透露的。' }
    ]
  },
  {
    id: 2,
    hospitalName: '上海华山医院',
    exactDate: '',
    fuzzyDate: '7月中旬',
    highestReliability: '🟡 较可靠',
    reportCount: 2,
    sources: ['联系人告知', '商业公司'],
    daysDiff: 15,
    isOverdue: false,
    reports: [
      { id: 201, reporter: '王五 · 影像事业部 · 医药代表', time: '2026-06-29', reliability: '🟡 较可靠', source: '联系人告知', notes: '大概中旬开。' },
      { id: 202, reporter: '李四 · 影像事业部 · 医药代表', time: '2026-06-27', reliability: '🔴 待核实', source: '商业公司', notes: '商业公司送货员听说的。' }
    ]
  },
  {
    id: 3,
    hospitalName: '广州中山医院',
    exactDate: '',
    fuzzyDate: '',
    highestReliability: '🔴 待核实',
    reportCount: 1,
    sources: ['同行交流'],
    daysDiff: null,
    isOverdue: false,
    reports: [
      { id: 301, reporter: '钱八 · 妇儿事业部 · 医药代表', time: '2026-06-30', reliability: '🔴 待核实', source: '同行交流', notes: '目前没有确切时间。' }
    ]
  }
];

const MOCK_DEPTS = [
  { name: '肾科事业部', count: 12, rate: 58 },
  { name: '影像事业部', count: 8, rate: 50 },
  { name: '妇儿事业部', count: 5, rate: 80 },
  { name: '心血管事业部', count: 3, rate: 33 }
];

const getReliabilityColor = (rel: string) => {
  if (rel.includes('确认')) return 'border-l-green-500';
  if (rel.includes('可靠')) return 'border-l-yellow-400';
  return 'border-l-red-500';
};


export function IntelligenceDashboard({ onReport }: { onReport: (hospital?: string) => void }) {
  const { toast } = useApp();
  const [viewType, setViewType] = useState<'list' | 'calendar'>('list');
  const [filterRel, setFilterRel] = useState('全部可靠度');
  const [detailItem, setDetailItem] = useState<any>(null);

  // Grouped for Calendar
  const groupedByDate = [
    { date: '7月2日（周三）', isToday: true, items: [MOCK_INTELLIGENCE[0]] },
    { date: '7月中旬', isToday: false, items: [MOCK_INTELLIGENCE[1]] }
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50 relative pb-20">
      {/* Top Stats Area */}
      <div className="bg-secondary-600 text-white px-3 py-2.5 flex justify-between items-center text-[11px] font-medium sticky top-0 z-10 shadow-sm">
        <div className="flex-1 text-center cursor-pointer active:opacity-70" onClick={() => setFilterRel('全部可靠度')}>
          <div className="opacity-80 mb-0.5">本月上报</div>
          <div className="text-[14px] font-bold">28</div>
        </div>
        <div className="w-[1px] h-6 bg-white/20 mx-1"></div>
        <div className="flex-1 text-center cursor-pointer active:opacity-70" onClick={() => setFilterRel('🟢已确认')}>
          <div className="opacity-80 mb-0.5">🟢已确认</div>
          <div className="text-[14px] font-bold">12</div>
        </div>
        <div className="w-[1px] h-6 bg-white/20 mx-1"></div>
        <div className="flex-1 text-center cursor-pointer active:opacity-70" onClick={() => setFilterRel('🟡较可靠')}>
          <div className="opacity-80 mb-0.5">🟡较可靠</div>
          <div className="text-[14px] font-bold">9</div>
        </div>
        <div className="w-[1px] h-6 bg-white/20 mx-1"></div>
        <div className="flex-1 text-center cursor-pointer active:opacity-70" onClick={() => setFilterRel('🔴待核实')}>
          <div className="opacity-80 mb-0.5">🔴待核实</div>
          <div className="text-[14px] font-bold">7</div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border-b border-gray-200 px-3 py-2 flex overflow-x-auto space-x-2 hide-scrollbar">
        {['7月', '全部事业部', '全部区域', filterRel].map((f, i) => (
          <button key={i} className="flex items-center text-[12px] bg-gray-100 text-gray-700 px-2.5 py-1.5 rounded-md whitespace-nowrap shrink-0">
            {f} <ChevronDown size={14} className="ml-1 opacity-50" />
          </button>
        ))}
      </div>

      {/* View Toggle & Sort */}
      <div className="px-4 py-2.5 flex justify-between items-center bg-gray-50">
        <div className="flex bg-white rounded-lg p-0.5 border border-gray-200 shadow-sm">
          <button 
            onClick={() => setViewType('list')} 
            className={`px-3 py-1.5 text-[12px] font-bold rounded-md flex items-center transition-colors ${viewType === 'list' ? 'bg-gray-100 text-gray-800 shadow-sm' : 'text-gray-500'}`}
          >
            📋 列表
          </button>
          <button 
            onClick={() => setViewType('calendar')} 
            className={`px-3 py-1.5 text-[12px] font-bold rounded-md flex items-center transition-colors ${viewType === 'calendar' ? 'bg-gray-100 text-gray-800 shadow-sm' : 'text-gray-500'}`}
          >
            📅 日历
          </button>
        </div>
        <div className="text-[12px] text-gray-500 font-medium flex items-center bg-white px-2 py-1 rounded border border-gray-200 shadow-sm">
          ↕ 时间排序
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 pt-2 pb-6">
        {viewType === 'list' && (
          <div className="space-y-3">
            {MOCK_INTELLIGENCE.map(item => (
              <div key={item.id} className={`bg-white rounded-xl shadow-sm p-4 border-l-4 ${getReliabilityColor(item.highestReliability)} active:bg-gray-50 transition-colors`} onClick={() => setDetailItem(item)}>
                <div className="flex justify-between items-start mb-2.5">
                  <h3 className="font-bold text-gray-900 text-[16px]">{item.hospitalName}</h3>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[11px] font-medium px-1.5 py-0.5 rounded bg-gray-100 text-gray-700">{item.highestReliability}</span>
                    <span className="text-[11px] font-medium px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100">{item.reportCount}人上报</span>
                  </div>
                </div>
                <div className="flex items-center text-[13px] text-gray-600 mb-3 font-medium">
                  <span className="mr-1.5 opacity-80">📅</span> 
                  {item.exactDate ? `预计 ${item.exactDate} 上会` : (item.fuzzyDate ? `预计 ${item.fuzzyDate} 上会` : '时间待定')}
                  {item.daysDiff !== null && (
                    <span className={`ml-2 ${item.isOverdue ? 'text-red-500' : 'text-gray-500'}`}>
                      · {item.isOverdue ? `已逾期 ${item.daysDiff} 天` : `距今${item.exactDate ? '' : '约'} ${item.daysDiff} 天`}
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                  <span className="text-[12px] text-primary-600 font-bold flex items-center bg-primary-50 px-2 py-1 rounded">查看详情 <ChevronRight size={14} className="ml-0.5"/></span>
                </div>
              </div>
            ))}
          </div>
        )}

        {viewType === 'calendar' && (
          <div className="pt-2">
            <div className="mb-5 ml-1">
              <button className="text-gray-500 text-[13px] font-bold flex items-center bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm active:bg-gray-50">
                已过期 <ChevronDown size={14} className="ml-1"/>
              </button>
            </div>
            <div className="relative border-l-[3px] border-gray-200 ml-4 space-y-8">
              {groupedByDate.map(group => (
                <div key={group.date} className="relative">
                  <div className={`absolute -left-[10px] top-0.5 w-[17px] h-[17px] rounded-full border-[3px] border-white shadow-sm ${group.isToday ? 'bg-blue-500 ring-[3px] ring-blue-100' : 'bg-gray-300'}`}></div>
                  <div className="mb-3 pl-6">
                    <span className={`text-[14px] font-bold px-2 py-1 rounded-md ${group.isToday ? 'text-blue-700 bg-blue-50' : 'text-gray-800 bg-gray-200/50'}`}>{group.date}</span>
                  </div>
                  <div className="pl-5 space-y-3">
                     {group.items.map(item => (
                        <div key={item.id} className={`bg-white rounded-xl shadow-sm p-3.5 border-l-4 ${getReliabilityColor(item.highestReliability)} active:bg-gray-50 transition-colors`} onClick={() => setDetailItem(item)}>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-gray-900 text-[15px]">{item.hospitalName}</h3>
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-700">{item.highestReliability}</span>
                          </div>
                          <div className="flex justify-end items-center mt-2">
                            <span className="text-[11px] text-gray-500 font-medium">共 {item.reportCount} 人上报 &gt;</span>
                          </div>
                        </div>
                     ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ranking Section */}
        <div className="mt-8 bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-bold text-gray-900 flex items-center text-[15px]">
              <Activity size={18} className="mr-2 text-primary-600"/> 部门贡献排行
            </h3>
            <div className="flex bg-gray-100 rounded-lg p-0.5">
               {['本月', '本季度', '年度'].map(t => (
                  <button key={t} className={`px-2.5 py-1 text-[11px] rounded-md transition-colors ${t==='本月'?'bg-white shadow-sm font-bold text-gray-800':'text-gray-500 font-medium'}`}>{t}</button>
               ))}
            </div>
          </div>
          <div className="space-y-4">
            {MOCK_DEPTS.map((dept, idx) => (
              <div key={dept.name} className="text-[13px]">
                <div className="flex justify-between mb-1.5">
                   <span className="text-gray-800 font-medium">{idx + 1}. {dept.name}</span>
                   <span className="font-bold text-gray-900">{dept.count} 条 <span className="text-gray-400 font-normal ml-1 text-[11px]">(确认率 {dept.rate}%)</span></span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                   <div className="bg-primary-500 h-full rounded-full transition-all duration-1000" style={{ width: `${Math.max(8, (dept.count / 12) * 100)}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Button */}
      <div className="absolute bottom-6 left-0 right-0 px-4 flex justify-center pointer-events-none z-20">
        <button 
          onClick={() => onReport()} 
          className="bg-primary-600 text-white shadow-[0_8px_30px_rgba(37,99,235,0.3)] rounded-full px-8 py-3.5 font-bold text-[15px] flex items-center pointer-events-auto active:scale-95 transition-transform"
        >
          <span className="mr-2 text-lg">📝</span> 立即上报
        </button>
      </div>

      {/* Detail BottomSheet */}
      <BottomSheet isOpen={!!detailItem} onClose={() => setDetailItem(null)} title="情报详情">
        {detailItem && (
          <div className="p-5 pb-8 max-h-[85vh] overflow-y-auto">
             <div className="mb-8 bg-gray-50 p-4 rounded-xl border border-gray-100">
               <h2 className="text-[18px] font-bold text-gray-900 mb-2">{detailItem.hospitalName}</h2>
               <p className="text-[13px] text-gray-600 flex items-center font-medium">
                  <span className="mr-1.5 opacity-80">📅</span> 当月药事会：{detailItem.exactDate || detailItem.fuzzyDate || '时间待定'} 
               </p>
               
               <div className="mt-4 pt-4 border-t border-gray-200">
                 <div className="flex justify-between text-[11px] text-gray-500 mb-1.5 font-bold">
                   <span>🟢 已确认 (60%)</span>
                   <span>🟡 较可靠 (30%)</span>
                   <span>🔴 待核实 (10%)</span>
                 </div>
                 <div className="flex h-2.5 rounded-full overflow-hidden bg-gray-100">
                    <div className="bg-green-500 h-full" style={{width: '60%'}}></div>
                    <div className="bg-yellow-400 h-full" style={{width: '30%'}}></div>
                    <div className="bg-red-500 h-full" style={{width: '10%'}}></div>
                 </div>
               </div>
             </div>

             <h3 className="font-bold text-[14px] text-gray-800 mb-4 px-1">上报记录 ({detailItem.reports.length})</h3>

             <div className="relative border-l-2 border-gray-200 ml-2.5 space-y-6 mb-8">
               {detailItem.reports.map((report: any) => (
                 <div key={report.id} className="relative pl-5">
                   <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white border-2 border-primary-500"></div>
                   <div className="bg-white rounded-xl p-3.5 border border-gray-200 shadow-sm">
                     <div className="flex justify-between items-start mb-1">
                       <span className="font-bold text-[14px] text-gray-900">{report.reporter.split(' · ')[0]}</span>
                       <span className="text-[11px] text-gray-400 font-medium bg-gray-50 px-2 py-0.5 rounded">{report.time}</span>
                     </div>
                     <div className="text-[11px] text-gray-500 mb-3">{report.reporter.split(' · ').slice(1).join(' · ')}</div>
                     
                     <div className="flex space-x-2 mb-3">
                       <span className="text-[11px] font-bold px-2 py-1 rounded bg-gray-50 border border-gray-200 text-gray-700">{report.reliability}</span>
                       <span className="text-[11px] font-bold px-2 py-1 rounded bg-gray-50 border border-gray-200 text-gray-700">{report.source}</span>
                     </div>
                     
                     <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                       <p className="text-[13px] text-gray-700 leading-relaxed break-words">{report.notes}</p>
                     </div>
                   </div>
                 </div>
               ))}
             </div>

             <div className="flex space-x-3 pt-2">
               <button 
                  onClick={() => {
                    const name = detailItem.hospitalName;
                    setDetailItem(null);
                    setTimeout(() => onReport(name), 100);
                  }} 
                  className="flex-[1] py-3.5 bg-primary-50 text-primary-700 border border-primary-200 rounded-xl font-bold text-[14px] shadow-sm active:bg-primary-100 transition-colors"
                >
                  📝 补充情报
               </button>
               {detailItem.highestReliability.includes('确认') && (
                 <button 
                    onClick={() => toast('已弹窗关联进院项目 (演示)')} 
                    className="flex-[1.5] py-3.5 bg-primary-600 text-white rounded-xl font-bold text-[14px] shadow-sm active:bg-primary-700 transition-colors"
                  >
                    🔗 关联进院项目
                 </button>
               )}
             </div>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
