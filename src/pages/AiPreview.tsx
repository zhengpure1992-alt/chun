import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, Edit2, ChevronLeft } from 'lucide-react';
import { useApp } from '../store';
import { FormSection } from '../components/FormSection';

export function AIPreviewView() {
  const { setActiveSubView, setAiPrefilled, toast } = useApp();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, []);

  const handleConfirmAll = () => {
    setAiPrefilled(true);
    toast('已应用 AI 提取内容');
    setActiveSubView('visit-form');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-gray-50 flex flex-col z-30">
      <div className="bg-white px-4 pt-12 pb-3 shadow-sm border-b shrink-0 flex items-center">
        <button onClick={() => setActiveSubView('visit-form')} className="p-2 -mr-2 text-gray-600">
          <ChevronLeft size={24} />
        </button>
        <h2 className="flex-1 text-center text-lg font-bold text-gray-900 pr-8">AI 提取结果确认</h2>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 pb-32">
        {loading ? (
           <div className="flex-1 flex flex-col items-center justify-center text-center h-[60vh]">
             <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mb-6 relative">
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 rounded-full border-4 border-primary-200 border-t-primary-600" />
               <Sparkles size={32} className="text-primary-600" />
             </div>
             <h3 className="text-lg font-bold text-gray-900 mb-2">正在提取关键信息…</h3>
             <p className="text-gray-500 text-sm max-w-[80%]">正在结合语音输入，智能提取结构化表单信息</p>
           </div>
        ) : (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-4">
            
            <FormSection title="跟进事项 (1项)" defaultOpen={true}>
              <div className="space-y-4">
                <StructuredAIPart title="跟进事项" options={['业务运营 / 回款催收', '业务运营 / 破损处理', '客情维护 / 日常拜访']} selected={['业务运营 / 回款催收']} type="radio" />
                <StructuredAIPart title="处理结果" options={['已完成', '未完成']} selected={['未完成']} type="radio" />
                <TextAIPart title="未完成原因" value="财务负责人不在办公室" confidence="high" score="95%" />
                <TextAIPart title="补充说明" value="核对完本月进销存，提醒下月需补货；另外提及对破损赔付政策有一些疑问。" confidence="medium" score="85%" />
              </div>
            </FormSection>

            <FormSection title="竞品信息 (某竞品A)" defaultOpen={true}>
              <div className="space-y-4">
                <TextAIPart title="竞品优势" value="渠道价格更低，近期加大了返利力度" confidence="medium" score="80%" />
                <TextAIPart title="竞品劣势/痛点" value="物流配送较慢，经常出现货损" confidence="high" score="90%" />
                <TextAIPart title="竞品市场份额" value="约占20%" confidence="high" score="92%" />
              </div>
            </FormSection>

            <FormSection title="待跟进事项" defaultOpen={true}>
              <div className="space-y-4">
                <TextAIPart title="事项内容" value="跟进破损货品赔付流程，并下周带最新对账单过来" confidence="high" score="98%" />
              </div>
            </FormSection>

          </motion.div>
        )}
      </div>

      {!loading && (
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 safe-bottom z-40 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
          <div className="mb-3 text-[11px] text-gray-500 bg-gray-50 p-2 rounded text-center">
            💡 本次 AI 识别了 8/8 个字段，建议重点核对中置信度字段
          </div>
          <div className="flex space-x-3 max-w-md mx-auto">
            <button className="flex-1 py-3 bg-white text-gray-700 border border-gray-300 rounded-xl font-bold text-[14px]">
              逐条核对
            </button>
            <button onClick={handleConfirmAll} className="flex-[2] py-3 bg-primary-600 text-white rounded-xl font-bold text-[14px] shadow-sm flex items-center justify-center">
              <Check size={18} className="mr-1.5" /> 一键确认全部
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function TextAIPart({ title, value, confidence, score }: any) {
  if (confidence === 'none') {
    return (
      <div className="mb-3">
        <label className="text-[12px] font-bold text-gray-500 mb-1 block">{title}</label>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-[13px] text-gray-400">未识别到</div>
      </div>
    );
  }

  const isHigh = confidence === 'high';

  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <label className="text-[12px] font-bold text-gray-500">{title}</label>
        {!isHigh && <span className="text-[10px] bg-yellow-100 text-yellow-700 font-bold px-1.5 py-0.5 rounded border border-yellow-200">置信度 {score}</span>}
      </div>
      <div className={`border rounded-lg p-2.5 text-[13px] relative pr-16 ${isHigh ? 'bg-green-50/50 border-green-200 text-green-900' : 'bg-yellow-50/50 border-yellow-300 text-yellow-900'}`}>
        {value}
        <div className="absolute right-2 top-0 bottom-0 flex flex-col justify-center">
          {isHigh ? (
            <button className="w-12 py-1 text-center bg-white border border-green-200 rounded text-[11px] text-green-700 font-bold shadow-sm active:bg-green-100">确认</button>
          ) : (
            <button className="w-12 py-1 text-center bg-white border border-yellow-300 rounded text-[11px] text-yellow-700 font-bold shadow-sm active:bg-yellow-100">修改</button>
          )}
        </div>
      </div>
    </div>
  )
}

function StructuredAIPart({ title, options, selected, type }: any) {
  return (
    <div className="mb-3">
       <div className="flex justify-between items-center mb-1">
         <label className="text-[12px] font-bold text-gray-500">{title}</label>
       </div>
       <div className="flex flex-wrap gap-1.5">
         {options.map((opt: string) => {
           const isSel = selected.includes(opt);
           return (
             <div key={opt} className={`px-2.5 py-1 rounded text-[12px] border relative flex items-center ${isSel ? 'bg-primary-50 border-primary-400 text-primary-700 font-bold pr-6' : 'bg-gray-50 border-gray-200 text-gray-500'}`}>
               {opt}
               {isSel && <span className="absolute right-1 text-[10px] text-primary-600">🤖AI</span>}
             </div>
           )
         })}
       </div>
    </div>
  )
}
