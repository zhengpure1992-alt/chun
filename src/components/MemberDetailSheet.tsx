import React from 'react';
import { useApp } from '../store';
import { BottomSheet } from './ui';
import { Clock, MapPin } from 'lucide-react';

export function MemberDetailSheet() {
  const { memberDetailVisible, setMemberDetailVisible, setActiveTab } = useApp();

  return (
    <BottomSheet 
      isOpen={memberDetailVisible} 
      onClose={() => setMemberDetailVisible(false)} 
      title="成员详情"
    >
      <div className="flex flex-col h-[70vh] bg-gray-50 -mx-4 -mb-4">
        {/* Header content fixed */}
        <div className="bg-white px-4 py-4 border-b border-gray-100 shadow-sm z-10 shrink-0">
          <div className="flex justify-between items-start mb-3">
             <div className="flex items-center space-x-3">
               <div className="w-12 h-12 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-xl font-bold border-2 border-white shadow-sm">
                 刘
               </div>
               <div>
                 <h3 className="font-bold text-gray-900 text-lg">刘艳 <span className="font-normal text-sm text-gray-500">· 直属组</span></h3>
                 <span className="text-[10px] bg-green-50 text-green-700 border border-green-200 px-1.5 py-0.5 rounded font-medium mt-1 inline-block">
                   🟢 进度达标
                 </span>
               </div>
             </div>
             <div className="text-right">
                <div className="text-xl font-bold text-gray-900 flex items-end justify-end leading-none">
                  88<span className="text-sm text-gray-500 ml-0.5 font-normal">%</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">15/17 拜访</div>
             </div>
          </div>

          <div className="flex justify-between bg-gray-50 rounded-xl p-3 border border-gray-100">
             <div className="text-center">
               <div className="text-xs text-gray-500 mb-1">覆盖 联系人</div>
               <div className="font-bold text-gray-900 text-sm">10<span className="text-xs font-normal"> 位</span></div>
             </div>
             <div className="w-px bg-gray-200 my-1"></div>
             <div className="text-center">
               <div className="text-xs text-gray-500 mb-1">平均时长</div>
               <div className="font-bold text-gray-900 text-sm">22<span className="text-xs font-normal"> min</span></div>
             </div>
             <div className="w-px bg-gray-200 my-1"></div>
             <div className="text-center">
               <div className="text-xs text-gray-500 mb-1">拜访质量</div>
               <div className="font-bold text-gray-900 text-sm flex items-center justify-center">
                 4.2<span className="text-yellow-500 ml-1 text-[10px]">⭐</span>
               </div>
             </div>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
           {/* Today's Tasks */}
           <div>
             <h4 className="font-bold text-gray-900 mb-3 text-sm flex items-center">
               📋 今日待办
             </h4>
             <div className="space-y-2">
                <div className="bg-white rounded-lg p-3 shadow-sm border border-red-100 border-l-[3px] border-l-red-500">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs px-1.5 py-0.5 rounded font-bold bg-red-50 text-red-600 border border-red-100">
                      🔴 超期未访
                    </span>
                    <span className="text-[10px] text-gray-500 flex items-center">
                      <Clock size={12} className="mr-1" /> 09:30
                    </span>
                  </div>
                  <div className="font-bold text-gray-900 text-sm">瑞金商业客户 <span className="text-gray-500 font-normal">· 张主任</span></div>
                </div>

                <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 border-l-[3px] border-l-primary-500">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs px-1.5 py-0.5 rounded font-bold bg-gray-100 text-gray-600">
                      🟢 按计划
                    </span>
                    <span className="text-[10px] text-gray-500 flex items-center">
                      <Clock size={12} className="mr-1" /> 14:00
                    </span>
                  </div>
                  <div className="font-bold text-gray-900 text-sm">中山商业客户 <span className="text-gray-500 font-normal">· 王联系人</span></div>
                </div>
             </div>
           </div>

           {/* Recent Visits */}
           <div>
             <div className="flex justify-between items-center mb-3">
               <h4 className="font-bold text-gray-900 text-sm flex items-center">
                 📑 近期拜访 <span className="text-[10px] bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded ml-2">本周 15 条</span>
               </h4>
             </div>
             <div className="space-y-2">
               <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                 <div className="flex justify-between items-start mb-1.5">
                   <span className="text-[10px] text-gray-500 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">今天 11:20</span>
                   <span className="text-[10px] font-medium text-primary-600">时长 28min</span>
                 </div>
                 <div className="text-sm font-bold text-gray-800">仁济商业客户 <span className="text-gray-600 font-normal">· 李主任</span></div>
                 <p className="text-[10px] text-gray-500 mt-1 truncate">沟通疗效反馈，讨论下一阶段用药方案...</p>
               </div>
               <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                 <div className="flex justify-between items-start mb-1.5">
                   <span className="text-[10px] text-gray-500 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">昨天 15:40</span>
                   <span className="text-[10px] font-medium text-primary-600">时长 15min</span>
                 </div>
                 <div className="text-sm font-bold text-gray-800">新华商业客户 <span className="text-gray-600 font-normal">· 陈联系人</span></div>
                 <p className="text-[10px] text-gray-500 mt-1 truncate">产品A资料递交</p>
               </div>
               <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                 <div className="flex justify-between items-start mb-1.5">
                   <span className="text-[10px] text-gray-500 bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">星期一 09:10</span>
                   <span className="text-[10px] font-medium text-orange-500">时长 8min (过短)</span>
                 </div>
                 <div className="text-sm font-bold text-gray-800">瑞金商业客户 <span className="text-gray-600 font-normal">· 王联系人</span></div>
               </div>
             </div>
           </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-white px-4 py-3 border-t border-gray-200 shrink-0 flex gap-2">
           <button className="flex-1 py-2.5 bg-secondary-50 text-secondary-700 border border-secondary-200 rounded-xl text-xs font-bold active:bg-secondary-100 transition-colors shadow-sm flex items-center justify-center">
             🤖 AI 建议
           </button>
           <button className="flex-1 py-2.5 bg-white text-gray-700 border border-gray-300 rounded-xl text-xs font-bold active:bg-gray-50 transition-colors shadow-sm flex items-center justify-center">
             📞 联系代表
           </button>
           <button 
             className="flex-[1.5] py-2.5 bg-primary-600 text-white rounded-xl text-xs font-bold active:bg-primary-700 transition-colors shadow-sm flex items-center justify-center"
             onClick={() => {
               setMemberDetailVisible(false);
               setActiveTab('analysis'); // 跳转 4.2 主管分析视图
             }}
           >
             📊 完整数据
           </button>
        </div>
      </div>
    </BottomSheet>
  );
}
