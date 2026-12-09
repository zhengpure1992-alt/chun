import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Mic, PlusCircle, Trash2, CheckCircle2, ChevronDown, X, AlertCircle } from 'lucide-react';
import { useApp } from '../store';
import { BottomSheet, Modal } from '../components/ui';

// Shared Star Rating Component
const StarRating = ({ label, value, onChange, required = false }: { label: string, value: number, onChange: (v: number) => void, required?: boolean }) => (
  <div className="flex items-center justify-between py-1">
    <span className="text-[13px] text-gray-700 font-medium">{label}{required && <span className="text-red-500 ml-1">*</span>}</span>
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button key={star} onClick={() => onChange(star)} className={`text-xl ${star <= value ? 'text-yellow-400' : 'text-gray-200'}`}>
          ★
        </button>
      ))}
    </div>
  </div>
);

type FollowUpItem = {
  id: string; action: string; result: string; reason: string; notes: string;
};
type CompetitorItem = {
  id: string; name: string; advantage: string; disadvantage: string; marketShare: string; promotion: string;
};
type TodoItem = {
  id: string; content: string; linkedVisit: string; linkedContact: string; dueDate: string; status: string;
};

export function VisitFormView() {
  const { setActiveSubView, setActiveTab, toast, aiPrefilled, setHcpDetailVisible } = useApp();

  const FOLLOW_UP_DICT = {
    '业务运营': ['发货合同沟通', '物流对接', '破损处理', '滞销处理', '近效期处理', '不良反应处理', '应急事件处理', '危机事件处理', '对账核对', '核销票折/返利', '回款催收', '价格沟通', '补差谈判', '扫码管理', '数据直连异常沟通', '流向核查', '配送率考核处理'],
    '客情维护': ['日常拜访', '关系维护', '竞品调研', '商业动态收集', '高层维护'],
    '业务赋能': ['新品准入', '集采勾标', '解限沟通', '对接会协同']
  };

  const [followUps, setFollowUps] = useState<FollowUpItem[]>([{ id: '1', action: '', result: '', reason: '', notes: '' }]);
  const [competitors, setCompetitors] = useState<CompetitorItem[]>([]);
  const [showCompSheet, setShowCompSheet] = useState(false);
  const [compForm, setCompForm] = useState<CompetitorItem>({ id: '', name: '', advantage: '', disadvantage: '', marketShare: '', promotion: '' });

  const [isCoVisit, setIsCoVisit] = useState(true); // mocked
  const [coVisitPrepScore, setCoVisitPrepScore] = useState(0);
  const [coVisitCommScore, setCoVisitCommScore] = useState(0);
  const [coVisitKnowScore, setCoVisitKnowScore] = useState(0);
  const [coVisitImprovement, setCoVisitImprovement] = useState('');

  const [todos, setTodos] = useState<TodoItem[]>([{ id: '1', content: '', linkedVisit: '2026-08-21 广东九州通拜访', linkedContact: '张明', dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0], status: '待办' }]);

  const [isOutOfRange] = useState(true);
  const [outOfRangeReason] = useState('在周边仓库碰面');

  const [showActionSheet, setShowActionSheet] = useState(false);
  const [editingActionIndex, setEditingActionIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('业务运营');

  const [showSensitiveBanner, setShowSensitiveBanner] = useState(false);
  const [showLowSensConfirm, setShowLowSensConfirm] = useState(false);
  const [sensitiveWordsFound, setSensitiveWordsFound] = useState<{category: string, level: string, count: number, words: string[]}[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    if (aiPrefilled) {
      setFollowUps([{ id: '1', action: '业务运营 / 回款催收', result: '未完成', reason: '财务不在', notes: '核对完本月进销存，提醒下月需补货' }]);
      setCompetitors([{ id: '1', name: '某竞品A', advantage: '价格低', disadvantage: '配送慢', marketShare: '20%', promotion: '近期加大了返利' }]);
      setTodos([{ id: '1', content: '跟进破损货品赔付流程', linkedVisit: '2026-08-21 广东九州通拜访', linkedContact: '张明', dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0], status: '待办' }]);
    }
  }, [aiPrefilled]);

  const handleAddFollowUp = () => setFollowUps([...followUps, { id: Math.random().toString(), action: '', result: '', reason: '', notes: '' }]);
  const handleRemoveFollowUp = (id: string) => setFollowUps(followUps.filter(f => f.id !== id));
  
  const handleAddTodo = () => setTodos([...todos, { id: Math.random().toString(), content: '', linkedVisit: '2026-08-21 广东九州通拜访', linkedContact: '张明', dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0], status: '待办' }]);
  const handleRemoveTodo = (id: string) => setTodos(todos.filter(t => t.id !== id));

  const handleSaveCompetitor = (addMore = false) => {
    if (!compForm.name) { toast('请填写竞品名称'); return; }
    setCompetitors([...competitors, { ...compForm, id: Math.random().toString() }]);
    setCompForm({ id: '', name: '', advantage: '', disadvantage: '', marketShare: '', promotion: '' });
    if (!addMore) setShowCompSheet(false);
  };

  const handleValidationAndSubmit = (isDraft = false) => {
    if (!isDraft) {
      if (todos.length === 0 || todos.some(t => !t.content.trim())) {
         toast('提交时必须至少包含1条有效的待跟进事项');
         return;
      }
      if (isCoVisit) {
        if (!coVisitPrepScore || !coVisitCommScore || !coVisitKnowScore || coVisitImprovement.length < 10) {
           toast('协访必须完成评分，且改进建议至少10字');
           return;
        }
      }
    }
    
    if(!isDraft) {
      setIsScanning(true);
      setTimeout(() => {
        setIsScanning(false);
        const allText = JSON.stringify(followUps) + JSON.stringify(competitors) + coVisitImprovement + JSON.stringify(todos);
        const found: {category: string, level: string, count: number, words: string[]}[] = [];
        let hasHigh = false;
        
        if (allText.includes('回扣') || allText.includes('打款')) {
           found.push({ category: '合规红线违规', level: 'high', count: 1, words: ['回扣', '打款'] });
           hasHigh = true;
        }
        if (allText.includes('打压') || allText.includes('最差') || allText.includes('垃圾')) {
           found.push({ category: '竞品贬损', level: 'low', count: 1, words: ['打压', '最差', '垃圾'] });
        }
        
        if (found.length > 0) {
           setSensitiveWordsFound(found);
           if (hasHigh) {
              setShowSensitiveBanner(true);
           } else {
              setShowLowSensConfirm(true);
           }
        } else {
           confirmSubmit();
        }
      }, 600);
    } else {
      toast('草稿保存成功', 'success');
      setActiveSubView('checkout');
    }
  };

  const confirmSubmit = () => {
    toast('拜访记录提交成功', 'success');
    setActiveSubView('checkout');
  };

  return (
    <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25 }} className="absolute inset-0 bg-gray-50 flex flex-col z-20">
      {/* Top Bar fused with Contact Summary */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 pt-10 pb-2">
         <div className="flex justify-between items-start px-4">
            <button onClick={() => { setActiveTab('home'); setActiveSubView('main'); }} className="p-1 -ml-1 text-gray-600">
               <ChevronLeft size={28} />
            </button>
            <div className="flex-1 px-2 flex flex-col pt-1">
               <div className="flex items-center space-x-2">
                 <div className="w-6 h-6 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0">张</div>
                 <span className="font-bold text-gray-900 text-base leading-none">张明</span>
                 <span className="text-[10px] text-blue-700 bg-blue-50 px-1 py-0.5 rounded border border-blue-100 leading-none shrink-0">一级商业</span>
               </div>
               <div className="text-[12px] text-gray-500 mt-1.5 flex items-center justify-between">
                 <span className="truncate">广东九州通 · 采购部</span>
                 <span className="text-gray-400 shrink-0 ml-2">2026-08-21 09:00</span>
               </div>
               <div className="text-[12px] text-gray-500 mt-1">
                 拜访时长 <span className="font-mono text-gray-700">32</span> 分钟 <span className="text-gray-400 ml-1">(计时中)</span>
               </div>
            </div>
            <button onClick={() => setActiveSubView('voice-input')} className="flex items-center space-x-1 bg-primary-600 hover:bg-primary-700 text-white px-2.5 py-1.5 rounded-full text-xs font-bold shadow-sm transition-colors shrink-0">
               <Mic size={14} /><span>语音录入</span>
            </button>
         </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <div className="px-3 py-3 space-y-3">

          {/* Out of range explanation */}
          {isOutOfRange && (
             <div className="bg-orange-50 border border-orange-200 rounded-lg p-2.5 flex items-start text-orange-800">
                <AlertCircle size={14} className="mt-0.5 mr-1.5 shrink-0" />
                <div className="text-[12px]">
                   <span className="font-bold">范围外打卡说明：</span>{outOfRangeReason}
                </div>
             </div>
          )}

          {/* 1. 跟进事项子表单 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
             <div className="bg-gray-50 px-3 py-2 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-[14px] font-bold text-gray-900 flex items-center">
                  <span className="w-1 h-3 bg-primary-500 rounded-full mr-2"></span>跟进事项 <span className="text-red-500 ml-1">*</span>
                </h3>
                <span className="text-[11px] text-gray-500">已填 {followUps.filter(f => f.action).length} 项</span>
             </div>
             <div className="p-3 space-y-3">
               {followUps.map((f, i) => (
                  <div key={f.id} className="border border-gray-100 bg-gray-50/50 rounded-lg p-2.5 relative">
                     {followUps.length > 1 && (
                        <button onClick={() => handleRemoveFollowUp(f.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                           <X size={14} />
                        </button>
                     )}
                     <div className="space-y-2.5 pr-6">
                        <div>
                           <label className="text-[12px] font-medium text-gray-500 mb-1 block">事项内容</label>
                           <div onClick={() => { setEditingActionIndex(i); setSelectedCategory('业务运营'); setShowActionSheet(true); }} className={`w-full border border-gray-300 rounded px-2 py-1.5 text-[13px] bg-white flex items-center justify-between cursor-pointer ${!f.action ? 'text-gray-400' : 'text-gray-800'}`}>
                              <span>{f.action || '请选择拜访类型与事项...'}</span>
                              <ChevronDown size={14} className="text-gray-400" />
                           </div>
                        </div>
                        <div>
                           <label className="text-[12px] font-medium text-gray-500 mb-1 block">处理结果</label>
                           <div className="flex bg-gray-200/50 p-0.5 rounded">
                              <button onClick={() => { const v = [...followUps]; v[i].result = '已完成'; setFollowUps(v); }} className={`flex-1 py-1 text-[12px] rounded ${f.result === '已完成' ? 'bg-white text-gray-900 shadow-sm font-bold' : 'text-gray-500'}`}>已完成</button>
                              <button onClick={() => { const v = [...followUps]; v[i].result = '未完成'; setFollowUps(v); }} className={`flex-1 py-1 text-[12px] rounded ${f.result === '未完成' ? 'bg-white text-gray-900 shadow-sm font-bold' : 'text-gray-500'}`}>未完成</button>
                           </div>
                        </div>
                        {f.result === '未完成' && (
                           <div>
                              <label className="text-[12px] font-medium text-gray-500 mb-1 block">未完成原因 <span className="text-red-500">*</span></label>
                              <input type="text" value={f.reason} onChange={e => { const v = [...followUps]; v[i].reason = e.target.value; setFollowUps(v); }} placeholder="请简述原因" className="w-full border border-gray-300 rounded px-2 py-1.5 text-[13px] focus:ring-1 focus:ring-primary-500" />
                           </div>
                        )}
                        <div>
                           <label className="text-[12px] font-medium text-gray-500 mb-1 block">补充说明</label>
                           <textarea value={f.notes} onChange={e => { const v = [...followUps]; v[i].notes = e.target.value; setFollowUps(v); }} rows={2} placeholder="选填..." className="w-full border border-gray-300 rounded px-2 py-1.5 text-[13px] focus:ring-1 focus:ring-primary-500"></textarea>
                        </div>
                     </div>
                  </div>
               ))}
               <button onClick={handleAddFollowUp} className="w-full py-2 border border-dashed border-primary-300 rounded-lg text-[13px] font-bold text-primary-600 bg-primary-50 hover:bg-primary-100 flex items-center justify-center">
                 <PlusCircle size={14} className="mr-1" /> 添加跟进事项
               </button>
             </div>
          </div>

          {/* 2. 竞品信息子表单 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
             <div className="bg-gray-50 px-3 py-2 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-[14px] font-bold text-gray-900 flex items-center">
                  <span className="w-1 h-3 bg-indigo-500 rounded-full mr-2"></span>竞品信息 <span className="text-gray-400 ml-1 text-[11px]">(选填)</span>
                </h3>
                {competitors.length > 0 && <CheckCircle2 size={14} className="text-green-500" />}
             </div>
             <div className="p-3 space-y-3">
               {competitors.map((c, i) => (
                  <div key={i} className="bg-indigo-50/30 border border-indigo-100 p-2.5 rounded-lg text-[13px]">
                     <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-indigo-900">{c.name}</span>
                        <button onClick={() => setCompetitors(competitors.filter(x => x.id !== c.id))} className="text-gray-400 hover:text-red-500"><X size={14}/></button>
                     </div>
                     <div className="text-gray-600 text-[12px] space-y-0.5">
                        {c.advantage && <p><span className="text-gray-400 mr-1">优势:</span>{c.advantage}</p>}
                        {c.disadvantage && <p><span className="text-gray-400 mr-1">劣势:</span>{c.disadvantage}</p>}
                        {c.marketShare && <p><span className="text-gray-400 mr-1">份额:</span>{c.marketShare}</p>}
                     </div>
                  </div>
               ))}
               <button onClick={() => setShowCompSheet(true)} className="w-full py-2 border border-dashed border-indigo-300 rounded-lg text-[13px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 flex items-center justify-center">
                 <PlusCircle size={14} className="mr-1" /> 添加竞品信息
               </button>
             </div>
          </div>

          {/* 3. 协访信息子表单 */}
          {isCoVisit && (
             <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 px-3 py-2 border-b border-gray-200 flex items-center justify-between">
                   <h3 className="text-[14px] font-bold text-gray-900 flex items-center">
                     <span className="w-1 h-3 bg-secondary-500 rounded-full mr-2"></span>协访信息 <span className="text-red-500 ml-1">*</span>
                   </h3>
                </div>
                <div className="p-3 space-y-3">
                   <div className="border-t border-gray-100 pt-1 mt-1">
                      <h4 className="text-[13px] font-bold text-gray-800 mb-2">协访评价 (必填)</h4>
                      <StarRating label="拜访准备充分度" required={true} value={coVisitPrepScore} onChange={setCoVisitPrepScore} />
                      <StarRating label="沟通专业度" required={true} value={coVisitCommScore} onChange={setCoVisitCommScore} />
                      <StarRating label="产品知识掌握" required={true} value={coVisitKnowScore} onChange={setCoVisitKnowScore} />
                      <div className="mt-2">
                         <label className="text-[12px] font-medium text-gray-500 mb-1 block">需要改进的地方 <span className="text-red-500 ml-1">*</span> <span className="text-gray-400 font-normal">(最少10字)</span></label>
                         <textarea value={coVisitImprovement} onChange={e => setCoVisitImprovement(e.target.value)} rows={2} placeholder="请输入改进建议..." className="w-full border border-gray-300 rounded px-2 py-1.5 text-[13px] focus:ring-1 focus:ring-primary-500"></textarea>
                      </div>
                   </div>
                </div>
             </div>
          )}

          {/* 4. 待跟进事项 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
             <div className="bg-gray-50 px-3 py-2 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-[14px] font-bold text-gray-900 flex items-center">
                  <span className="w-1 h-3 bg-orange-500 rounded-full mr-2"></span>待跟进事项 <span className="text-red-500 ml-1">*</span>
                </h3>
             </div>
             <div className="p-3 space-y-3">
               {todos.map((t, i) => (
                  <div key={t.id} className="border border-orange-200 bg-orange-50/30 rounded-lg p-2.5 relative">
                     {todos.length > 1 && (
                        <button onClick={() => handleRemoveTodo(t.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500">
                           <X size={14} />
                        </button>
                     )}
                     <div className="space-y-2.5 pr-6">
                        <div>
                           <label className="text-[12px] font-medium text-gray-500 mb-1 block">事项内容 <span className="text-red-500">*</span></label>
                           <textarea value={t.content} onChange={e => { const v = [...todos]; v[i].content = e.target.value; setTodos(v); }} rows={2} placeholder="请输入待跟进内容..." className="w-full border border-orange-300 rounded px-2 py-1.5 text-[13px] focus:ring-1 focus:ring-orange-500"></textarea>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                           <div>
                              <label className="text-[12px] font-medium text-gray-500 mb-1 block">截止日期</label>
                              <input type="date" value={t.dueDate} onChange={e => { const v = [...todos]; v[i].dueDate = e.target.value; setTodos(v); }} className="w-full border border-gray-300 rounded px-2 py-1 text-[12px] focus:ring-1 focus:ring-orange-500" />
                           </div>
                           <div>
                              <label className="text-[12px] font-medium text-gray-500 mb-1 block">状态 <span className="text-red-500">*</span></label>
                              <select value={t.status} onChange={e => { const v = [...todos]; v[i].status = e.target.value; setTodos(v); }} className="w-full border border-gray-300 rounded px-2 py-1 text-[12px] focus:ring-1 focus:ring-orange-500 bg-white">
                                 <option>待办</option>
                                 <option>已完成</option>
                                 <option>已关闭</option>
                              </select>
                           </div>
                        </div>
                        <div className="text-[11px] text-gray-500 flex flex-col space-y-1 mt-1">
                           <div className="flex"><span className="w-16 shrink-0">关联联系人:</span><span className="text-gray-700">{t.linkedContact}</span></div>
                           <div className="flex"><span className="w-16 shrink-0">关联记录:</span><span className="text-gray-400 truncate">{t.linkedVisit}</span></div>
                        </div>
                     </div>
                  </div>
               ))}
               <button onClick={handleAddTodo} className="w-full py-2 border border-dashed border-orange-300 rounded-lg text-[13px] font-bold text-orange-600 bg-orange-50 hover:bg-orange-100 flex items-center justify-center">
                 <PlusCircle size={14} className="mr-1" /> 继续添加待办
               </button>
             </div>
          </div>

        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="absolute bottom-0 inset-x-0 bg-white border-t border-gray-200 p-3 pb-8 z-30 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        <div className="flex space-x-3">
          <button onClick={() => handleValidationAndSubmit(true)} className="flex-1 py-3 text-[15px] font-bold text-gray-700 bg-white border border-gray-300 rounded-xl active:bg-gray-50 transition-colors">
            暂存草稿
          </button>
          <button 
            disabled={isScanning}
            onClick={() => handleValidationAndSubmit(false)} 
            className="flex-[2] py-3 text-[15px] font-bold text-white bg-primary-600 rounded-xl shadow-sm active:bg-primary-700 transition-colors flex items-center justify-center disabled:opacity-70"
          >
            {isScanning ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> : '提交'}
          </button>
        </div>
      </div>

      {/* Competitor Sheet */}
      <BottomSheet isOpen={showCompSheet} onClose={() => setShowCompSheet(false)} title="竞品信息">
         <div className="p-4 space-y-3 pb-8 text-[13px]">
            <div>
               <label className="font-bold text-gray-700 mb-1 block">竞品名称 <span className="text-red-500">*</span></label>
               <input type="text" value={compForm.name} onChange={e => setCompForm({...compForm, name: e.target.value})} placeholder="输入或搜索竞品..." className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
               <label className="font-bold text-gray-700 mb-1 block">竞品优势 <span className="text-gray-400 font-normal">(选填)</span></label>
               <textarea value={compForm.advantage} onChange={e => setCompForm({...compForm, advantage: e.target.value})} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"></textarea>
            </div>
            <div>
               <label className="font-bold text-gray-700 mb-1 block">竞品劣势/痛点 <span className="text-gray-400 font-normal">(选填)</span></label>
               <textarea value={compForm.disadvantage} onChange={e => setCompForm({...compForm, disadvantage: e.target.value})} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"></textarea>
            </div>
            <div>
               <label className="font-bold text-gray-700 mb-1 block">竞品市场份额 <span className="text-gray-400 font-normal">(选填)</span></label>
               <input type="text" value={compForm.marketShare} onChange={e => setCompForm({...compForm, marketShare: e.target.value})} placeholder="如: 30%" className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
               <label className="font-bold text-gray-700 mb-1 block">竞品推广动态 <span className="text-gray-400 font-normal">(选填)</span></label>
               <textarea value={compForm.promotion} onChange={e => setCompForm({...compForm, promotion: e.target.value})} rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"></textarea>
            </div>
            
            <div className="flex space-x-3 pt-2">
               <button onClick={() => handleSaveCompetitor(false)} className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold text-[14px] active:bg-gray-200">
                 保存
               </button>
               <button onClick={() => handleSaveCompetitor(true)} className="flex-1 py-3 bg-primary-600 text-white rounded-xl font-bold text-[14px] active:bg-primary-700">
                 保存并继续添加
               </button>
            </div>
         </div>
      </BottomSheet>

      {/* Sensitive Word Modal */}
      <Modal isOpen={showSensitiveBanner} onClose={() => setShowSensitiveBanner(false)} title="⚠️ 存在严重合规风险">
         <div className="p-4 pt-1 pb-6 space-y-4">
            <p className="text-[13px] text-gray-600">系统检测到您填写的内容命中<span className="font-bold text-red-500 px-1">高危敏感词</span>，请返回修改后重新提交：</p>
            <div className="space-y-2">
               {sensitiveWordsFound.map((item, i) => (
                  <div key={i} className="bg-red-50 border border-red-100 p-2 rounded text-[13px]">
                     <span className="font-bold text-red-800 block mb-1">{item.category} ({item.count}次)</span>
                     <span className="text-red-600">命中词：{item.words.join(', ')}</span>
                  </div>
               ))}
            </div>
            <button onClick={() => setShowSensitiveBanner(false)} className="w-full py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-bold text-[14px] active:bg-gray-50">
               返回修改
            </button>
         </div>
      </Modal>

      {/* Low Sensitive Word Modal */}
      <Modal isOpen={showLowSensConfirm} onClose={() => setShowLowSensConfirm(false)} title="⚠️ 内容合规提醒">
         <div className="p-4 pt-1 pb-6 space-y-4">
            <p className="text-[13px] text-gray-600">内容疑似涉及以下敏感词，是否确认提交？</p>
            <div className="space-y-2">
               {sensitiveWordsFound.map((item, i) => (
                  <div key={i} className="bg-orange-50 border border-orange-100 p-2 rounded text-[13px]">
                     <span className="font-bold text-orange-800 block mb-1">{item.category} ({item.count}次)</span>
                     <span className="text-orange-600">命中词：{item.words.join(', ')}</span>
                  </div>
               ))}
            </div>
            <div className="flex space-x-3 pt-2">
               <button onClick={() => setShowLowSensConfirm(false)} className="flex-1 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-bold text-[14px] active:bg-gray-50">
                 返回修改
               </button>
               <button onClick={() => { setShowLowSensConfirm(false); confirmSubmit(); }} className="flex-1 py-3 bg-orange-500 text-white rounded-xl font-bold text-[14px] active:bg-orange-600">
                 确认提交 (留存记录)
               </button>
            </div>
         </div>
      </Modal>

      <BottomSheet isOpen={showActionSheet} onClose={() => setShowActionSheet(false)} title="选择跟进事项">
         <div className="flex h-72 border-t border-gray-100">
            <div className="w-1/3 bg-gray-50 overflow-y-auto">
               {Object.keys(FOLLOW_UP_DICT).map(cat => (
                  <div key={cat} onClick={() => setSelectedCategory(cat)} className={`p-3 text-[13px] font-medium cursor-pointer ${selectedCategory === cat ? 'bg-white text-primary-600 border-l-2 border-primary-500' : 'text-gray-600'}`}>
                     {cat}
                  </div>
               ))}
            </div>
            <div className="w-2/3 bg-white overflow-y-auto p-2">
               {FOLLOW_UP_DICT[selectedCategory as keyof typeof FOLLOW_UP_DICT]?.map(item => (
                  <div key={item} onClick={() => {
                     if (editingActionIndex !== null) {
                        const v = [...followUps];
                        v[editingActionIndex].action = `${selectedCategory} / ${item}`;
                        setFollowUps(v);
                     }
                     setShowActionSheet(false);
                  }} className="p-3 text-[13px] text-gray-800 hover:bg-gray-50 rounded-lg cursor-pointer border-b border-gray-50 last:border-none">
                     {item}
                  </div>
               ))}
            </div>
         </div>
      </BottomSheet>

    </motion.div>
  );
}
