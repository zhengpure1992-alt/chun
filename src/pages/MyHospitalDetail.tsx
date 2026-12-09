import React, { useState } from 'react';
import { useApp } from '../store';
import { ChevronLeft, MapPin, Search, ChevronDown, Sparkles, Star, Copy } from 'lucide-react';
import { HcpDetailSheet } from '../components/HcpDetailSheet';
import { BottomSheet } from '../components/ui';

const mockHcps = [
  {
    id: 1,
    name: '张明',
    title: '主任医师',
    dept: '心内科',
    tier: 'A级',
    attitude: '积极',
    lastVisit: '6月1日（16天前）',
    effectiveness: '4.2',
    monthVisits: 3,
    tags: ['数据驱动型', '高响应', 'KOL意见领袖']
  },
  {
    id: 2,
    name: '王建国',
    title: '副主任医师',
    dept: '心内科',
    tier: 'A级',
    attitude: '中性',
    lastVisit: '5月10日（38天前）',
    effectiveness: '3.5',
    monthVisits: 1,
    tags: ['需多次触达', '药事会成员']
  }
];

export function MyHospitalDetail() {
  const { setActiveSubView, setHcpDetailVisible, toast } = useApp();
  const [activeTab, setActiveTabLocal] = useState<'hcp'|'access'>('hcp');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionSheetHcp, setActionSheetHcp] = useState<number | null>(null);

  return (
    <div className="flex flex-col h-[100dvh] bg-gray-50 absolute inset-0 z-30">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center shrink-0">
        <button 
          onClick={() => setActiveSubView('my-hospitals')}
          className="mr-3 p-1 rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft size={24} className="text-gray-700" />
        </button>
        <h2 className="text-lg font-bold text-gray-900 flex-1 truncate">北京协和商业客户</h2>
      </div>

      {/* Hospital Summary Card */}
      <div className="bg-white p-4 border-b border-gray-200 shrink-0 shadow-sm z-10 relative">
        <div className="flex items-center mb-2">
           <h3 className="font-bold text-gray-900 text-lg mr-2">🏥 北京协和商业客户</h3>
           <span className="text-[10px] text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded font-medium border border-gray-200">三甲 · A级商业客户</span>
        </div>
        <p className="text-xs text-gray-500 mb-3 flex items-center">
          <MapPin size={12} className="mr-1" /> 北京市东城区东单北大街53号
        </p>
        <div className="text-xs text-gray-700 bg-primary-50/50 p-2 rounded border border-primary-50 mb-3 flex items-start">
          <span className="mr-1">💊</span> <span className="text-gray-500 mr-1">关联产品：</span>某产品A / 某产品B
        </div>
        
        <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
          <span className="font-medium text-gray-800">📊 本月拜访 5 次 | 覆盖 8 位 联系人 | 平均评分 ⭐4.2</span>
        </div>
        <div className="flex space-x-3 text-xs bg-red-50/50 p-2 rounded">
           <span className="text-orange-700 font-medium">⚠️ 沉默预警 2 人</span>
           <span className="text-red-700 font-medium text-red-600">🔴 进院超期 1 项</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white px-2 border-b border-gray-200 shrink-0 sticky top-0 z-10">
        <button 
          onClick={() => setActiveTabLocal('hcp')}
          className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'hcp' ? 'text-primary-600 border-primary-600' : 'text-gray-500 border-transparent'}`}
        >
          👨‍⚕️ 联系人列表 <span className="text-xs font-normal text-gray-400">15人</span>
        </button>
        <button 
          onClick={() => setActiveTabLocal('access')}
          className={`flex-1 py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'access' ? 'text-primary-600 border-primary-600' : 'text-gray-500 border-transparent'}`}
        >
          📋 进院项目 <span className="text-xs font-normal text-gray-400">3项</span>
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'hcp' && (
          <div className="p-4 space-y-4">
             {/* Search and Filters */}
             <div>
               <div className="relative mb-3">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                   <Search size={18} className="text-gray-400" />
                 </div>
                 <input
                   type="text"
                   className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm shadow-sm"
                   placeholder="按 联系人 姓名 / 部门搜索"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                 />
               </div>
               <div className="flex items-center justify-between mb-2">
                 <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 scrollbar-hide flex-1">
                   {['全部', '心内科', '肿瘤科', '药剂科'].map((tag, idx) => (
                     <button
                       key={idx}
                       className={`snap-center shrink-0 px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors border ${
                         idx === 0 
                           ? 'bg-gray-800 text-white border-gray-800' 
                           : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                       }`}
                     >
                       {tag}
                     </button>
                   ))}
                 </div>
                 <div className="flex items-center text-xs text-gray-600 ml-2 whitespace-nowrap bg-white border border-gray-200 px-2 py-1 rounded shadow-sm">
                   A级优先 <ChevronDown size={14} className="ml-1" />
                 </div>
               </div>
             </div>

             {/* 联系人 List */}
             <div className="space-y-3 pb-24">
               {mockHcps.map(hcp => (
                 <div 
                   key={hcp.id} 
                   className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden cursor-pointer active:scale-[0.98] transition-transform" 
                   onClick={() => setHcpDetailVisible(true)}
                   onContextMenu={(e) => {
                     e.preventDefault();
                     setActionSheetHcp(hcp.id);
                   }}
                 >
                   <div className="p-4">
                     <div className="flex justify-between items-start mb-3">
                       <div className="flex items-center">
                         <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold text-base mr-3">
                           {hcp.name.charAt(0)}
                         </div>
                         <div>
                           <h4 className="font-bold text-gray-900 text-sm">{hcp.name} · <span className="text-gray-600 font-normal">{hcp.title}</span></h4>
                           <span className="text-[10px] mt-1 inline-block bg-red-100 text-red-700 border border-red-200 px-1.5 py-0.5 rounded font-medium">🅰️ {hcp.tier} · {hcp.dept}</span>
                         </div>
                       </div>
                     </div>
                     
                     <div className="bg-gray-50 rounded-lg p-2 text-xs space-y-1.5 mb-3 border border-gray-100">
                        <div className="flex justify-between">
                          <span className="text-gray-700">🟢 积极 ↗</span>
                          <span className="text-gray-500">上次拜访：{hcp.lastVisit}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-700">⭐ 成效自评 {hcp.effectiveness}</span>
                          <span className="text-gray-500">本月拜访 {hcp.monthVisits} 次</span>
                        </div>
                     </div>

                     <div className="flex flex-wrap gap-1 mb-4">
                       {hcp.tags.map((tag, i) => (
                         <span key={i} className="text-[10px] bg-gray-100 text-gray-600 border border-gray-200 px-1.5 py-0.5 rounded shadow-sm">🏷️ {tag}</span>
                       ))}
                     </div>

                     <div className="flex space-x-2">
                       <button 
                         onClick={(e) => { e.stopPropagation(); setHcpDetailVisible(true); }}
                         className="flex-1 py-1.5 border border-gray-200 bg-white rounded-lg text-xs font-medium text-gray-700 flex justify-center items-center active:bg-gray-50 shadow-sm"
                       >
                         📋 完整画像
                       </button>
                       <button 
                         onClick={(e) => { 
                           e.stopPropagation(); 
                           // Navigate to history explicitly (in real app)
                           toast('跳转查看该 联系人 拜访记录'); 
                         }}
                         className="flex-1 py-1.5 border border-gray-200 bg-white rounded-lg text-xs font-medium text-gray-700 flex justify-center items-center active:bg-gray-50 shadow-sm"
                       >
                         📑 拜访记录
                       </button>
                       <button 
                         onClick={(e) => { 
                           e.stopPropagation(); 
                           // Navigate to plan explicitly (in real app)
                           toast('跳转新建拜访并预填该 联系人'); 
                         }}
                         className="flex-1 py-1.5 border border-primary-600 bg-primary-600 rounded-lg text-xs font-bold text-white flex justify-center items-center active:bg-primary-700 shadow-sm"
                       >
                         🎯 计划拜访
                       </button>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}

        {activeTab === 'access' && (
          <div className="p-4 flex flex-col items-center justify-center text-center h-64 text-gray-500">
             <span className="text-4xl mb-4">📋</span>
             <p className="font-bold text-gray-800 mb-2">此处复用进院项目详情图表</p>
             <p className="text-xs">该院已有 3 项关联进院项目</p>
          </div>
        )}
      </div>

      {actionSheetHcp && (
        <BottomSheet
          isOpen={true}
          onClose={() => setActionSheetHcp(null)}
          title="联系人 操作"
        >
          <div className="space-y-2 pb-6">
            <button 
              className="w-full flex items-center p-3 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-800 active:bg-gray-50"
              onClick={() => {
                toast('⭐ 已设为重点 联系人');
                setActionSheetHcp(null);
              }}
            >
              <div className="w-10 h-10 rounded-lg bg-yellow-50 text-yellow-600 flex items-center justify-center mr-3">
                <Star size={20} />
              </div>
              <span className="font-medium">设为重点 联系人</span>
            </button>
            <button 
              className="w-full flex items-center p-3 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-800 active:bg-gray-50"
              onClick={() => {
                toast('📋 正在复制信息...');
                setActionSheetHcp(null);
              }}
            >
              <div className="w-10 h-10 rounded-lg bg-gray-100 text-gray-700 flex items-center justify-center mr-3">
                <Copy size={20} />
              </div>
              <span className="font-medium">复制 联系人 信息</span>
            </button>
          </div>
        </BottomSheet>
      )}
    </div>
  );
}
