import React from 'react';
import { Sparkles, ThumbsUp, ThumbsDown, Copy } from 'lucide-react';
import { BottomSheet } from './ui';
import { useApp } from '../store';

interface AiSuggestionSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AiSuggestionSheet({ isOpen, onClose }: AiSuggestionSheetProps) {
  const { setActiveTab, setActiveSubView, setHcpDetailVisible } = useApp();

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="AI 智能拜访建议">
      <div className="space-y-4 pb-6">
        {/* L1 Insight Summary */}
        <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 flex flex-col space-y-2 relative">
           <div className="flex justify-between items-center mb-1">
             <span className="text-xs font-bold text-gray-800">L1 访前洞察摘要</span>
             <span className="text-[10px] text-gray-500 bg-white px-2 py-0.5 rounded shadow-sm border border-gray-100">上次: 6/1 · ⭐4星</span>
           </div>
           <p className="text-xs text-gray-700 flex items-start">
             <span className="mr-1.5">🟢</span> 
             <span className="font-medium mr-1 text-gray-900">态度趋势:</span> 积极 ↗
           </p>
           <p className="text-xs text-gray-700 flex items-start">
             <span className="mr-1.5">🎯</span> 
             <span className="font-medium mr-1 text-gray-900">关注:</span> 疗效数据 / 医保 / 药物互作
           </p>
           <button 
             onClick={() => {
               onClose();
               setHcpDetailVisible(true);
             }}
             className="absolute bottom-3 right-3 text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded font-medium"
           >
             📋 完整画像
           </button>
        </div>

        <div className="bg-gradient-to-br from-secondary-50 to-white border border-secondary-200 rounded-xl p-4 relative overflow-hidden shadow-sm">
          <div className="absolute top-0 right-0 p-2 opacity-10">
            <Sparkles size={64} className="text-secondary-600" />
          </div>
          <h4 className="text-secondary-800 font-bold mb-2 flex items-center text-sm">
            <Sparkles size={16} className="mr-1" /> 本次拜访建议（核心突破点）
          </h4>
          <p className="text-sm text-secondary-900 leading-relaxed">
            张主任近期学术重点转向靶向治疗，建议本次重点传递新适应症的生存期获益数据。可结合上周发布的《临床研究指南》进行切入点。
          </p>
        </div>

        <div className="space-y-3">
          <AiSection title="📋 上次讨论要点回顾" content="上月探讨了不良反应管理，联系人对皮疹处理方案表示认同。" />
          <AiSection title="⏳ 待跟进事项" content="需提供最新的医保报销流程及患者援助项目(PAP)资料。" />
          <AiSection title="📊 联系人关键态度变化趋势" content="对核心产品认知处于早期接受阶段，处方意愿由中转强。" />
          <AiSection title="🔍 竞品动态摘要" content="竞品A近期在部门开展了2次小型部门会，强调其便利性。" />
        </div>

        <div className="flex items-center justify-between pt-4 mt-2 border-t border-gray-100">
          <div className="flex space-x-2">
            <button className="flex items-center text-xs text-gray-500 hover:text-primary-600 bg-gray-50 px-3 py-2 rounded-lg">
              <ThumbsUp size={14} className="mr-1" /> 有用
            </button>
            <button className="flex items-center text-xs text-gray-500 hover:text-red-600 bg-gray-50 px-3 py-2 rounded-lg">
              <ThumbsDown size={14} className="mr-1" /> 没用
            </button>
          </div>
          <button className="flex items-center text-xs text-primary-600 border border-primary-200 bg-primary-50 px-3 py-2 rounded-lg font-medium">
            <Copy size={14} className="mr-1" /> 复制建议
          </button>
        </div>

        <button 
          className="w-full mt-4 bg-primary-600 text-white py-3 rounded-xl font-medium cursor-pointer"
          onClick={() => {
            onClose();
            setActiveTab('visit');
            setActiveSubView('main');
          }}
        >
          开始拜访
        </button>
      </div>
    </BottomSheet>
  );
}

function AiSection({ title, content }: { title: string, content: string }) {
  return (
    <div className="bg-gray-50 rounded-lg p-3">
      <h4 className="text-sm font-semibold text-gray-800 mb-1">{title}</h4>
      <p className="text-xs text-gray-600">{content}</p>
    </div>
  );
}
