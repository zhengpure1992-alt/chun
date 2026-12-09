import React, { useState } from 'react';
import { useApp } from '../store';
import { BottomSheet } from './ui';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { Copy, Share, ChevronDown, ChevronUp, AlertCircle, Plus } from 'lucide-react';

const radarData = [
  { subject: '基础', A: 85, fullMark: 100 },
  { subject: '学术', A: 65, fullMark: 100 },
  { subject: '行为', A: 78, fullMark: 100 },
  { subject: '处方', A: 50, fullMark: 100 },
  { subject: '关系', A: 80, fullMark: 100 },
  { subject: '阶段', A: 90, fullMark: 100 },
  { subject: '态度', A: 75, fullMark: 100 },
  { subject: '内容', A: 88, fullMark: 100 },
  { subject: '需求', A: 70, fullMark: 100 },
];

export function HcpDetailSheet() {
  const { hcpDetailVisible, setHcpDetailVisible } = useApp();
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    base: true,
    attitude: true,
    ai: true,
  });

  const toggleCard = (id: string) => {
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const [aiLoading, setAiLoading] = useState(false);
  const [showAiContent, setShowAiContent] = useState(false);

  const handleShowAi = () => {
    if (!showAiContent && !aiLoading) {
      setAiLoading(true);
      setTimeout(() => {
        setAiLoading(false);
        setShowAiContent(true);
      }, 1500);
    }
  };

  return (
    <BottomSheet 
      isOpen={hcpDetailVisible} 
      onClose={() => setHcpDetailVisible(false)} 
      title="张主任 · 完整画像"
    >
      <div className="space-y-6">
        {/* Top: Header & Radar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex flex-row items-center mb-4">
            <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold text-lg mr-3 shadow-inner">
              张
            </div>
            <div className="flex-1">
              <div className="flex items-center">
                <h3 className="font-bold text-gray-900 text-lg mr-2">张明主任</h3>
                <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">A级 联系人</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">北京协和商业客户 · 心内科 · 主任医师</p>
              <div className="flex gap-1 mt-1.5 flex-wrap">
                <span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded border border-gray-200">药事会成员</span>
                <span className="text-[10px] bg-primary-50 text-primary-600 px-1.5 py-0.5 rounded border border-primary-100">KOL</span>
                <span className="text-[10px] bg-secondary-50 text-secondary-600 px-1.5 py-0.5 rounded border border-secondary-100">🤖 学术先锋</span>
              </div>
            </div>
          </div>
          
          <div className="h-48 w-full -ml-2 select-none relative">
            <div className="absolute top-0 right-0 z-10 flex gap-1">
              <button className="text-xs text-primary-600 border border-primary-200 bg-primary-50 px-2 py-1 rounded shadow-sm">+ 添加标签</button>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="联系人" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[10px] text-gray-400 text-center mt-1">处方维度数据来自模拟，后续对接DDI系统</p>
        </div>

        {/* Dimension Cards */}
        <div className="space-y-3">
          {/* Card 1 */}
          <SectionCard title="① 基础信息" id="base" expanded={expandedCards['base']} onToggle={() => toggleCard('base')}>
            <div className="text-xs text-gray-700 space-y-2">
               <div className="flex justify-between border-b border-gray-50 pb-1"><span className="text-gray-500">姓名 / 性别 / 年龄</span><span className="font-medium">张明 / 男 / 48岁</span></div>
               <div className="flex justify-between border-b border-gray-50 pb-1"><span className="text-gray-500">商业客户 / 部门 / 职称</span><span className="font-medium text-right">北京协和商业客户<br/>心内科 / 主任医师</span></div>
               <div className="flex justify-between border-b border-gray-50 pb-1"><span className="text-gray-500">专业方向</span><span className="font-medium text-right">冠心病介入治疗、高血压</span></div>
               <div className="flex justify-between border-b border-gray-50 pb-1"><span className="text-gray-500">数据来源</span><span className="font-medium text-right">宜搭联系人库 (2025-03导入)<br/><span className="text-gray-400 font-normal">最近更新: 6月15日</span></span></div>
            </div>
          </SectionCard>

          {/* Card 2 */}
          <SectionCard title="② 学术活动" id="academic" expanded={expandedCards['academic']} onToggle={() => toggleCard('academic')}>
            <div className="text-xs space-y-3">
              <div className="flex justify-between items-center px-2 py-1 bg-gray-50 rounded">
                <span className="text-gray-600">累计参会: 12次</span>
                <span className="text-gray-600 border-l border-gray-200 pl-2">主讲: 3次</span>
                <span className="text-gray-600 border-l border-gray-200 pl-2">最近: 2026年5月</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 mr-2 shrink-0"></div>
                  <div>
                    <p className="font-medium text-gray-800">2026心血管创新论坛 <span className="text-[10px] bg-secondary-100 text-secondary-700 px-1 py-0.5 rounded ml-1">讲者</span></p>
                    <p className="text-gray-500 text-[10px] mt-0.5">5月20日 · 对新指南给予积极评价</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1.5 mr-2 shrink-0"></div>
                  <div>
                    <p className="font-medium text-gray-800">北京区心衰沙龙 <span className="text-[10px] bg-primary-100 text-primary-700 px-1 py-0.5 rounded ml-1">参会</span></p>
                    <p className="text-gray-500 text-[10px] mt-0.5">4月15日 · 关注药物经济学</p>
                  </div>
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Card 3 */}
          <SectionCard title="③ 行为数据 (近12周)" id="behavior" expanded={expandedCards['behavior']} onToggle={() => toggleCard('behavior')}>
            <div className="text-xs space-y-3">
              <div className="flex justify-between items-center text-center">
                 <div className="bg-gray-50 p-2 rounded flex-1 mr-2">
                   <p className="text-gray-500 text-[10px] mb-1">平均拜访时长</p>
                   <p className="font-bold text-gray-800 text-lg">38<span className="text-xs font-normal ml-0.5">分钟</span></p>
                 </div>
                 <div className="bg-gray-50 p-2 rounded flex-1">
                   <p className="text-gray-500 text-[10px] mb-1">成效均分</p>
                   <p className="font-bold text-yellow-600 text-lg">4.2<span className="text-xs font-normal ml-0.5 text-gray-400">/5</span></p>
                 </div>
              </div>
              <div>
                <p className="text-gray-600 mb-1">沟通深度分布</p>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex">
                  <div className="h-full bg-primary-600" style={{ width: '60%' }}></div>
                  <div className="h-full bg-primary-400" style={{ width: '25%' }}></div>
                  <div className="h-full bg-gray-300" style={{ width: '15%' }}></div>
                </div>
                <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                  <span>深度 (60%)</span>
                  <span>常规 (25%)</span>
                  <span>寒暄 (15%)</span>
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Card 4 */}
          <SectionCard title="④ 处方数据" id="rx" expanded={expandedCards['rx']} onToggle={() => toggleCard('rx')}>
            <div className="bg-yellow-50 border border-yellow-100 text-yellow-800 text-[10px] p-2 rounded flex items-start mb-3">
              <AlertCircle size={12} className="mr-1 mt-0.5 shrink-0" />
              <span>处方维度数据为模拟展示，待对接 DDI 系统后将自动更新</span>
            </div>
            <div className="h-24 flex items-end gap-2 text-[10px] text-gray-500 bg-gray-50 p-2 rounded relative">
               <div className="absolute top-2 left-2 text-gray-400 font-medium">处方体量趋势 (模拟)</div>
               <div className="w-1/6 bg-primary-200 h-1/3 rounded-t"></div>
               <div className="w-1/6 bg-primary-300 h-1/2 rounded-t"></div>
               <div className="w-1/6 bg-primary-400 h-2/3 rounded-t"></div>
               <div className="w-1/6 bg-primary-500 h-[80%] rounded-t"></div>
               <div className="w-1/6 bg-primary-600 h-[90%] rounded-t"></div>
               <div className="w-1/6 bg-primary-600 h-full rounded-t"></div>
            </div>
          </SectionCard>

          {/* Card 5 */}
          <SectionCard title="⑤ 关系网络" id="network" expanded={expandedCards['network']} onToggle={() => toggleCard('network')}>
            <div className="text-xs space-y-2">
              <p className="text-gray-600 mb-1">决策链位置: <span className="font-bold text-gray-900 ml-1 bg-gray-100 px-1 py-0.5 rounded">药事会成员</span> <span className="font-bold text-gray-900 ml-1 bg-gray-100 px-1 py-0.5 rounded">进院关键决策人</span></p>
              <div className="bg-gray-50 p-2 rounded">
                 <p className="text-gray-500 mb-2">部门关联同事</p>
                 <div className="flex flex-wrap gap-2">
                    <span className="text-primary-600 border border-primary-200 bg-white px-2 py-1 rounded">王教授 (科主任)</span>
                    <span className="text-gray-600 border border-gray-200 bg-white px-2 py-1 rounded">李主治 (带组)</span>
                 </div>
              </div>
              <button className="w-full mt-2 py-1.5 text-center text-primary-600 border border-primary-100 rounded bg-primary-50">查看完整决策关系图谱 →</button>
            </div>
          </SectionCard>

          {/* Card 6 */}
          <SectionCard title="⑥ 生命周期阶段" id="lifecycle" expanded={expandedCards['lifecycle']} onToggle={() => toggleCard('lifecycle')}>
            <div className="text-xs space-y-3">
               <div>
                 <span className="bg-primary-100 text-primary-800 font-bold px-2 py-1 rounded">采用阶段</span>
                 <span className="text-gray-500 ml-2">停留时长: 3个月</span>
               </div>
               <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden flex relative">
                  <div className="h-full bg-gray-300" style={{ width: '25%' }}></div>
                  <div className="h-full bg-primary-500" style={{ width: '25%' }}></div>
                  <div className="h-full bg-gray-100" style={{ width: '50%' }}></div>
               </div>
               <div className="flex justify-between text-[10px] text-gray-400">
                 <span>认知</span>
                 <span className="text-primary-600 font-medium font-bold">采用</span>
                 <span>忠诚</span>
                 <span>流失</span>
               </div>
               <p className="text-[10px] text-gray-400 bg-gray-50 p-2 rounded mt-2">
                 *阶段迁移规则: 连续3次消极→流失预警; 态度转暖→激活提醒; 超30天未访→沉默提醒
               </p>
            </div>
          </SectionCard>

          {/* Card 7 */}
          <SectionCard title="⑦ 态度与情绪" id="attitude" expanded={expandedCards['attitude']} onToggle={() => toggleCard('attitude')}>
            <div className="text-xs space-y-3">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-gray-700">最近一次情绪:</span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded flex items-center">😊 积极</span>
              </div>
              <div>
                <p className="text-gray-600 mb-1 flex justify-between">
                  <span>近12次情绪热力图</span>
                  <span className="text-green-600 font-medium">积极占比 67%</span>
                </p>
                <div className="flex gap-1">
                  {['green', 'green', 'gray', 'green', 'red', 'gray', 'green', 'green', 'green', 'gray', 'green', 'green'].map((color, i) => (
                    <div key={i} className={`h-6 flex-1 rounded-sm ${color === 'green' ? 'bg-green-400' : color === 'gray' ? 'bg-gray-300' : 'bg-red-400'}`}></div>
                  ))}
                </div>
              </div>
              <div className="bg-gray-50 p-2 rounded">
                <p className="text-green-700 text-[10px] font-medium mb-1 flex items-center"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></div>信号: 态度持续向好，建议加快推进目标</p>
              </div>
            </div>
          </SectionCard>

          {/* Card 8 */}
          <SectionCard title="⑧ 学术内容偏好" id="content" expanded={expandedCards['content']} onToggle={() => toggleCard('content')}>
            <div className="text-xs space-y-3">
              <div>
                <p className="text-gray-600 mb-1">关注焦点</p>
                <div className="flex flex-wrap gap-1">
                  <span className="text-[13px] font-bold text-primary-700 bg-primary-50 px-1.5 py-0.5 rounded">疗效数据</span>
                  <span className="text-[12px] font-medium text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded">医保政策</span>
                  <span className="text-[12px] text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded">药物相互作用</span>
                  <span className="text-[10px] text-gray-500 bg-gray-50 px-1.5 py-0.5 rounded">指南推荐</span>
                </div>
              </div>
              <div>
                <p className="text-gray-600 mb-1 flex justify-between"><span>资料类型偏好</span> <span>反馈率 <span className="text-primary-600 font-bold">75%</span></span></p>
                <div className="space-y-1.5">
                  <div className="flex items-center"><span className="w-16 text-right mr-2 text-[10px] text-gray-500">临床指南</span><div className="h-3 bg-primary-500 rounded-sm" style={{ width: '80%' }}></div><span className="ml-2 text-[10px] text-gray-400">8次</span></div>
                  <div className="flex items-center"><span className="w-16 text-right mr-2 text-[10px] text-gray-500">病例分享</span><div className="h-3 bg-primary-400 rounded-sm" style={{ width: '50%' }}></div><span className="ml-2 text-[10px] text-gray-400">5次</span></div>
                  <div className="flex items-center"><span className="w-16 text-right mr-2 text-[10px] text-gray-500">医学文献</span><div className="h-3 bg-gray-300 rounded-sm" style={{ width: '30%' }}></div><span className="ml-2 text-[10px] text-gray-400">3次</span></div>
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Card 9 */}
          <SectionCard title="⑨ 临床需求画像" id="needs" expanded={expandedCards['needs']} onToggle={() => toggleCard('needs')}>
            <div className="text-xs space-y-3">
              <div className="flex justify-between items-center text-gray-600 px-2 py-1 bg-gray-50 rounded">
                <span>累计问题: 12个</span>
                <span className="border-l border-gray-200 pl-2">已解决: 9个</span>
                <span className="border-l border-gray-200 pl-2 font-bold text-green-600">解决率 75%</span>
              </div>
              <p className="text-gray-600 mb-1">历史临床问题</p>
              <div className="space-y-2">
                <div className="bg-orange-50 border border-orange-100 p-2 rounded relative">
                  <span className="absolute top-2 right-2 flex items-center text-[10px] text-orange-600 font-medium">⏳ 待跟进</span>
                  <p className="text-gray-800 pr-12 font-medium mb-1">某类患者用药疗效不明显？</p>
                  <p className="text-[10px] text-gray-500">6月1日 · 疗效反馈</p>
                </div>
                <div className="bg-gray-50 border border-gray-100 p-2 rounded relative">
                  <span className="absolute top-2 right-2 flex items-center text-[10px] text-green-600 font-medium">✅ 已解答</span>
                  <p className="text-gray-800 pr-12 font-medium mb-1">新进医保的报销比例是多少？</p>
                  <p className="text-[10px] text-gray-500">5月15日 · 医保政策</p>
                </div>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Bottom AI Recommendations */}
        <div className="pt-4 mt-4 border-t border-gray-200 space-y-3">
          <button 
            onClick={handleShowAi}
            className={`w-full py-3 rounded-lg font-bold flex items-center justify-center transition-all ${
              showAiContent ? 'bg-secondary-50 text-secondary-700 border border-secondary-200' : 'bg-primary-600 text-white shadow-sm hover:bg-primary-700'
            }`}
          >
            {aiLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                正在生成生成访前建议...
              </>
            ) : showAiContent ? (
              <span className="text-sm">🤖 AI 生成完毕</span>
            ) : (
              <>💡 生成 AI 访前建议</>
            )}
          </button>

          {showAiContent && (
            <div className="bg-gradient-to-br from-secondary-50 to-white text-secondary-900 p-4 rounded-xl shadow-sm border border-secondary-200 animate-in slide-in-from-top-2 text-sm leading-relaxed relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <Plus size={64} className="text-secondary-600 rotate-45" />
              </div>
              <h4 className="font-bold mb-2 flex items-center text-secondary-800">🤖 AI 访前策略建议</h4>
              <p className="mb-3">张主任近期表现出积极态度。建议本次拜访直接切入上月遗留的疗效疑问。</p>
              
              <p className="font-bold text-xs text-secondary-700 mt-2 mb-1">推荐携带资料:</p>
              <ul className="list-disc pl-4 space-y-1 mb-2 text-xs text-secondary-800">
                <li>最新 III 期临床亚组分析数据</li>
                <li>医保落地报销指引折页</li>
              </ul>

              <p className="font-bold text-xs text-secondary-700 mt-2 mb-1">建议回应的临床问题:</p>
              <ul className="list-disc pl-4 space-y-1 mb-2 text-xs text-secondary-800">
                <li>解释某类患者用药疗效不明显的机制机制及调整方案</li>
              </ul>

              <p className="font-bold text-xs text-secondary-700 mt-2 mb-1">推荐产品卖点排序:</p>
              <ol className="list-decimal pl-4 space-y-1 mb-3 text-xs text-secondary-800">
                <li>疗效及生存期获益</li>
                <li>医保报销经济性</li>
                <li>药物相互作用风险低</li>
              </ol>
              
              <p className="font-bold text-xs text-secondary-700 mt-2 mb-1">核心沟通话术:</p>
              <div className="bg-white/60 p-2 rounded border border-secondary-100 text-xs italic">
                "张主任，关于上次您提到的部分患者疗效差异，我们内部查阅了最新亚组分析文献，我给您准备了一份专属的摘要..."
              </div>
              
              <p className="text-[9px] text-secondary-400 mt-3">* 基于最近 4 次拜访数据生成</p>
            </div>
          )}

          <div className="flex gap-2">
             <button className="flex-1 border border-gray-200 bg-white py-2 rounded-lg text-sm font-medium text-gray-700 shadow-sm flex items-center justify-center active:bg-gray-50">
               <Copy size={16} className="mr-1.5" /> 复制到计划
             </button>
             <button className="flex-1 border border-gray-200 bg-white py-2 rounded-lg text-sm font-medium text-gray-700 shadow-sm flex items-center justify-center active:bg-gray-50">
               <Share size={16} className="mr-1.5" /> 分享画像
             </button>
          </div>
        </div>
      </div>
    </BottomSheet>
  );
}

function SectionCard({ title, id, expanded, onToggle, children }: any) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
      <div 
        className="flex justify-between items-center p-3 cursor-pointer select-none bg-gray-50/50"
        onClick={onToggle}
      >
        <h4 className="font-bold text-gray-900 text-sm">{title}</h4>
        <div className="text-gray-400">
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </div>
      {expanded && (
        <div className="p-3 border-t border-gray-100 animate-in slide-in-from-top-1">
          {children}
        </div>
      )}
    </div>
  );
}
