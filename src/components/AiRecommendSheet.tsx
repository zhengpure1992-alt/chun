import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar as CalendarIcon, Clock, X, ChevronRight, Check } from 'lucide-react';
import { BottomSheet } from './ui';
import { useApp } from '../store';

export function AiRecommendSheet({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('全部维度');
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const { toast, setFormContext, setActiveSubView } = useApp() as any;

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      const timer = setTimeout(() => setLoading(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleAddClick = (item: any) => {
    setFormContext({
      source: '从 AI 推荐创建',
      doctors: [item.hcp],
      hospital: item.hospital,
      department: item.dept,
      note: item.desc,
      purpose: item.dimension === '待跟进' ? '学术沟通' : '进院推进'
    });
    onClose();
    setActiveSubView('create-plan');
  };

  const handleConfirmAdd = () => {
    toast('已添加至周计划');
    setShowAddSheet(false);
  };

  const recommendations = [
    {
      id: 1,
      priority: '紧急', // 🔴
      priorityColor: 'bg-red-500',
      dimension: '进院节点',
      title: '进院阶段停滞预警',
      desc: '人民商业客户已停留"已提单"阶段 45 天（超平均 20 天），建议推进拜访',
      hospital: '人民商业客户',
      hcp: '张主任',
      dept: '药剂科',
      level: 'A',
      lastVisit: '上次拜访：5月10日 (48天前)',
    },
    {
      id: 2,
      priority: '重要', // 🟠
      priorityColor: 'bg-orange-500',
      dimension: '拜访周期',
      title: '拜访周期合规推荐',
      desc: '张主任（A 级 联系人）本月仅拜访 1 次（建议 2 次），推荐补充 1 次学术拜访',
      hospital: '北京协和商业客户',
      hcp: '张主任',
      dept: '心内科',
      level: 'A',
      lastVisit: '上次拜访：6月1日 (16天前)',
    },
    {
      id: 3,
      priority: '建议', // 🟡
      priorityColor: 'bg-yellow-500',
      dimension: '待跟进',
      title: '待跟进事项驱动',
      desc: '待跟进："张主任要求提供最新 III 期临床文献"（6 月 20 日截止），建议本周拜访递交',
      hospital: '北京协和商业客户',
      hcp: '张主任',
      dept: '心内科',
      level: 'A',
      lastVisit: '上次拜访：6月8日 (9天前)',
    },
    {
      id: 4,
      priority: '优化', // 🔵
      priorityColor: 'bg-primary-500',
      dimension: '覆盖优化',
      title: '覆盖均衡与路线优化',
      desc: '6/18 您已在协和商业客户有拜访，建议顺访同院心内科刘主任',
      hospital: '北京协和商业客户',
      hcp: '刘主任',
      dept: '心内科',
      level: 'B',
      lastVisit: '上次拜访：5月25日 (23天前)',
    }
  ];

  const filters = ['全部维度', '周期合规', '进院相关', '待跟进', '竞品', '学术', '覆盖优化'];

  return (
    <>
      <BottomSheet isOpen={isOpen} onClose={onClose} title="🤖 AI 智能推荐拜访">
        {loading ? (
          <div className="flex flex-col items-center justify-center p-12 h-64 space-y-4">
            <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
            <p className="text-gray-500 text-sm animate-pulse text-center leading-relaxed">
              正在分析您的拜访数据、<br />
              联系人 周期、进院进度...
            </p>
          </div>
        ) : (
          <div className="flex flex-col h-[75vh] bg-gray-50 -mx-4 -mb-12">
            {/* Filter */}
            <div className="bg-white px-4 py-3 border-b flex space-x-2 overflow-x-auto hide-scrollbar shrink-0">
               {filters.map(f => (
                 <button 
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${filter === f ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}
                 >
                   {f}
                 </button>
               ))}
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
              {/* Urgent */}
              <div>
                <h3 className="text-xs font-bold text-red-600 mb-2 flex items-center"><span className="w-2 h-2 rounded-full bg-red-500 mr-1.5"></span> 🔴 紧急 (1)</h3>
                {recommendations.filter(r => r.priority === '紧急').map(r => (
                  <RecommendCard key={r.id} item={r} onAdd={() => handleAddClick(r)} />
                ))}
              </div>
               {/* Important */}
               <div className="mt-4">
                <h3 className="text-xs font-bold text-orange-600 mb-2 flex items-center"><span className="w-2 h-2 rounded-full bg-orange-500 mr-1.5"></span> 🟠 重要 (1)</h3>
                {recommendations.filter(r => r.priority === '重要').map(r => (
                  <RecommendCard key={r.id} item={r} onAdd={() => handleAddClick(r)} />
                ))}
              </div>
              {/* Suggestion */}
              <div className="mt-4">
                <h3 className="text-xs font-bold text-yellow-600 mb-2 flex items-center"><span className="w-2 h-2 rounded-full bg-yellow-400 mr-1.5"></span> 🟡 建议 (1)</h3>
                {recommendations.filter(r => r.priority === '建议').map(r => (
                  <RecommendCard key={r.id} item={r} onAdd={() => handleAddClick(r)} />
                ))}
              </div>
              {/* Optimize */}
               <div className="mt-4">
                <h3 className="text-xs font-bold text-primary-600 mb-2 flex items-center"><span className="w-2 h-2 rounded-full bg-primary-500 mr-1.5"></span> 🔵 优化 (1)</h3>
                {recommendations.filter(r => r.priority === '优化').map(r => (
                  <RecommendCard key={r.id} item={r} onAdd={() => handleAddClick(r)} />
                ))}
              </div>
            </div>

            {/* Bottom Action */}
            <div className="absolute bottom-0 inset-x-0 bg-white border-t p-4 shadow-lg">
              <button className="w-full bg-primary-600 text-white rounded-xl py-3.5 font-bold text-sm shadow-md active:bg-primary-700 transition-colors flex items-center justify-center">
                <Sparkles size={16} className="mr-2" /> 一键添加全部建议 (4)
              </button>
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Add Confirmation Sheet */}
      <BottomSheet isOpen={showAddSheet} onClose={() => setShowAddSheet(false)} title="添加推荐拜访">
        {selectedItem && (
          <div className="p-4 pb-8 -mx-4 -mb-12 rounded-t-2xl bg-white">
            <div className="bg-primary-50 p-3 rounded-lg mb-4 text-sm text-primary-800">
              <span className="font-bold">推荐理由：</span>{selectedItem.desc}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5">推荐对象</label>
                <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-900 font-medium">
                  {selectedItem.hospital} · {selectedItem.dept} · {selectedItem.hcp}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5">拜访日期</label>
                <div className="flex items-center bg-gray-50 p-3 rounded-lg text-sm text-gray-900 justify-between">
                   <div className="flex items-center"><CalendarIcon size={16} className="text-gray-400 mr-2" /> 2026-06-18 (本周四)</div>
                   <ChevronRight size={16} className="text-gray-400" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5">拜访时段</label>
                <div className="flex space-x-3">
                  <button className="flex-1 py-2.5 bg-primary-50 border border-primary-200 text-primary-700 rounded-lg text-sm font-medium flex justify-center items-center">
                     上午 (9:00-12:00) <Check size={14} className="ml-1.5" />
                  </button>
                  <button className="flex-1 py-2.5 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm font-medium">
                     下午 (13:00-17:00)
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5">拜访目的 (已根据推荐理由生成)</label>
                <textarea 
                  className="w-full bg-gray-50 border border-gray-200 p-3 rounded-lg text-sm text-gray-900 outline-none focus:ring-2 focus:ring-primary-500" 
                  rows={2}
                  defaultValue={selectedItem.dimension === '待跟进' ? '递交最新 III 期临床文献' : '跟进进院进度'}
                />
              </div>
            </div>

            <div className="flex space-x-3 mt-6 pb-6">
              <button onClick={() => setShowAddSheet(false)} className="flex-1 py-3.5 bg-gray-100 text-gray-700 rounded-xl font-bold text-sm active:bg-gray-200 whitespace-nowrap">
                取消
              </button>
              <button onClick={handleConfirmAdd} className="flex-[2] flex justify-center items-center py-3.5 bg-primary-600 text-white rounded-xl font-bold text-sm shadow-md active:bg-primary-700 whitespace-nowrap">
                确认添加
              </button>
            </div>
          </div>
        )}
      </BottomSheet>
    </>
  );
}

const RecommendCard: React.FC<{ item: any; onAdd: () => void }> = ({ item, onAdd }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden flex relative mb-3">
      <div className={`w-1 shrink-0 ${item.priorityColor}`}></div>
      <div className="p-3.5 flex-1 relative">
         <div className="flex items-center mb-2">
           <span className={`text-[10px] px-1.5 py-0.5 rounded mr-2 font-medium ${
             item.priority === '紧急' ? 'bg-red-50 text-red-600' :
             item.priority === '重要' ? 'bg-orange-50 text-orange-600' :
             item.priority === '建议' ? 'bg-yellow-50 text-yellow-700' :
             'bg-primary-50 text-primary-600'
           }`}>{item.priority}</span>
           <span className="text-[10px] text-gray-500 border border-gray-200 px-1.5 py-0.5 rounded bg-gray-50">{item.dimension}</span>
         </div>
         
         <p className="text-sm font-bold text-gray-900 mb-1">
           {item.desc}
         </p>

         <div className="bg-gray-50 rounded-lg p-2.5 mt-3 mb-10">
           <div className="font-medium text-xs text-gray-900 flex items-center mb-1">
             {item.hospital} · {item.hcp} · {item.dept}
             <span className="ml-1.5 bg-gray-200 text-gray-600 text-[9px] px-1 py-0.5 rounded">{item.level}级</span>
           </div>
           <div className="text-[10px] text-gray-500">
             {item.lastVisit}
           </div>
         </div>

         <div className="absolute right-3 bottom-3 left-3 flex justify-end">
           <button 
             onClick={onAdd}
             className="bg-primary-50 text-primary-600 hover:bg-primary-100 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
           >
             + 添加
           </button>
         </div>
      </div>
    </div>
  );
}
