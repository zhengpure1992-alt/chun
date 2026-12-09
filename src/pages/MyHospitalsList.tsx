import React, { useState } from 'react';
import { useApp } from '../store';
import { ChevronLeft, Search, Filter, MapPin, Map, AlertCircle, ChevronDown, Check, Star } from 'lucide-react';
import { BottomSheet } from '../components/ui';

const mockHospitals = [
  {
    id: 1,
    name: '北京协和商业客户',
    address: '北京市东城区',
    hasWarning: true,
    warningCount: 2,
    hasOverdue: true,
    overdueCount: 1,
    hcpCount: 15,
    lastVisit: '3天前',
    level: '三甲',
    tier: 'A',
    products: ['某产品A', '某产品B']
  },
  {
    id: 2,
    name: '上海瑞金商业客户',
    address: '上海市黄浦区',
    hasWarning: false,
    warningCount: 0,
    hasOverdue: false,
    overdueCount: 0,
    hcpCount: 8,
    lastVisit: '昨天',
    level: '三甲',
    tier: 'A',
    products: ['某产品A']
  },
  {
    id: 3,
    name: '南京市第一商业客户',
    address: '江苏省南京市秦淮区',
    hasWarning: true,
    warningCount: 1,
    hasOverdue: false,
    overdueCount: 0,
    hcpCount: 5,
    lastVisit: '1周前',
    level: '三甲',
    tier: 'B',
    products: ['某产品C']
  }
];

export function MyHospitalsList() {
  const { setActiveSubView, toast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [actionSheetHospital, setActionSheetHospital] = useState<number | null>(null);
  
  // In a real app we would have many more filters
  const filterTags = ['全部', '🏥 三甲', '🏥 二甲', '🏥 一级及以下', '🟢 A级商业客户', '🟡 B级商业客户', '⚪ C级商业客户'];

  return (
    <div className="flex flex-col h-full bg-gray-50 absolute inset-0 z-30">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center shrink-0">
        <button 
          onClick={() => setActiveSubView('main')}
          className="mr-3 p-1 rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft size={24} className="text-gray-700" />
        </button>
        <h2 className="text-lg font-bold text-gray-900 flex-1">我负责的商业客户</h2>
      </div>

      {/* Search & Stats */}
      <div className="bg-white px-4 py-3 border-b border-gray-100 shrink-0">
        <div className="relative mb-3">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            className="w-full pl-9 pr-4 py-2 bg-gray-100 border-transparent rounded-lg text-sm focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-200 transition-colors"
            placeholder="按商业客户名称 / 省市区 / 等级搜索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <span>共 28 家商业客户 | 覆盖 156 位 联系人 | 本月已拜访 21 家</span>
          <div className="flex items-center text-gray-700 cursor-pointer">
            默认排序 <ChevronDown size={14} className="ml-1" />
          </div>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 -mx-4 px-4 scrollbar-hide">
          {filterTags.map((tag, idx) => (
            <button
              key={idx}
              className={`snap-center shrink-0 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors border ${
                idx === 0 
                  ? 'bg-primary-600 text-white border-primary-600' 
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
        {mockHospitals.map(hospital => (
          <div 
            key={hospital.id}
            onClick={() => setActiveSubView('my-hospital-detail')}
            onContextMenu={(e) => {
              e.preventDefault();
              setActionSheetHospital(hospital.id);
            }}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 active:scale-[0.98] transition-transform cursor-pointer relative"
          >
            <div className="flex justify-between items-start mb-2">
               <div>
                 <h3 className="font-bold text-gray-900 text-base leading-tight mb-1 flex items-center">
                   🏥 {hospital.name}
                 </h3>
                 <span className="text-xs text-gray-500 px-1.5 py-0.5 bg-gray-100 rounded mr-2 font-medium">{hospital.level} · {hospital.tier}级</span>
                 <span className="text-xs text-gray-500 flex items-center inline-flex mt-1">
                   <MapPin size={12} className="mr-0.5" /> {hospital.address}
                 </span>
               </div>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-700 mb-3 mt-3">
               <div>👨‍⚕️ <span className="font-bold">{hospital.hcpCount}</span> 位 联系人</div>
               <div className="text-gray-500">📅 最近拜访：<span className="text-gray-900">{hospital.lastVisit}</span></div>
            </div>

            <div className="bg-gray-50 rounded p-2 mb-3">
               <p className="text-[10px] text-gray-500 mb-1">关联产品：</p>
               <div className="flex flex-wrap gap-1">
                 {hospital.products.map((p, idx) => (
                   <span key={idx} className="text-xs bg-white border border-gray-200 px-1.5 py-0.5 rounded text-gray-700 shadow-sm">{p}</span>
                 ))}
               </div>
            </div>

            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
               <div className="flex space-x-3">
                 {hospital.hasWarning && (
                   <div className="flex items-center text-xs text-orange-600">
                     <AlertCircle size={14} className="mr-1" />
                     {hospital.warningCount} 位 联系人 沉默预警 &gt;30天
                   </div>
                 )}
                 {hospital.hasOverdue && (
                   <div className="flex items-center text-xs text-red-600">
                     <span className="mr-1">🔴</span>
                     {hospital.overdueCount} 项进院超期
                   </div>
                 )}
               </div>
               <span className="text-xs text-primary-600 font-medium whitespace-nowrap">查看列表 →</span>
            </div>
          </div>
        ))}

        <div className="text-center py-6 text-gray-400 text-sm">
           没有更多商业客户了
        </div>
      </div>

      {actionSheetHospital && (
        <BottomSheet
          isOpen={true}
          onClose={() => setActionSheetHospital(null)}
          title="商业客户操作"
        >
          <div className="space-y-2 pb-6">
            <button 
              className="w-full flex items-center p-3 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-800 active:bg-gray-50"
              onClick={() => {
                toast('📝 已设为常用商业客户');
                setActionSheetHospital(null);
              }}
            >
              <div className="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center mr-3">
                <Star size={20} />
              </div>
              <span className="font-medium">设为常用商业客户</span>
            </button>
            <button 
              className="w-full flex items-center p-3 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-800 active:bg-gray-50"
              onClick={() => {
                toast('📍 正在打开地图...');
                setActionSheetHospital(null);
              }}
            >
              <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mr-3">
                <Map size={20} />
              </div>
              <span className="font-medium">查看地图路线</span>
            </button>
          </div>
        </BottomSheet>
      )}
    </div>
  );
}
