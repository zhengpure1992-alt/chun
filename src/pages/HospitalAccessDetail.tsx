import React, { useState } from 'react';
import { ChevronLeft, MapPin, Plus, User, AlertCircle, RefreshCw, ClipboardList, ListOrdered, Share, Pin, Calendar, Check, Search, Edit2, Info, ChevronRight, X, Link as LinkIcon } from 'lucide-react';
import { useApp } from '../store';
import { BottomSheet, Modal } from '../components/ui';

export function HospitalAccessDetail() {
  const { setActiveSubView, setFormContext } = useApp() as any;
  const [showUpdateSheet, setShowUpdateSheet] = useState(false);
  const [showSupportSheet, setShowSupportSheet] = useState(false);
  const [showDecisionMakerSheet, setShowDecisionMakerSheet] = useState(false);
  const [dmTab, setDmTab] = useState<'hcp' | 'manual'>('hcp');
  const [showHurdleSheet, setShowHurdleSheet] = useState(false);
  const [showExportSheet, setShowExportSheet] = useState(false);

  const stages = ['意向', '已提单', '会前沟通', '已上会', '已采购'];
  const currentStageIndex = 2; // 会前沟通


  const handleCreatePlan = () => {
    setFormContext({
      source: '从进院项目创建',
      hospital: '北京协和商业客户',
      purpose: '进院推进',
      note: '推进产品A进院事宜'
    });
    setActiveSubView('create-plan');
  };

  const handleGoToVisitHistory = () => {
    setActiveSubView('visit-history');
  };

  return (
    <div className="absolute inset-0 bg-gray-50 flex flex-col z-50 overflow-hidden">
      <div className="bg-white px-4 pt-12 pb-3 shadow-sm border-b flex items-center shrink-0">
        <button onClick={() => setActiveSubView('hospital-access')} className="p-2 -ml-2 mr-2 text-gray-600">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold text-gray-900 flex-1">进院项目详情</h2>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* Base Info */}
        <div className="bg-white p-4 shadow-sm mb-2">
          <div className="flex items-center mb-1">
            <h2 className="text-xl font-bold text-gray-900 mr-2">北京协和商业客户</h2>
            <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-medium">三甲</span>
          </div>
          <p className="text-xs text-gray-500 mb-3 flex items-center">
            <MapPin size={12} className="mr-1" /> 北京市 · 东城区
          </p>
          <div className="flex space-x-2 mb-4">
            <span className="text-[11px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-medium border border-indigo-100">嘉林·某产品A</span>
            <span className="text-[11px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-medium border border-indigo-100">嘉林·某产品B</span>
          </div>
          <div className="text-[11px] text-gray-500 flex justify-between items-center bg-gray-50 py-2 px-3 rounded-lg border border-gray-100">
            <span>创建时间: 2026-05-10</span>
            <button onClick={handleGoToVisitHistory} className="text-primary-600 font-bold flex items-center">
              已关联 12 次拜访 <ChevronRight size={14} className="ml-0.5" />
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="bg-white px-4 py-6 shadow-sm mb-2">
          <div className="flex justify-between items-center mb-6 relative">
            {/* Background Line */}
            <div className="absolute top-2.5 left-6 right-6 h-[2px] bg-gray-200 -translate-y-1/2 z-0"></div>
            {/* Active Line */}
            <div className="absolute top-2.5 left-6 h-[2px] bg-primary-600 -translate-y-1/2 z-0 transition-all duration-500" style={{ width: `calc(${(currentStageIndex / (stages.length - 1)) * 100}% - ${(currentStageIndex / (stages.length - 1)) * 3}rem)` }}></div>
            
            {stages.map((stage, i) => (
              <div key={stage} className="flex flex-col items-center z-10 w-12 group relative">
                {i < currentStageIndex ? (
                  // Completed stage
                  <div className="w-5 h-5 rounded-full border-2 border-primary-600 bg-white flex items-center justify-center mb-1.5 z-10">
                    <Check size={12} strokeWidth={3} className="text-primary-600" />
                  </div>
                ) : i === currentStageIndex ? (
                  // Current stage
                  <div className="relative w-6 h-6 mb-1 z-10 flex items-center justify-center">
                    <div className="absolute inset-0 bg-primary-600 rounded-full animate-ping opacity-20"></div>
                    <div className="w-5 h-5 bg-primary-600 rounded-full ring-4 ring-primary-100 shadow-sm relative z-10"></div>
                  </div>
                ) : (
                  // Future stage
                  <div className="w-4 h-4 rounded-full border-2 border-gray-300 bg-white mb-2 z-10"></div>
                )}
                
                <span className={`text-[10px] whitespace-nowrap mt-0.5 ${
                  i < currentStageIndex ? 'text-gray-700' :
                  i === currentStageIndex ? 'font-bold text-primary-700 text-[11px]' : 'text-gray-400'
                }`}>{stage}</span>
                {i < currentStageIndex && <span className="text-[8px] text-gray-400 mt-0.5 absolute top-10">5月{15+i}日</span>}
              </div>
            ))}
          </div>

          <div className="bg-orange-50 border border-orange-100 p-3 rounded-lg flex items-center mt-6">
            <AlertCircle size={16} className="text-orange-500 mr-2 shrink-0" />
            <div className="flex-1 text-sm">
              <span className="font-bold text-gray-900 block">当前阶段 · 已提单（已停留 23 天）</span>
              <p className="text-orange-600 text-xs mt-0.5 font-bold">⚠️ 超出平均周期 8 天</p>
            </div>
          </div>
        </div>

        {/* Decision Makers */}
        <div className="bg-white p-4 shadow-sm mb-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900 text-sm">关键决策人 (3 位)</h3>
            <button onClick={() => setShowDecisionMakerSheet(true)} className="text-primary-600 text-xs font-bold bg-primary-50 px-2 py-1 rounded">
              + 添加决策人
            </button>
          </div>
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div key={i} className="flex relative items-start border border-gray-100 p-3 rounded-xl overflow-hidden">
                {/* Swipe background hint */}
                <div className="absolute right-0 top-0 bottom-0 w-16 bg-red-500 hidden items-center justify-center text-white text-xs">
                  删除
                </div>
                
                <div className="relative z-10 w-full flex items-center bg-white transition-transform">
                  <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold text-sm mr-3 shrink-0">
                    张
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-gray-900 text-sm">张建国 <span className="text-[11px] font-normal text-gray-500 ml-1">心内科 教授</span></h4>
                      <span className="text-[10px] bg-primary-50 text-primary-600 px-1.5 py-0.5 rounded border border-primary-100 font-medium">药事会成员</span>
                    </div>
                    <div className="flex items-center text-xs text-yellow-500 mt-1.5">
                      影响力: ⭐⭐⭐⭐⭐
                    </div>
                    <div className="flex justify-between items-center mt-2.5">
                      <span className="text-[10px] text-gray-500">上次互动: 6月15日</span>
                      <button className="text-[10px] text-primary-500 underline decoration-primary-200 underline-offset-2 flex items-center">
                        <LinkIcon size={10} className="mr-0.5" /> 拜访记录
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* External DM */}
            <div className="flex relative items-start border border-gray-100 p-3 rounded-xl overflow-hidden">
              <div className="relative z-10 w-full flex items-center bg-white transition-transform">
                <div className="w-10 h-10 bg-gray-100 text-gray-500 rounded-full flex items-center justify-center font-bold mr-3 shrink-0">
                  <User size={20} />
                  <span className="absolute -bottom-1 -right-1 bg-gray-500 text-white text-[8px] px-1 rounded scale-75 border border-white">外部</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-gray-900 text-sm">李红 <span className="text-[11px] font-normal text-gray-500 ml-1">采购处 处长</span></h4>
                    <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded border border-indigo-100 font-medium">采购负责人</span>
                  </div>
                  <div className="flex items-center text-xs text-yellow-500 mt-1.5">
                    影响力: ⭐⭐⭐⭐
                  </div>
                  <div className="flex justify-between items-center mt-2.5">
                    <span className="text-[10px] text-gray-500">上次互动: 6月10日</span>
                    <button className="text-[10px] text-primary-500 underline decoration-primary-200 underline-offset-2 flex items-center">
                      <LinkIcon size={10} className="mr-0.5" /> 拜访记录
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hurdles */}
        <div className="bg-white p-4 shadow-sm mb-2">
           <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900 text-sm">关键障碍</h3>
            <button onClick={() => setShowHurdleSheet(true)} className="text-primary-600 text-[11px] font-bold border border-primary-200 rounded px-2 py-1 flex items-center">
              <Edit2 size={12} className="mr-1" />
              更新障碍
            </button>
          </div>
          <div className="border-l-4 border-red-500 bg-red-50 p-3.5 rounded-r-lg mb-2 relative">
             <p className="text-sm font-bold text-gray-900 mb-1.5">药事会排期延迟</p>
             <p className="text-xs text-gray-600 leading-relaxed mb-3">由于近期商业客户内部系统升级，原本预计本月底的药事会被推迟，具体时间待定。</p>
             <div className="text-[10px] text-gray-400 flex flex-col space-y-1">
               <span>记录时间：6月10日</span>
               <span>来源：<span className="text-primary-500 cursor-pointer">协和商业客户·李红 拜访</span></span>
             </div>
          </div>
          <div className="text-center mt-3">
            <button className="text-[11px] text-gray-500 font-medium bg-gray-50 px-3 py-1.5 rounded-full flex items-center justify-center mx-auto">
              <ChevronRight size={14} className="mr-1 rotate-90" />
              展开历史障碍 (2条)
            </button>
          </div>
        </div>

        {/* Needed Support */}
        <div className="bg-white p-4 shadow-sm mb-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900 text-sm flex items-center">需要的支持</h3>
            <button onClick={() => setShowSupportSheet(true)} className="text-primary-600 text-[11px] font-bold border border-primary-200 rounded px-2 py-1 flex items-center">
              申请支持
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
             <span className="text-[11px] bg-gray-50 text-gray-700 px-3 py-1 rounded font-medium border border-gray-200">市场部支持 <span className="text-gray-400 ml-1">x2</span></span>
             <span className="text-[11px] bg-gray-50 text-gray-700 px-3 py-1 rounded font-medium border border-gray-200">领导协访 <span className="text-gray-400 ml-1">x1</span></span>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white p-4 shadow-sm mb-2">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900 text-sm">推进记录</h3>
            <button className="text-gray-500 text-xs font-medium flex items-center">
               全部记录 <ChevronRight size={14} className="ml-0.5" />
            </button>
          </div>
          <div className="relative pl-6 space-y-6">
            <div className="absolute left-2.5 top-2 bottom-0 w-px bg-gray-200 z-0"></div>
            
            <div className="relative z-10">
              <div className="absolute -left-6 w-3 h-3 bg-primary-600 rounded-full border-2 border-white shadow-sm mt-1"></div>
              <div className="text-xs font-bold text-gray-900 mb-2">6月15日</div>
              <div className="bg-white border text-sm text-gray-700 p-3 rounded-xl shadow-sm">
                 <div className="inline-block px-2 py-1 bg-primary-50 text-primary-700 text-[10px] rounded-md mb-2 font-bold border border-primary-100">阶段变更：沟通中 → 已提单</div>
                 <p className="text-xs text-gray-700 mb-3 leading-relaxed">提交了所有的耗材审批表格，部门主任已经签字确认，目前资料在药剂科流转审批中...</p>
                 <div className="text-[10px] text-gray-400">来源：<span className="text-primary-500 cursor-pointer">协和商业客户·张主任 拜访</span></div>
              </div>
            </div>

            <div className="relative z-10">
              <div className="absolute -left-6 w-3 h-3 bg-white border-2 border-gray-300 rounded-full mt-1"></div>
               <div className="text-xs font-bold text-gray-900 mb-2">6月10日</div>
               <div className="bg-white border text-sm text-gray-700 p-3 rounded-xl shadow-sm">
                 <p className="text-xs text-red-600 font-bold mb-2 flex items-center">
                    <AlertCircle size={12} className="mr-1" /> 障碍更新：药事会排期延迟
                 </p>
                 <p className="text-xs text-gray-700 mb-3 leading-relaxed">跟进药事会时间，被告知推迟，具体排期待定。</p>
                 <div className="text-[10px] text-gray-400">来源：<span>手动更新</span></div>
               </div>
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className="bg-white p-4 shadow-sm mb-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900 text-sm">预计里程碑</h3>
          </div>
          <div className="bg-primary-50 border border-primary-100 rounded-xl p-3 mb-3">
             <h4 className="font-bold text-gray-900 text-sm mb-2">下一步：药事会上会</h4>
             <div className="flex items-center text-xs font-medium text-primary-700 bg-white px-3 py-2 rounded border border-primary-50 shadow-sm">
                <Calendar size={14} className="mr-2" />
                2026年7月2日 (15 天后)
             </div>
          </div>
          <div className="bg-red-50 border border-red-100 rounded-xl p-3 mb-3">
             <h4 className="font-bold text-gray-900 text-sm mb-2">院长审批</h4>
             <div className="flex items-center text-xs font-medium text-red-700 bg-white px-3 py-2 rounded border border-red-50 shadow-sm">
                <Calendar size={14} className="mr-2" />
                2026年5月20日 已逾期 28 天
             </div>
          </div>
          <div className="space-y-2 mt-4">
             <div className="flex items-center text-[11px] text-gray-500">
               <Check size={12} className="text-green-500 mr-1.5" />
               <span className="w-24">提交资料</span>
               <span className="text-gray-400">实际完成: 2026-06-15</span>
             </div>
             <div className="flex items-center text-[11px] text-gray-500">
               <Check size={12} className="text-green-500 mr-1.5" />
               <span className="w-24">部门提单</span>
               <span className="text-gray-400">实际完成: 2026-05-10</span>
             </div>
          </div>
        </div>

      </div>

      {/* Bottom Actions */}
      <div className="absolute bottom-0 inset-x-0 bg-white border-t p-2 pb-8 md:pb-2 flex shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
         <button onClick={() => setShowUpdateSheet(true)} className="flex-1 flex flex-col items-center justify-center py-2 text-gray-600 hover:text-primary-600 active:bg-gray-50 rounded-lg group">
           <RefreshCw size={20} className="mb-1 group-active:scale-95 transition-transform" />
           <span className="text-[10px] font-medium">快速更新</span>
         </button>
         <button onClick={handleCreatePlan} className="flex-1 flex flex-col items-center justify-center py-2 text-gray-600 hover:text-primary-600 active:bg-gray-50 rounded-lg group">
           <ClipboardList size={20} className="mb-1 group-active:scale-95 transition-transform" />
           <span className="text-[10px] font-medium">发起拜访</span>
         </button>
         <button onClick={handleGoToVisitHistory} className="flex-1 flex flex-col items-center justify-center py-2 text-gray-600 hover:text-primary-600 active:bg-gray-50 rounded-lg group">
           <ListOrdered size={20} className="mb-1 group-active:scale-95 transition-transform" />
           <span className="text-[10px] font-medium">关联拜访</span>
         </button>
         <button onClick={() => setShowExportSheet(true)} className="flex-1 flex flex-col items-center justify-center py-2 text-gray-600 hover:text-primary-600 active:bg-gray-50 rounded-lg group">
           <Share size={20} className="mb-1 group-active:scale-95 transition-transform" />
           <span className="text-[10px] font-medium">导出报告</span>
         </button>
      </div>

      <BottomSheet isOpen={showUpdateSheet} onClose={() => setShowUpdateSheet(false)} title="快速更新进度">
        <div className="p-4 flex flex-col h-[70vh]">
          <div className="flex-1 overflow-y-auto space-y-4 pb-12">
             <div>
               <label className="text-[11px] font-bold text-gray-500 mb-1 block">当前进院阶段</label>
               <div className="flex rounded border border-gray-200 overflow-hidden">
                 {['意向', '沟通中', '已提单', '已上会', '通过', '首销'].map((opt, i) => (
                   <button key={opt} className={`flex-1 py-1.5 text-[10px] font-bold ${opt==='已提单' ? 'bg-primary-600 text-white' : 'bg-gray-50 text-gray-500'} ${i > 0 && 'border-l border-gray-200'}`}>
                     {opt}
                   </button>
                 ))}
               </div>
             </div>
             <div>
               <label className="text-[11px] font-bold text-gray-500 mb-1 block">更新障碍描述</label>
               <textarea className="w-full border border-gray-300 rounded-lg p-2 text-xs h-20" placeholder="如没有新障碍可留空..."></textarea>
             </div>
             <div>
               <label className="text-[11px] font-bold text-gray-500 mb-1 block">下一里程碑预期时间</label>
               <input type="date" className="w-full border border-gray-300 rounded-lg p-2 text-sm" />
             </div>
             <div className="bg-orange-50 text-orange-600 text-[10px] p-2 rounded flex items-center border border-orange-100 mt-2">
                 <AlertCircle size={12} className="mr-1" />
                 提交后将作为「手动更新」体现在时间线中，不关联具体拜访记录。
             </div>
          </div>
          <button onClick={() => setShowUpdateSheet(false)} className="w-full mt-4 py-3.5 bg-primary-600 text-white rounded-xl font-bold text-sm shadow-md active:bg-primary-700">
            确认更新
          </button>
        </div>
      </BottomSheet>
      
      <BottomSheet isOpen={showSupportSheet} onClose={() => setShowSupportSheet(false)} title="申请支持">
        <div className="p-4 flex flex-col h-[60vh]">
            <div className="flex-1 overflow-y-auto space-y-4">
              <div>
                <label className="text-[11px] font-bold text-gray-500 mb-1 block">需要的支持 (多选)</label>
                <div className="flex flex-wrap gap-2">
                  {['市场部支持', '医学部支持', '领导协访', '学术资源', '其他'].map(opt => (
                    <button key={opt} className={`px-3 py-1.5 rounded text-xs border ${opt==='市场部支持' ? 'bg-primary-50 border-primary-200 text-primary-700 font-bold' : 'bg-white border-gray-300 text-gray-700'}`}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-gray-500 mb-1 block">申请说明</label>
                <textarea className="w-full border border-gray-300 rounded-lg p-2 text-xs h-24" placeholder="请详细说明需要协助的事项..."></textarea>
              </div>
              <div>
                <label className="text-[11px] font-bold text-gray-500 mb-1 block">期望完成时间</label>
                <input type="date" className="w-full border border-gray-300 rounded-lg p-2 text-sm" />
              </div>
            </div>
            <button onClick={() => setShowSupportSheet(false)} className="w-full mt-4 py-3.5 bg-primary-600 text-white rounded-xl font-bold text-sm shadow-md active:bg-primary-700">
              提交申请
            </button>
        </div>
      </BottomSheet>

      <BottomSheet isOpen={showDecisionMakerSheet} onClose={() => setShowDecisionMakerSheet(false)} title="添加决策人">
        <div className="flex flex-col h-[75vh]">
            <div className="flex border-b border-gray-200">
              <button 
                onClick={() => setDmTab('hcp')}
                className={`flex-1 py-3 text-sm font-bold flex items-center justify-center ${dmTab === 'hcp' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500'}`}
              >
                <Search size={16} className="mr-1.5" /> 搜索 联系人
              </button>
              <button 
                onClick={() => setDmTab('manual')}
                className={`flex-1 py-3 text-sm font-bold flex items-center justify-center ${dmTab === 'manual' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500'}`}
              >
                <Edit2 size={16} className="mr-1.5" /> 手动录入
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
               {dmTab === 'hcp' ? (
                 <>
                   <div className="relative">
                     <Search size={16} className="absolute left-3 top-3 text-gray-400" />
                     <input type="text" placeholder="搜索本院 联系人..." className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm" />
                   </div>
                   {/* Dummy search result */}
                   <div className="flex items-center p-3 border border-primary-500 bg-primary-50 rounded-lg">
                      <div className="w-8 h-8 bg-primary-200 text-primary-700 rounded-full flex items-center justify-center text-xs font-bold mr-3">高</div>
                      <div>
                        <div className="font-bold text-sm text-gray-900">高联系人 <span className="text-xs font-normal text-gray-500 ml-1">心内科 教授</span></div>
                      </div>
                   </div>
                 </>
               ) : (
                 <>
                   <div className="flex space-x-3">
                     <div className="flex-1">
                       <label className="text-[11px] font-bold text-gray-500 mb-1 block">姓名 <span className="text-red-500">*</span></label>
                       <input type="text" className="w-full border border-gray-300 rounded-lg p-2 text-sm" placeholder="如：李四" />
                     </div>
                     <div className="flex-1">
                       <label className="text-[11px] font-bold text-gray-500 mb-1 block">职务 <span className="text-red-500">*</span></label>
                       <input type="text" className="w-full border border-gray-300 rounded-lg p-2 text-sm" placeholder="如：副院长" />
                     </div>
                   </div>
                   <div className="flex space-x-3">
                     <div className="flex-1">
                       <label className="text-[11px] font-bold text-gray-500 mb-1 block">部门/部门 (选填)</label>
                       <input type="text" className="w-full border border-gray-300 rounded-lg p-2 text-sm" />
                     </div>
                     <div className="flex-1">
                       <label className="text-[11px] font-bold text-gray-500 mb-1 block">电话 (选填)</label>
                       <input type="text" className="w-full border border-gray-300 rounded-lg p-2 text-sm" />
                     </div>
                   </div>
                 </>
               )}
               
               <div className="pt-2 border-t border-gray-100">
                 <label className="text-[11px] font-bold text-gray-500 mb-2 block">决策角色</label>
                 <div className="flex flex-wrap gap-2">
                   {['药事会成员', '药剂科主任', '院长', '部门主任', '采购负责人', '其他'].map(opt => (
                     <button key={opt} className={`px-2 py-1 rounded text-xs border ${opt==='药事会成员' ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-gray-300 text-gray-600'}`}>
                       {opt}
                     </button>
                   ))}
                 </div>
               </div>
               
               <div>
                 <label className="text-[11px] font-bold text-gray-500 mb-1 block">影响力评分</label>
                 <div className="flex space-x-2 text-2xl text-gray-300">
                   <span className="text-yellow-400">★</span>
                   <span className="text-yellow-400">★</span>
                   <span className="text-yellow-400">★</span>
                   <span>★</span>
                   <span>★</span>
                 </div>
               </div>
               
               <div>
                 <label className="text-[11px] font-bold text-gray-500 mb-1 block">备注</label>
                 <textarea className="w-full border border-gray-300 rounded-lg p-2 text-xs h-16"></textarea>
               </div>
            </div>
            
            <div className="p-4 border-t border-gray-100">
               <button onClick={() => setShowDecisionMakerSheet(false)} className="w-full py-3.5 bg-primary-600 text-white rounded-xl font-bold text-sm shadow-md active:bg-primary-700">
                 保存决策人
               </button>
            </div>
        </div>
      </BottomSheet>

      <BottomSheet isOpen={showHurdleSheet} onClose={() => setShowHurdleSheet(false)} title="更新障碍">
        <div className="p-4 flex flex-col">
            <div className="space-y-4 mb-8">
              <div>
                <label className="text-[11px] font-bold text-gray-500 mb-1 block">障碍描述</label>
                <textarea className="w-full border border-gray-300 rounded-lg p-2 text-sm h-24" placeholder="描述当前卡点..."></textarea>
              </div>
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-gray-500">严重程度</label>
                <div className="flex rounded border border-gray-200 overflow-hidden">
                  <button className="px-3 py-1 bg-red-500 text-white text-xs font-bold">高</button>
                  <button className="px-3 py-1 bg-white text-gray-600 text-xs font-bold border-x border-gray-200">中</button>
                  <button className="px-3 py-1 bg-white text-gray-600 text-xs font-bold">低</button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-gray-500">标记为已解决</label>
                <div className="w-10 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow-sm"></div>
                </div>
              </div>
            </div>
            <button onClick={() => setShowHurdleSheet(false)} className="w-full py-3.5 bg-primary-600 text-white rounded-xl font-bold text-sm shadow-md active:bg-primary-700">
              保存
            </button>
        </div>
      </BottomSheet>
      
      <BottomSheet isOpen={showExportSheet} onClose={() => setShowExportSheet(false)} title="导出进度报告">
        <div className="p-4 flex flex-col space-y-3 pb-8">
            <button onClick={() => setShowExportSheet(false)} className="w-full py-3.5 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl font-bold text-sm hover:bg-gray-100">
              预览报告
            </button>
            <button onClick={() => setShowExportSheet(false)} className="w-full py-3.5 bg-[#07C160] text-white rounded-xl font-bold text-sm shadow-sm flex items-center justify-center">
              分享至微信 / 领导
            </button>
            <button onClick={() => setShowExportSheet(false)} className="w-full py-3.5 bg-primary-600 text-white rounded-xl font-bold text-sm shadow-sm">
              保存到本地图片
            </button>
        </div>
      </BottomSheet>
    </div>
  );
}
