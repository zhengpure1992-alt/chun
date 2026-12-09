import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, MoreVertical, Sparkles, AlertCircle } from 'lucide-react';
import { useApp } from '../store';
import { BottomSheet, Modal } from '../components/ui';
import { AiSuggestionSheet } from '../components/AiSuggestionSheet';
import { AiRecommendSheet } from '../components/AiRecommendSheet';

export function Plan() {
  const [filter, setFilter] = useState('全部');
  const [showAI, setShowAI] = useState(false);
  const [showAiRecommend, setShowAiRecommend] = useState(false);
  const [showCompliance, setShowCompliance] = useState(false);
  const { setActiveSubView } = useApp();
  
  const filters = ['全部', '超期未访', '即将到期', '按计划', '准入推进'];

  return (
    <div className="flex flex-col h-full bg-gray-100 relative overflow-hidden">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-4 shadow-sm z-20 sticky top-0">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">拜访计划</h2>
          <button 
            onClick={() => setShowAiRecommend(true)}
            className="flex items-center text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg active:bg-blue-100 transition-colors animate-pulse shadow-sm border border-blue-100"
          >
            🤖 AI 推荐
          </button>
        </div>

        
        {/* Summary */}
        <div className="bg-primary-50 rounded-lg p-3 flex justify-between items-center mb-4">
          <div className="text-center">
            <p className="text-xs text-primary-600">本周计划</p>
            <p className="text-lg font-bold text-primary-900">15</p>
          </div>
          <div className="w-px h-8 bg-primary-200"></div>
          <div className="text-center">
            <p className="text-xs text-primary-600">已执行</p>
            <p className="text-lg font-bold text-primary-900">12</p>
          </div>
          <div className="w-px h-8 bg-primary-200"></div>
          <div className="text-center">
            <p className="text-xs text-primary-600">完成率</p>
            <p className="text-lg font-bold text-green-600">80%</p>
          </div>
        </div>

        {/* Filters - Scrollable Row */}
        <div className="flex space-x-2 overflow-x-auto pb-1 no-scrollbar -mx-4 px-4">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filter === f ? 'bg-primary-600 text-white shadow-sm' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-32 space-y-6 z-10 relative">
        <div>
          <h3 className="text-sm font-bold text-gray-500 mb-3 flex items-center">
            <CalendarIcon size={14} className="mr-1" /> 今天 (9月15日)
          </h3>
          <div className="space-y-3">
            <PlanCard 
              hospital="广东九州通" 
              hcp="张明" 
              dept="采购部"
              level="一级商业"
              status="超期未访" 
              statusColor="bg-red-500"
              onShowAI={() => setShowAI(true)}
            />
            <PlanCard 
              hospital="华润医药" 
              hcp="李晓峰" 
              dept="物流部"
              level="二级商业"
              status="按计划" 
              statusColor="bg-green-500"
              onShowAI={() => setShowAI(true)}
            />
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-500 mb-3 flex items-center">
            <CalendarIcon size={14} className="mr-1" /> 明天 (9月16日)
          </h3>
          <div className="space-y-3">
            <PlanCard 
              hospital="上药控股" 
              hcp="王总" 
              dept="销售部"
              level="连锁"
              status="即将到期" 
              statusColor="bg-yellow-500"
              onShowAI={() => setShowAI(true)}
            />
            <PlanCard 
              hospital="国药控股" 
              hcp="李华" 
              dept="财务部"
              level="一级商业"
              status="按计划" 
              statusColor="bg-green-500"
              onShowAI={() => setShowAI(true)}
              coVisit={{ source: '王经理', type: '上级协访' }}
            />
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="absolute bottom-24 right-4 flex flex-col items-end gap-3 z-30 pointer-events-auto">
        <button 
          onClick={() => setShowCompliance(true)}
          className="bg-red-50 text-red-600 w-12 h-12 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform shrink-0"
        >
          <AlertCircle size={24} />
        </button>
        <button 
          onClick={() => setActiveSubView('create-plan')}
          className="bg-primary-600 text-white px-5 py-3 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform font-bold whitespace-nowrap shrink-0"
        >
          <span className="mr-1 text-lg leading-none">+</span> 新增拜访
        </button>
      </div>

      {/* AI Suggestion Sheet */}
      <AiSuggestionSheet isOpen={showAI} onClose={() => setShowAI(false)} />

      {/* AI Recommend Panel */}
      <AiRecommendSheet isOpen={showAiRecommend} onClose={() => setShowAiRecommend(false)} />

      {/* Compliance Warning Demo */}
      <Modal isOpen={showCompliance} onClose={() => setShowCompliance(false)} title="内容涉及违规关键词" icon={<div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-500"><AlertCircle size={24} /></div>}>
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-4">
            您的计划中包含违规高敏关键词 <span className="text-red-500 font-bold px-1">【客情维护费】</span>，无法提交系统。
          </p>
          <button 
            className="w-full bg-gray-100 text-gray-900 py-2.5 rounded-lg font-medium border border-gray-200"
            onClick={() => setShowCompliance(false)}
          >
            返回修改
          </button>
        </div>
      </Modal>

    </div>
  );
}

function PlanCard({ hospital, hcp, dept, level, statusColor, onShowAI, coVisit }: any) {
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [startX, setStartX] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!startX) return;
    const diff = startX - e.touches[0].clientX;
    if (diff > 0) {
      setSwipeOffset(Math.min(diff, 140));
    } else {
      setSwipeOffset(0);
    }
  };

  const handleTouchEnd = () => {
    if (swipeOffset > 70) {
      setSwipeOffset(140);
    } else {
      setSwipeOffset(0);
    }
    setStartX(0);
  };

  return (
    <div className="relative rounded-xl overflow-hidden bg-gray-100 mb-3 group">
      <div className="absolute inset-y-0 right-0 flex z-0">
        <button className="bg-orange-500 text-white w-[70px] flex flex-col items-center justify-center text-xs font-medium" onClick={() => setSwipeOffset(0)}>
          改期
        </button>
        <button className="bg-red-500 text-white w-[70px] flex flex-col items-center justify-center text-xs font-medium" onClick={() => setSwipeOffset(0)}>
          删除
        </button>
      </div>
      
      <div 
        className="bg-white shadow-sm p-4 relative z-10 transition-transform duration-200 ease-out h-full border border-gray-100 rounded-xl"
        style={{ transform: `translateX(-${swipeOffset}px)` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        // Also support mouse drag for testing on desktop
        onMouseDown={(e) => setStartX(e.clientX)}
        onMouseMove={(e) => {
          if (e.buttons !== 1 || !startX) return;
          const diff = startX - e.clientX;
          if (diff > 0) setSwipeOffset(Math.min(diff, 140));
          else setSwipeOffset(0);
        }}
        onMouseUp={handleTouchEnd}
        onMouseLeave={handleTouchEnd}
      >
        <div className="flex items-start">
          <div className={`mt-1.5 w-2 h-2 rounded-full mr-3 shrink-0 ${statusColor}`} />
          <div className="flex-1">
            <div className="flex justify-between items-start">
              <h4 className="font-bold text-gray-900 text-base">
                {hospital} <span className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded ml-1 font-normal">{level}</span>
              </h4>
            </div>
            <p className="text-sm text-gray-500 mt-0.5">{dept} · {hcp}</p>
            {coVisit && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <span className="text-[10px] bg-blue-50 text-blue-600 font-bold px-1.5 py-0.5 rounded flex items-center shrink-0 border border-blue-100">
                  🤝 协访
                </span>
                <span className="text-[10px] bg-gray-50 text-gray-600 px-1.5 py-0.5 rounded border border-gray-100">
                  来自: {coVisit.source}
                </span>
                <span className="text-[10px] bg-gray-50 text-gray-600 px-1.5 py-0.5 rounded border border-gray-100">
                  {coVisit.type}
                </span>
              </div>
            )}
          </div>
          <button className="text-gray-400 p-2 shrink-0 active:bg-gray-50 rounded-full">
            <MoreVertical size={18} />
          </button>
        </div>
        <div className="mt-3 flex justify-end border-t border-gray-50 pt-3">
          <button 
            onClick={onShowAI}
            className="flex items-center text-sm font-medium text-secondary-600 bg-secondary-50 px-3 py-1.5 rounded-lg active:bg-secondary-100 transition-colors"
          >
            <Sparkles size={14} className="mr-1" />
            查看 AI 建议
          </button>
        </div>
      </div>
    </div>
  );
}

