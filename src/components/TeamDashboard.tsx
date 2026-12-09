import React, { useState } from 'react';
import { useApp } from '../store';
import { ChevronDown, ChevronRight, AlertCircle, Clock, CheckCircle2, Mic, MapPin, Search, Calendar, ChevronUp } from 'lucide-react';
import { MemberDetailSheet } from './MemberDetailSheet';

export function TeamDashboard() {
  const [activeTab, setActiveTab] = useState<'ranking' | 'warning' | 'attention' | 'today'>('ranking');
  const [isOverviewCollapsed, setIsOverviewCollapsed] = useState(false);
  const [sortKey, setSortKey] = useState<'rate' | 'freq' | 'hcp' | 'quality'>('rate');
  const { setMemberDetailVisible } = useApp();

  return (
    <div className="px-4 py-4 space-y-4">
      {/* 1. 团队绩效总览卡片（置顶固定） */}
      {isOverviewCollapsed ? (
        <div 
          onClick={() => setIsOverviewCollapsed(false)}
          className="bg-white rounded-xl shadow-sm p-3 border border-gray-100 flex justify-between items-center cursor-pointer active:bg-gray-50 transition-colors"
        >
          <span className="text-sm font-bold text-gray-800 flex items-center">
            📊 团队本周概览
          </span>
          <ChevronDown size={16} className="text-gray-500" />
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative transition-all">
          <div 
            className="absolute top-3 right-3 p-1 rounded-full bg-gray-50 hover:bg-gray-100 cursor-pointer text-gray-500"
            onClick={() => setIsOverviewCollapsed(true)}
          >
            <ChevronUp size={16} />
          </div>
          <div className="p-4 pt-5">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center">
              📊 团队本周绩效总览
            </h3>
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">计划拜访总量</p>
                <div className="flex items-end">
                  <span className="text-xl font-bold text-gray-900 leading-none">128</span>
                  <span className="text-[10px] text-gray-500 ml-1 mb-0.5">次</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">已执行次数</p>
                <div className="flex items-end space-x-2">
                  <span className="text-xl font-bold text-gray-900 leading-none">102</span>
                  <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1 rounded flex items-center mb-0.5">↑12%</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">团队完成率</p>
                <div className="flex items-end space-x-2">
                  <span className="text-xl font-bold text-gray-900 leading-none">79.5%</span>
                  <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1 rounded flex items-center mb-0.5">↑5%</span>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">覆盖商业客户数</p>
                <div className="flex items-end space-x-2">
                  <span className="text-xl font-bold text-gray-900 leading-none">65</span>
                  <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1 rounded flex items-center mb-0.5">↑3</span>
                </div>
              </div>
            </div>

            {/* Target Status Banner */}
            <div className="bg-orange-50 border border-orange-100 rounded-lg p-2.5 flex items-start">
               <span className="mr-2 text-orange-600 leading-tight">🟠</span>
               <div className="flex-1">
                 <p className="text-xs font-bold text-orange-800">完成率未达目标（目标 ≥85%）</p>
                 <p className="text-[10px] text-orange-700 mt-0.5 flex justify-between items-center cursor-pointer">
                   ⚠️ 2 人未达标 <ChevronRight size={12} />
                 </p>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. 横向滑动 Tab 分区 */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-2 pb-1 scrollbar-hide -mx-4 px-4 sticky top-0 bg-gray-100 pt-1 pb-2 z-10 border-b border-gray-200 shadow-sm">
        <TabButton 
          id="ranking" 
          label="拜访排名" 
          isActive={activeTab === 'ranking'} 
          onClick={() => setActiveTab('ranking')}
        />
        <TabButton 
          id="warning" 
          label="异常预警" 
          badge="3"
          isActive={activeTab === 'warning'} 
          onClick={() => setActiveTab('warning')}
        />
        <TabButton 
          id="attention" 
          label="沉默预警" 
          badge="15"
          isActive={activeTab === 'attention'} 
          onClick={() => setActiveTab('attention')}
        />
        <TabButton 
          id="today" 
          label="今日动态" 
          isActive={activeTab === 'today'} 
          onClick={() => setActiveTab('today')}
        />
      </div>

      {/* 3. 三层：四个分区详细内容 */}
      <div className="pb-10">
        {activeTab === 'ranking' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
            {/* Sorting bar */}
            <div className="flex overflow-x-auto gap-2 pb-1 scrollbar-hide -mx-4 px-4">
              <button onClick={() => setSortKey('rate')} className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap transition-colors ${sortKey === 'rate' ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200'}`}>完成率 ↓</button>
              <button onClick={() => setSortKey('freq')} className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap transition-colors ${sortKey === 'freq' ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200'}`}>拜访频次</button>
              <button onClick={() => setSortKey('hcp')} className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap transition-colors ${sortKey === 'hcp' ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200'}`}>覆盖商业客户数</button>
              <button onClick={() => setSortKey('quality')} className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap transition-colors ${sortKey === 'quality' ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200'}`}>拜访质量 ⭐</button>
            </div>

            {/* Member Cards */}
            <div className="space-y-3">
              <MemberRankingCard 
                rank={1} name="王明" group="直属组" rate={95} completed={19} planned={20}
                hcpCount={12} duration={25} quality={4.5}
                warnings={[]}
                onDetail={() => setMemberDetailVisible(true)}
              />
              <MemberRankingCard 
                rank={2} name="刘艳" group="直属组" rate={88} completed={15} planned={17}
                hcpCount={10} duration={22} quality={4.2}
                warnings={[{ type: 'short', text: '1次短拜访预警', color: 'orange' }]}
                onDetail={() => setMemberDetailVisible(true)}
              />
              <MemberRankingCard 
                rank={3} name="张强" group="第一大组" rate={75} completed={12} planned={16}
                hcpCount={8} duration={18} quality={3.8}
                warnings={[{ type: 'none', text: '异常迟到', color: 'red' }]}
                onDetail={() => setMemberDetailVisible(true)}
              />
              <MemberRankingCard 
                rank={4} name="李雷" group="直属组" rate={55} completed={11} planned={20}
                hcpCount={7} duration={15} quality={3.5}
                warnings={[{ type: 'un-checkout', text: '2次未签退', color: 'red' }]}
                onDetail={() => setMemberDetailVisible(true)}
              />
            </div>
          </div>
        )}

        {activeTab === 'warning' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
             <WarningCard 
                icon="📍" title="围栏外签到" count="3"
                items={[
                  { info: '刘艳 · 广东九州通', time: '14:30' },
                  { info: '李雷 · 华润医药', time: '09:15' }
                ]}
             />
             <WarningCard 
                icon="⏱️" title="短拜访 <10 分钟" count="2"
                items={[
                  { info: '张强 · 上药控股 (5min)', time: '11:20' },
                  { info: '王明 · 国药控股 (8min)', time: '16:05' }
                ]}
             />
             <WarningCard 
                icon="⚠️" title="合规敏感词命中" count="1"
                items={[
                  { info: '高敏词 1 次 (李雷)', time: '10:00' },
                  { info: '低敏词 2 次 (刘艳, 王明)', time: '全天' }
                ]}
             />
          </div>
        )}

        {activeTab === 'attention' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div>
              <div className="space-y-3">
                 <SilenceCard 
                    name="李雷" hcpCount={5}
                    severity="high"
                    hcps={[
                      { name: '广东九州通', dept: '', days: 42 },
                      { name: '华润医药', dept: '', days: 38 },
                      { name: '国药控股', dept: '', days: 35 }
                    ]}
                    moreCount={2}
                    onPlan={() => setActiveTab('plan' as any)}
                 />
                 <SilenceCard 
                    name="刘艳" hcpCount={2}
                    severity="medium"
                    hcps={[
                      { name: '上药控股', dept: '', days: 33 },
                      { name: '广州医药', dept: '', days: 31 }
                    ]}
                    onPlan={() => setActiveTab('plan' as any)}
                 />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'today' && (
          <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2">
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
               <div className="bg-primary-50 border-b border-primary-100 px-3 py-2 flex items-center">
                 <h4 className="font-bold text-gray-900 text-sm">广东九州通</h4>
               </div>
               <div className="p-3 space-y-3">
                 <div>
                   <div className="flex items-center mb-1.5">
                     <span className="text-xs text-gray-500 font-medium">上午计划</span>
                   </div>
                   <div className="space-y-1.5 pl-2">
                     <div className="text-xs text-gray-800 border-l-[2px] border-primary-400 pl-2">
                       <span className="font-bold text-gray-900 mr-2">王明</span> 
                       <span className="text-gray-600">采购部·张明 09:00</span>
                     </div>
                     <div className="text-xs text-gray-800 border-l-[2px] border-primary-400 pl-2">
                       <span className="font-bold text-gray-900 mr-2">李雷</span> 
                       <span className="text-gray-600">物流部·刘经理 10:30</span>
                     </div>
                   </div>
                 </div>
                 <div className="border-t border-gray-50 pt-2">
                   <div className="flex items-center mb-1.5">
                     <span className="text-xs text-gray-500 font-medium">下午计划</span>
                   </div>
                   <div className="space-y-1.5 pl-2">
                     <div className="text-xs text-gray-800 border-l-[2px] border-secondary-400 pl-2">
                       <span className="font-bold text-gray-900 mr-2">刘艳</span> 
                       <span className="text-gray-600">销售部·陈超 14:00</span>
                     </div>
                   </div>
                 </div>
               </div>
             </div>

             <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
               <div className="bg-primary-50 border-b border-primary-100 px-3 py-2 flex items-center">
                 <h4 className="font-bold text-gray-900 text-sm">华润医药</h4>
               </div>
               <div className="p-3">
                 <div className="flex items-center mb-1.5">
                   <span className="text-xs text-gray-500 font-medium">下午计划</span>
                 </div>
                 <div className="space-y-1.5 pl-2">
                   <div className="text-xs text-gray-800 border-l-[2px] border-secondary-400 pl-2">
                     <span className="font-bold text-gray-900 mr-2">张强</span> 
                     <span className="text-gray-600">采购部·王总 15:30</span>
                   </div>
                 </div>
               </div>
             </div>

             <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 border-dashed text-center">
                <span className="text-gray-400 mb-1 block">⚪ 暂无拜访计划的成员</span>
                <div className="flex justify-center flex-wrap gap-2 mt-2">
                  <span className="text-xs px-2 py-1 bg-white border border-gray-200 rounded text-gray-600">陈亮</span>
                  <span className="text-xs px-2 py-1 bg-white border border-gray-200 rounded text-gray-600">吴刚</span>
                </div>
             </div>
          </div>
        )}
      </div>

      <MemberDetailSheet />
    </div>
  );
}

function TabButton({ id, label, isActive, onClick, badge }: any) {
  return (
    <button
      onClick={onClick}
      className={`snap-center shrink-0 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border relative flex items-center ${
        isActive 
          ? 'bg-white text-primary-700 border-primary-200 shadow-sm font-bold' 
          : 'bg-gray-100/50 text-gray-600 border-transparent hover:bg-gray-100'
      }`}
    >
      {label}
      {badge && (
        <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold px-1.5 min-w-[16px] h-4 flex justify-center items-center rounded-full border border-white">
          {badge}
        </div>
      )}
    </button>
  );
}

function MemberRankingCard({ rank, name, group, rate, completed, planned, hcpCount, duration, quality, warnings, onDetail }: any) {
  let rateColor = 'text-green-600';
  let barColor = 'bg-green-500';
  if (rate < 60) {
    rateColor = 'text-red-600';
    barColor = 'bg-red-500';
  } else if (rate < 80) {
    rateColor = 'text-orange-500';
    barColor = 'bg-orange-500';
  }

  let rankDisplay = rank;
  if (rank === 1) rankDisplay = '🥇';
  else if (rank === 2) rankDisplay = '🥈';
  else if (rank === 3) rankDisplay = '🥉';
  else rankDisplay = <span className="text-gray-500 text-sm font-bold w-5 text-center block">{rank}</span>;

  return (
    <div className="bg-white rounded-xl p-3.5 shadow-sm border border-gray-100 relative">
      <div className="absolute top-0 right-0 bg-gray-100 text-gray-500 text-[10px] px-2 py-0.5 rounded-bl-lg rounded-tr-xl font-medium">
        ({group})
      </div>
      
      <div className="flex items-center mb-3">
        <div className="w-8 flex justify-center items-center text-xl mr-1">{rankDisplay}</div>
        <div className="flex-1 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-gray-900 text-base">{name}</span>
            <span className={`text-sm font-bold bg-gray-50 px-1.5 py-0.5 rounded ${rateColor}`}>{rate}%</span>
          </div>
          <button 
            onClick={onDetail}
            className="text-xs bg-gray-50 text-gray-700 px-2 py-1 rounded-full font-medium active:bg-gray-100 border border-gray-200"
          >
            查看详情 →
          </button>
        </div>
      </div>

      <div className="mb-2.5">
        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden flex">
          <div className={`h-full ${barColor}`} style={{ width: `${rate}%` }} />
        </div>
        <div className="flex justify-end mt-1">
          <span className="text-[10px] text-gray-500">{completed}/{planned} 拜访</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500 mb-2">
         <span>覆盖 {hcpCount} 家商业</span>
         <span className="text-gray-300">|</span>
         <span>均长 {duration}min</span>
         <span className="text-gray-300">|</span>
         <span className="flex items-center">拜访质量 <span className="text-yellow-500 ml-1">⭐</span>{quality}</span>
      </div>

      {warnings && warnings.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {warnings.map((w: any, idx: number) => (
             <span key={idx} className={`text-[10px] font-bold px-1.5 py-0.5 rounded border 
                ${w.color === 'red' ? 'bg-red-50 text-red-700 border-red-100' : 'bg-orange-50 text-orange-700 border-orange-100'}`
             }>
               {w.text}
             </span>
          ))}
        </div>
      )}
    </div>
  );
}

function WarningCard({ icon, title, count, items }: any) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-3 border-b border-gray-50 pb-2">
        <div className="flex items-center text-gray-900 font-bold text-sm">
          <span className="mr-1.5 text-lg">{icon}</span> {title} <span className="text-red-500 ml-1">({count})</span>
        </div>
        <span className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">昨日分析</span>
      </div>
      <div className="space-y-2 mb-3">
        {items.map((item: any, i: number) => (
          <div key={i} className="flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg text-xs">
            <span className="font-bold text-gray-800">{item.info}</span>
            <span className="text-gray-500">{item.time}</span>
          </div>
        ))}
      </div>
      <button className="w-full py-1.5 bg-gray-50 text-gray-600 font-medium text-xs rounded-lg active:bg-gray-100">
        查看全部 →
      </button>
    </div>
  );
}

function SilenceCard({ name, hcpCount, severity, hcps, moreCount, onPlan }: any) {
  const isHigh = severity === 'high';
  const colorClass = isHigh ? 'text-red-600 bg-red-50 border-red-100' : 'text-orange-600 bg-orange-50 border-orange-100';
  
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
       <div className="flex justify-between items-start mb-3">
         <div>
           <div className="flex items-center mb-1">
             <span className="font-bold text-gray-900 mr-2 text-base">{name}</span>
           </div>
           <div className={`text-xs px-2 py-0.5 rounded font-bold border inline-block ${colorClass}`}>
             {isHigh ? '🔴' : '🟡'} {hcpCount} 家商业客户沉默 {'>'}30天
           </div>
         </div>
         <button 
           onClick={onPlan}
           className="bg-primary-600 text-white text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm shadow-primary-200 active:bg-primary-700 transition-colors"
         >
            一键计划 →
         </button>
       </div>

       <div className="space-y-1.5">
          {hcps.map((hcp: any, i: number) => (
            <div key={i} className="flex justify-between items-center text-xs px-2 py-1.5 border-b border-gray-50 last:border-0 hover:bg-gray-50 cursor-pointer">
              <span className="text-gray-800 font-medium">{hcp.name}{hcp.dept ? ` · ${hcp.dept}` : ''}</span>
              <span className={`font-medium ${hcp.days > 45 ? 'text-red-500' : 'text-orange-500'}`}>{hcp.days} 天</span>
            </div>
          ))}
          {moreCount > 0 && (
            <div className="text-center text-[10px] text-gray-400 pt-1">
              及其他 {moreCount} 家商业客户...
            </div>
          )}
       </div>
    </div>
  )
}
