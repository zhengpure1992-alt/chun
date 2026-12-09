import React, { useState, useEffect } from 'react';
import { ChevronDown, RefreshCw, ChevronRight, Download, ChevronUp } from 'lucide-react';
import { useApp } from '../store';

const CHART_COLORS = ['#2563EB', '#06B6D4', '#8B5CF6', '#F97316', '#10B981'];

function formatNumber(num: number) {
  return num >= 1000 ? num.toLocaleString() : num.toString();
}

function SingleDonut({ rate, size = 88, thickness = 8, textSize = 20, label }: { rate: number; size?: number; thickness?: number; textSize?: number, label?: string }) {
  let color = '#EF4444';
  if (rate >= 80) color = '#10B981';
  else if (rate >= 50) color = '#F97316';

  const [currentRate, setCurrentRate] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setCurrentRate(rate), 50);
    return () => clearTimeout(timer);
  }, [rate]);

  return (
    <div
      className="relative rounded-full flex items-center justify-center shrink-0 transition-all duration-400 ease-out"
      style={{
        width: size,
        height: size,
        background: `conic-gradient(${color} ${currentRate}%, #F3F4F6 ${currentRate}%)`,
      }}
    >
      <div
        className="bg-white rounded-full flex flex-col items-center justify-center"
        style={{ width: size - thickness * 2, height: size - thickness * 2 }}
      >
        <span className="font-bold" style={{ fontSize: textSize, color }}>
          {currentRate}%
        </span>
        {label && <span className="text-[11px] text-[#6B7280] mt-0.5">{label}</span>}
      </div>
    </div>
  );
}

function HorizontalBar({ label, val, max, color, rightText, subRightText, subBottomText, showPercent, percentValue }: any) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setW((val / max) * 100), 50);
    return () => clearTimeout(timer);
  }, [val, max]);

  let pColor = '#EF4444';
  if (percentValue >= 80) pColor = '#10B981';
  else if (percentValue >= 50) pColor = '#F97316';

  return (
    <div className="mb-4 last:mb-0">
      <div className="flex items-center h-[28px]">
        <div className="w-[56px] text-[13px] text-[#111827] shrink-0">{label}</div>
        <div className="flex-1 mx-2 flex items-center h-full">
          <div className="h-[6px] bg-[#F3F4F6] rounded-full w-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-400 ease-out" style={{ width: `${w}%`, backgroundColor: color }}></div>
          </div>
        </div>
        <div className="shrink-0 flex items-center justify-end">
          {subRightText && <span className="text-[12px] text-[#6B7280] mr-2">{subRightText}</span>}
          <span className="text-[14px] font-bold text-[#111827] mr-2">{val}人</span>
          {showPercent && <span className="text-[14px]" style={{ color: pColor, width: '36px', textAlign: 'right' }}>{percentValue}%</span>}
        </div>
      </div>
      <div className="flex justify-end text-[11px] text-[#9CA3AF] -mt-1 pr-[40px]">
        {subBottomText}
      </div>
    </div>
  );
}

function GroupedBarChart({ data }: { data: any[] }) {
  const maxVal = Math.max(...data.map(d => Math.max(d.visited, d.times)));
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <div className="flex justify-end mb-4 space-x-4">
        <div className="flex items-center"><div className="w-2 h-2 rounded-[2px] bg-[#2563EB] mr-1.5"></div><span className="text-[12px] text-[#6B7280]">已拜访家数</span></div>
        <div className="flex items-center"><div className="w-2 h-2 rounded-[2px] bg-[#06B6D4] mr-1.5"></div><span className="text-[12px] text-[#6B7280]">次数</span></div>
      </div>
      <div className="flex h-[160px] items-end justify-between px-2">
        {data.map((item, i) => {
          const h1 = mounted && maxVal > 0 ? (item.visited / maxVal) * 120 : 0;
          const h2 = mounted && maxVal > 0 ? (item.times / maxVal) * 120 : 0;
          let pColor = '#EF4444';
          if (item.visitedRate >= 80) pColor = '#10B981';
          else if (item.visitedRate >= 50) pColor = '#F97316';
          
          return (
            <div key={i} className="flex flex-col items-center flex-1 min-w-0">
              <div className="flex items-end space-x-1 h-[120px] w-full justify-center relative">
                <div className="w-[40%] max-w-[28px] bg-[#2563EB] rounded-t-[4px] relative transition-all duration-400 ease-out" style={{ height: `${h1}px` }}>
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[11px] text-[#6B7280] whitespace-nowrap">{item.visited === 0 ? '-' : item.visited}</div>
                </div>
                <div className="w-[40%] max-w-[28px] bg-[#06B6D4] rounded-t-[4px] relative transition-all duration-400 ease-out" style={{ height: `${h2}px` }}>
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[11px] text-[#6B7280] whitespace-nowrap">{item.times === 0 ? '-' : item.times}</div>
                </div>
              </div>
              <div className="text-[12px] font-bold text-[#111827] mt-3 mb-1">{item.level}</div>
              <div className="flex flex-col items-center w-full text-center px-0.5">
                <div className="text-[10px] text-[#6B7280] leading-[1.4] w-full">
                  <div className="whitespace-nowrap scale-90 origin-top">目标{item.target}家 <span style={{color: pColor}}>已访{item.visitedRate}%</span></div>
                  <div className="text-[10px] text-[#9CA3AF] mt-0.5 whitespace-nowrap scale-[0.85] origin-top">
                    家{item.visitedShare}% · 次{item.timesShare}%
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StackedBarChart({ data }: { data: any[] }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const [hiddenLevels, setHiddenLevels] = useState<string[]>([]);
  const toggleLevel = (level: string) => {
    setHiddenLevels(prev => prev.includes(level) ? prev.filter(l => l !== level) : [...prev, level]);
  };

  const levels = ['A', 'B', 'C', 'D', '未定级'];
  const colors = [...CHART_COLORS.slice(0,4), '#9CA3AF'];

  const maxTotal = Math.max(...data.map(d => {
    let total = 0;
    levels.forEach(l => { if (!hiddenLevels.includes(l)) total += d[l] || 0; });
    return total;
  }));

  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-3 mb-6 px-1">
        {levels.map((l, i) => (
          <div key={l} className="flex items-center cursor-pointer" onClick={() => toggleLevel(l)} style={{ opacity: hiddenLevels.includes(l) ? 0.4 : 1 }}>
            <div className="w-2 h-2 rounded-[2px] mr-1.5" style={{ backgroundColor: colors[i] }}></div>
            <span className="text-[12px] text-[#6B7280]">{l}</span>
          </div>
        ))}
      </div>
      <div className="flex h-[140px] items-end justify-between px-2">
        {data.map((item, i) => {
          let total = 0;
          levels.forEach(l => { if (!hiddenLevels.includes(l)) total += item[l] || 0; });
          const isZeroFreq = item.freq === '0次';
          
          return (
            <div key={i} className="flex flex-col items-center flex-1">
              <div className="w-[32px] h-[100px] relative flex flex-col-reverse justify-start">
                <div className={`absolute inset-0 rounded-t-[4px] ${isZeroFreq ? 'bg-[#F3F4F6] opacity-50' : 'bg-transparent'}`}></div>
                {levels.map((l, j) => {
                  if (hiddenLevels.includes(l)) return null;
                  const val = item[l] || 0;
                  const h = mounted && maxTotal > 0 ? (val / maxTotal) * 100 : 0;
                  if (h === 0) return null;
                  return (
                    <div key={l} className="w-full transition-all duration-400 ease-out border-b-[2px] border-white last:border-b-0 rounded-[2px]" style={{ height: `${h}px`, backgroundColor: colors[j] }}></div>
                  );
                })}
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[13px] font-bold text-[#111827]">{total}</div>
              </div>
              <div className="text-[12px] text-[#111827] mt-2">{item.freq}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MetricCard({ title, value, unit, color, isFull = false, isRed = false, onClick, extra, noArrow = false, isGray = false }: any) {
  return (
    <div 
      className={`bg-white border border-[#E5E7EB] rounded-[12px] p-[12px] shadow-[0_1px_2px_rgba(16,24,40,0.06)] relative 
        ${onClick && !isGray ? 'active:scale-[0.98] active:shadow-[0_2px_8px_rgba(16,24,40,0.12)] cursor-pointer' : ''}
        ${isFull ? 'col-span-2' : ''}
        ${isGray ? 'opacity-50 grayscale cursor-not-allowed' : ''}
        transition-all duration-200`}
      onClick={!isGray ? onClick : undefined}
    >
      {isRed && <div className="absolute left-0 top-3 bottom-3 w-[4px] bg-[#EF4444] rounded-r-[4px]"></div>}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center">
          {!isRed && color && <div className="w-[8px] h-[8px] shrink-0 mr-1.5 rounded-[2px]" style={{ backgroundColor: color }}></div>}
          <div className="text-[13px] text-[#6B7280]">{title}</div>
        </div>
        {extra}
      </div>
      <div className="flex items-baseline mt-[4px]">
        <div className={`text-[22px] font-bold ${isRed ? (value === 0 || value === '0' ? 'text-[#10B981]' : 'text-[#EF4444]') : 'text-[#111827]'}`}>{value}</div>
        <div className="text-[12px] text-[#9CA3AF] ml-1">{unit}</div>
      </div>
      {onClick && !noArrow && !isGray && <div className="absolute right-2 bottom-2 text-[#9CA3AF] font-serif text-[16px] leading-none">›</div>}
    </div>
  );
}

export function Analysis() {
  const { setActiveSubView, toast } = useApp();
  const [viewType, setViewType] = useState<'personal' | 'team'>('personal');
  const [timeRange, setTimeRange] = useState('本月');

  return (
    <div className="h-full flex flex-col bg-[#F3F4F6] relative">
      <div className="bg-white px-4 pt-12 pb-3 border-b border-gray-100 shrink-0 z-10">
        <div className="flex justify-center mb-1">
          <div className="flex bg-[#F3F4F6] p-[3px] rounded-[8px] w-[200px]">
            <button
              onClick={() => setViewType('personal')}
              className={`flex-1 py-1.5 text-[14px] font-medium rounded-[6px] transition-all ${
                viewType === 'personal' ? 'bg-white text-[#2563EB] shadow-[0_1px_2px_rgba(16,24,40,0.06)]' : 'text-[#6B7280]'
              }`}
            >
              个人视图
            </button>
            <button
              onClick={() => setViewType('team')}
              className={`flex-1 py-1.5 text-[14px] font-medium rounded-[6px] transition-all ${
                viewType === 'team' ? 'bg-white text-[#2563EB] shadow-[0_1px_2px_rgba(16,24,40,0.06)]' : 'text-[#6B7280]'
              }`}
            >
              团队视图
            </button>
          </div>
        </div>
      </div>
      {viewType === 'personal' ? <PersonalView timeRange={timeRange} setTimeRange={setTimeRange} /> : <TeamView timeRange={timeRange} setTimeRange={setTimeRange} />}
    </div>
  );
}

function PersonalView({ timeRange, setTimeRange }: any) {
  const { setActiveSubView, toast } = useApp();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const handleRefresh = () => { toast('数据已刷新'); };

  return (
    <div className={`flex-1 flex flex-col overflow-hidden transition-opacity duration-200 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      <div className="px-4 py-3 flex justify-between shrink-0 items-center">
        <button className="flex items-center text-[14px] font-medium text-[#111827] bg-white px-3 py-1.5 rounded-[6px] border border-[#E5E7EB] shadow-[0_1px_2px_rgba(16,24,40,0.06)] active:bg-gray-50">
          {timeRange} <ChevronDown size={14} className="ml-1 text-[#6B7280]" />
        </button>
        <button onClick={handleRefresh} className="p-1.5 text-[#6B7280] hover:text-[#111827] bg-white rounded-[6px] border border-[#E5E7EB] shadow-[0_1px_2px_rgba(16,24,40,0.06)] active:bg-gray-50">
          <RefreshCw size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-24 px-4 space-y-4">
        {/* 1. 个人完成情况 */}
        <div className="bg-white border border-[#E5E7EB] rounded-[12px] shadow-[0_1px_2px_rgba(16,24,40,0.06)] p-3">
          <div className="grid grid-cols-2 gap-3">
            <MetricCard title="今日有效拜访" value={6} unit="人" color={CHART_COLORS[0]} onClick={() => toast('跳转')} />
            <MetricCard title="本月累计有效" value={36} unit="人" color={CHART_COLORS[1]} onClick={() => toast('跳转')} />
            <MetricCard title="拜访天数" value={10} unit="天" color={CHART_COLORS[2]} onClick={() => toast('跳转')} />
            <MetricCard title="目标商业客户次数" value={36} unit="次" color={CHART_COLORS[3]} onClick={() => toast('跳转')} />
            <MetricCard title="联系人人次" value={72} unit="人次" color={CHART_COLORS[4]} onClick={() => toast('跳转')} />
            <MetricCard title="日均人次" value={7.2} unit="人次" color={CHART_COLORS[0]} onClick={() => toast('跳转')} />
            <MetricCard 
              title="本月累计无效拜访" value={9} unit="次" isFull isRed 
              extra={<span className="text-[10px] text-[#2563EB]">补填总结</span>}
              onClick={() => toast('跳转补填')} 
            />
          </div>
          <div className="text-[11px] text-[#9CA3AF] text-center mt-3">全部为有效口径，有效拜访需提交记录且总结非空，有效协访同理</div>
        </div>

        {/* 2. 商业客户拜访情况 */}
        <div className="bg-white border border-[#E5E7EB] rounded-[12px] shadow-[0_1px_2px_rgba(16,24,40,0.06)] p-4">
          <h3 className="text-[14px] font-bold text-[#111827] mb-4">商业客户拜访情况</h3>
          <GroupedBarChart data={[
            { level: '三级', target: 15, visited: 12, visitedRate: 80, visitedShare: 48, times: 32, timesShare: 53 },
            { level: '二级', target: 12, visited: 8, visitedRate: 66, visitedShare: 32, times: 18, timesShare: 30 },
            { level: '其它', target: 10, visited: 5, visitedRate: 50, visitedShare: 20, times: 10, timesShare: 17 },
          ]} />
        </div>

        {/* 3. 联系人拜访情况 */}
        <div className="bg-white border border-[#E5E7EB] rounded-[12px] shadow-[0_1px_2px_rgba(16,24,40,0.06)] p-4">
          <h3 className="text-[14px] font-bold text-[#111827] mb-4">联系人拜访情况</h3>
          <div className="mb-6">
            <HorizontalBar label="A" val={12} max={12} color={CHART_COLORS[0]} subRightText="38人次" subBottomText="目标 15人 · 人数占比 30% · 人次占比 33%" showPercent percentValue={80} />
            <HorizontalBar label="B" val={10} max={12} color={CHART_COLORS[0]} subRightText="26人次" subBottomText="目标 12人 · 人数占比 25% · 人次占比 22%" showPercent percentValue={83} />
            <HorizontalBar label="C" val={8} max={12} color={CHART_COLORS[0]} subRightText="20人次" subBottomText="目标 10人 · 人数占比 20% · 人次占比 17%" showPercent percentValue={80} />
            <HorizontalBar label="D" val={5} max={12} color={CHART_COLORS[0]} subRightText="12人次" subBottomText="目标 10人 · 人数占比 12% · 人次占比 10%" showPercent percentValue={50} />
            <HorizontalBar label="未定级" val={6} max={12} color="#9CA3AF" subRightText="19人次" subBottomText="目标 10人 · 人数占比 15% · 人次占比 16%" showPercent percentValue={60} />
          </div>
          <div className="border-t border-[#F3F4F6] pt-4">
            <StackedBarChart data={[
              { freq: '≥4次', 'A': 5, 'B': 3, 'C': 2, 'D': 0, '未定级': 1 },
              { freq: '3次', 'A': 4, 'B': 4, 'C': 3, 'D': 1, '未定级': 2 },
              { freq: '2次', 'A': 2, 'B': 2, 'C': 2, 'D': 2, '未定级': 2 },
              { freq: '1次', 'A': 1, 'B': 1, 'C': 1, 'D': 2, '未定级': 1 },
              { freq: '0次', 'A': 3, 'B': 2, 'C': 2, 'D': 5, '未定级': 4 },
            ]} />
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamView({ timeRange, setTimeRange }: any) {
  const { setActiveSubView, toast } = useApp();
  const [mounted, setMounted] = useState(false);
  const [expandedRegion, setExpandedRegion] = useState<string | null>('省区A');
  
  useEffect(() => { setMounted(true); }, []);
  const handleRefresh = () => { toast('数据已刷新'); };

  return (
    <div className={`flex-1 flex flex-col overflow-hidden transition-opacity duration-200 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      <div className="px-4 py-3 flex space-x-2 shrink-0 border-b border-[#F3F4F6] items-center">
        <button className="flex-1 flex items-center justify-center text-[13px] font-medium text-[#111827] bg-white py-1.5 rounded-[6px] border border-[#E5E7EB] shadow-[0_1px_2px_rgba(16,24,40,0.06)] active:bg-gray-50">
          全部省区 <ChevronDown size={14} className="ml-1 text-[#6B7280]" />
        </button>
        <button className="flex-1 flex items-center justify-center text-[13px] font-medium text-[#111827] bg-white py-1.5 rounded-[6px] border border-[#E5E7EB] shadow-[0_1px_2px_rgba(16,24,40,0.06)] active:bg-gray-50">
          全部地区 <ChevronDown size={14} className="ml-1 text-[#6B7280]" />
        </button>
        <button className="flex-1 flex items-center justify-center text-[13px] font-medium text-[#111827] bg-white py-1.5 rounded-[6px] border border-[#E5E7EB] shadow-[0_1px_2px_rgba(16,24,40,0.06)] active:bg-gray-50">
          {timeRange} <ChevronDown size={14} className="ml-1 text-[#6B7280]" />
        </button>
        <button onClick={handleRefresh} className="p-1.5 text-[#6B7280] hover:text-[#111827] bg-white rounded-[6px] border border-[#E5E7EB] shadow-[0_1px_2px_rgba(16,24,40,0.06)] active:bg-gray-50">
          <RefreshCw size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-24 px-4 space-y-4 pt-4">
        {/* 1. 商业客户拜访情况 */}
        <div className="bg-white border border-[#E5E7EB] rounded-[12px] shadow-[0_1px_2px_rgba(16,24,40,0.06)] p-3">
          <h3 className="text-[14px] font-bold text-[#111827] mb-3 ml-1">商业客户拜访情况</h3>
          <div className="grid grid-cols-2 gap-3">
            <MetricCard title="目标商业客户总数" value={20} unit="家" color={CHART_COLORS[0]} />
            <MetricCard title="已拜访目标商业客户" value={15} unit="家" color={CHART_COLORS[1]} />
            <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-[12px] cursor-pointer active:scale-[0.98] transition-all" onClick={() => toast('跳转')}>
              <div className="flex items-center mb-2">
                <div className="w-[8px] h-[8px] shrink-0 mr-1.5 rounded-[2px] bg-[#10B981]"></div>
                <div className="text-[13px] text-[#6B7280]">目标商业客户覆盖率</div>
              </div>
              <div className="flex justify-center my-2">
                <SingleDonut rate={75} size={76} thickness={6} textSize={16} label="已拜访 15/20 家" />
              </div>
            </div>
            <MetricCard title="人均拜访家数" value={5.2} unit="家" color={CHART_COLORS[3]} onClick={() => toast('跳转')} />
          </div>
        </div>

        {/* 2. 联系人拜访情况 */}
        <div className="bg-white border border-[#E5E7EB] rounded-[12px] shadow-[0_1px_2px_rgba(16,24,40,0.06)] p-3">
          <h3 className="text-[14px] font-bold text-[#111827] mb-3 ml-1">联系人拜访情况</h3>
          <div className="grid grid-cols-2 gap-3">
            <MetricCard title="目标联系人总数" value={40} unit="人" color={CHART_COLORS[0]} />
            <MetricCard title="已拜访联系人人数" value={30} unit="人" color={CHART_COLORS[1]} />
            <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-[12px] cursor-pointer active:scale-[0.98] transition-all" onClick={() => toast('跳转')}>
              <div className="flex items-center mb-1">
                <div className="w-[8px] h-[8px] shrink-0 mr-1.5 rounded-[2px] bg-[#F97316]"></div>
                <div className="text-[13px] text-[#6B7280]">联系人拜访占比</div>
              </div>
              <div className="flex items-baseline mt-[4px] justify-between">
                <div className="text-[22px] font-bold text-[#F97316]">75%</div>
                <div className="w-[40%] h-[6px] bg-[#F3F4F6] rounded-full overflow-hidden">
                  <div className="h-full bg-[#F97316] rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className="absolute right-2 bottom-2 text-[#9CA3AF] font-serif text-[16px] leading-none">›</div>
            </div>
            <MetricCard title="人均拜访人数" value={6.2} unit="人" color={CHART_COLORS[3]} onClick={() => toast('跳转')} />
            <MetricCard title="人均拜访人次" value={8.6} unit="人次" color={CHART_COLORS[4]} isFull onClick={() => toast('跳转')} />
          </div>
        </div>

        {/* 3. 商业客户级别拜访情况 */}
        <div className="bg-white border border-[#E5E7EB] rounded-[12px] shadow-[0_1px_2px_rgba(16,24,40,0.06)] p-4">
          <h3 className="text-[14px] font-bold text-[#111827] mb-4">商业客户级别拜访情况</h3>
          <GroupedBarChart data={[
            { level: '三级', target: 150, visited: 120, visitedRate: 80, visitedShare: 48, times: 320, timesShare: 53 },
            { level: '二级', target: 120, visited: 80, visitedRate: 66, visitedShare: 32, times: 180, timesShare: 30 },
            { level: '其它', target: 100, visited: 50, visitedRate: 50, visitedShare: 20, times: 100, timesShare: 17 },
          ]} />
        </div>

        {/* 4. 联系人等级拜访情况 */}
        <div className="bg-white border border-[#E5E7EB] rounded-[12px] shadow-[0_1px_2px_rgba(16,24,40,0.06)] p-4">
          <h3 className="text-[14px] font-bold text-[#111827] mb-4">联系人等级拜访情况</h3>
          <div className="mb-6">
            <HorizontalBar label="A" val={120} max={120} color={CHART_COLORS[0]} subRightText="380人次" subBottomText="目标 150人 · 人数占比 30% · 人次占比 33%" showPercent percentValue={80} />
            <HorizontalBar label="B" val={100} max={120} color={CHART_COLORS[0]} subRightText="260人次" subBottomText="目标 120人 · 人数占比 25% · 人次占比 22%" showPercent percentValue={83} />
            <HorizontalBar label="C" val={80} max={120} color={CHART_COLORS[0]} subRightText="200人次" subBottomText="目标 100人 · 人数占比 20% · 人次占比 17%" showPercent percentValue={80} />
            <HorizontalBar label="D" val={50} max={120} color={CHART_COLORS[0]} subRightText="120人次" subBottomText="目标 100人 · 人数占比 12% · 人次占比 10%" showPercent percentValue={50} />
            <HorizontalBar label="未定级" val={60} max={120} color="#9CA3AF" subRightText="190人次" subBottomText="目标 100人 · 人数占比 15% · 人次占比 16%" showPercent percentValue={60} />
          </div>
          <div className="border-t border-[#F3F4F6] pt-4">
            <StackedBarChart data={[
              { freq: '≥4次', 'A': 50, 'B': 30, 'C': 20, 'D': 0, '未定级': 10 },
              { freq: '3次', 'A': 40, 'B': 40, 'C': 30, 'D': 10, '未定级': 20 },
              { freq: '2次', 'A': 20, 'B': 20, 'C': 20, 'D': 20, '未定级': 20 },
              { freq: '1次', 'A': 10, 'B': 10, 'C': 10, 'D': 20, '未定级': 10 },
              { freq: '0次', 'A': 30, 'B': 20, 'C': 20, 'D': 50, '未定级': 40 },
            ]} />
          </div>
        </div>

        {/* 5. 行为管理 */}
        <div className="bg-white border border-[#E5E7EB] rounded-[12px] shadow-[0_1px_2px_rgba(16,24,40,0.06)] p-3">
          <h3 className="text-[14px] font-bold text-[#111827] mb-3 ml-1">行为管理</h3>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <MetricCard title="区域本月累计无效拜访" value={18} unit="次" isFull isRed onClick={() => toast('跳转')} />
            <MetricCard title="今日活跃成员" value={68} unit="人" color={CHART_COLORS[0]} />
            <MetricCard title="无拜访预警" value={12} unit="人" color={CHART_COLORS[1]} />
          </div>
          
          {/* Ranking */}
          <div className="border border-[#F3F4F6] rounded-[8px] overflow-hidden">
            <div className="flex items-center px-3 py-2 bg-[#F9FAFB] border-b border-[#F3F4F6]">
              <div className="w-[28px] mr-2"></div>
              <div className="flex-1 text-[11px] text-[#9CA3AF]">省区(地区)名称</div>
              <div className="w-[60px] text-right text-[11px] text-[#9CA3AF] mr-2">拜访人数</div>
              <div className="w-[40px] text-right text-[11px] text-[#9CA3AF] mr-6">下级数</div>
            </div>
            
            {/* Row 1 */}
            <div>
              <div className="flex items-center px-3 h-[48px] border-b border-[#F3F4F6] cursor-pointer bg-white active:bg-gray-50" onClick={() => setExpandedRegion(expandedRegion === '省区A' ? null : '省区A')}>
                <div className="w-[28px] mr-2 flex justify-center"><div className="w-[20px] h-[20px] bg-[#2563EB] text-white text-[12px] font-bold rounded-[6px] flex items-center justify-center">1</div></div>
                <div className="flex-1">
                  <div className="text-[13px] text-[#111827]">省区A</div>
                  <div className="h-[4px] bg-[#F3F4F6] rounded-full mt-1 w-full"><div className="h-full bg-[#E5E7EB] rounded-full" style={{ width: '100%' }}></div></div>
                </div>
                <div className="w-[60px] text-right text-[13px] font-bold text-[#111827] mr-2">1,280</div>
                <div className="w-[40px] text-right text-[11px] text-[#9CA3AF] mr-2">3 地区</div>
                <div className="w-[16px] text-center text-[#9CA3AF] transition-transform duration-200" style={{ transform: expandedRegion === '省区A' ? 'rotate(90deg)' : 'rotate(0)' }}><ChevronRight size={16} /></div>
              </div>
              <div className={`overflow-hidden transition-all duration-200 ease-in-out ${expandedRegion === '省区A' ? 'max-h-[200px]' : 'max-h-0'}`}>
                {/* District Rows */}
                {[
                  { rank: 1, name: '北京地区', val: 560, reps: 15, isMe: false },
                  { rank: 2, name: '天津地区', val: 420, reps: 12, isMe: true },
                  { rank: 3, name: '河北地区', val: 300, reps: 8, isMe: false },
                ].map((d, i) => (
                  <div key={i} className={`flex items-center pl-8 pr-3 h-[36px] border-b border-[#F3F4F6] cursor-pointer ${d.isMe ? 'bg-[#EFF6FF]' : 'bg-[#FAFAFA]'}`} onClick={() => toast('跳转')}>
                    <div className="w-[20px] mr-2 text-center text-[12px] text-[#9CA3AF]">{d.rank}</div>
                    <div className="flex-1 text-[13px] text-[#111827] truncate mr-2">{d.name} {d.isMe && <span className="ml-1 bg-[#2563EB] text-white text-[10px] px-1 rounded">我</span>}</div>
                    <div className="w-[40px] text-right text-[12px] font-bold text-[#111827] mr-2">{d.val}</div>
                    <div className="w-[40px] text-right text-[11px] text-[#9CA3AF] mr-[18px]">{d.reps} 人</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 */}
            <div>
              <div className="flex items-center px-3 h-[48px] border-b border-[#F3F4F6] cursor-pointer bg-white active:bg-gray-50" onClick={() => setExpandedRegion(expandedRegion === '省区B' ? null : '省区B')}>
                <div className="w-[28px] mr-2 flex justify-center"><div className="w-[20px] h-[20px] bg-[#9CA3AF] text-white text-[12px] font-bold rounded-[6px] flex items-center justify-center">2</div></div>
                <div className="flex-1">
                  <div className="text-[13px] text-[#111827]">省区B</div>
                  <div className="h-[4px] bg-[#F3F4F6] rounded-full mt-1 w-full"><div className="h-full bg-[#E5E7EB] rounded-full" style={{ width: '80%' }}></div></div>
                </div>
                <div className="w-[60px] text-right text-[13px] font-bold text-[#111827] mr-2">950</div>
                <div className="w-[40px] text-right text-[11px] text-[#9CA3AF] mr-2">2 地区</div>
                <div className="w-[16px] text-center text-[#9CA3AF] transition-transform duration-200" style={{ transform: expandedRegion === '省区B' ? 'rotate(90deg)' : 'rotate(0)' }}><ChevronRight size={16} /></div>
              </div>
              <div className={`overflow-hidden transition-all duration-200 ease-in-out ${expandedRegion === '省区B' ? 'max-h-[200px]' : 'max-h-0'}`}>
                <div className="flex items-center pl-8 pr-3 h-[36px] border-b border-[#F3F4F6] cursor-pointer bg-[#FAFAFA]" onClick={() => toast('跳转')}>
                  <div className="w-[20px] mr-2 text-center text-[12px] text-[#9CA3AF]">1</div>
                  <div className="flex-1 text-[13px] text-[#111827] truncate mr-2">上海地区</div>
                  <div className="w-[40px] text-right text-[12px] font-bold text-[#111827] mr-2">550</div>
                  <div className="w-[40px] text-right text-[11px] text-[#9CA3AF] mr-[18px]">20 人</div>
                </div>
              </div>
            </div>

            {/* Row 3 */}
            <div className="flex items-center px-3 h-[48px] bg-white">
              <div className="w-[28px] mr-2 flex justify-center"><div className="w-[20px] h-[20px] bg-[#F97316] text-white text-[12px] font-bold rounded-[6px] flex items-center justify-center">3</div></div>
              <div className="flex-1">
                <div className="text-[13px] text-[#111827]">省区C</div>
                <div className="h-[4px] bg-[#F3F4F6] rounded-full mt-1 w-full"><div className="h-full bg-[#E5E7EB] rounded-full" style={{ width: '60%' }}></div></div>
              </div>
              <div className="w-[60px] text-right text-[13px] font-bold text-[#111827] mr-2">720</div>
              <div className="w-[40px] text-right text-[11px] text-[#9CA3AF] mr-2">0 地区</div>
              <div className="w-[16px]"></div>
            </div>
          </div>
        </div>

        {/* 6. 个人协访管理 */}
        <div className="bg-white border border-[#E5E7EB] rounded-[12px] shadow-[0_1px_2px_rgba(16,24,40,0.06)] p-3">
          <h3 className="text-[14px] font-bold text-[#111827] mb-3 ml-1">个人协访管理（当前用户）</h3>
          <div className="grid grid-cols-3 gap-2 mb-4">
            <MetricCard title="在岗" value={55} unit="人" color={CHART_COLORS[0]} noArrow />
            <MetricCard title="协访" value={25} unit="人" color={CHART_COLORS[1]} noArrow />
            <MetricCard title="覆盖率" value="45" unit="%" color={CHART_COLORS[2]} noArrow />
          </div>

          <div className="flex items-center justify-between px-1 mb-3">
            <div className="flex items-center">
              <div className="w-[36px] h-[36px] rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center text-[16px] font-bold mr-2 border border-[#BFDBFE]">张</div>
              <div>
                <div className="text-[14px] font-bold text-[#111827]">张明</div>
                <div className="text-[12px] text-[#6B7280]">我 · 地区经理</div>
              </div>
            </div>
            <button className="text-[12px] text-[#2563EB] flex items-center" onClick={() => toast('跳转记录')}>
              查看我的拜访记录 <ChevronRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <MetricCard title="拜访天数" value={10} unit="天" color="#2563EB" extra={<span className="text-[10px] text-[#9CA3AF]">含协访</span>} onClick={() => toast('跳转')} />
            <MetricCard title="协访天数" value={2} unit="天" color="#06B6D4" onClick={() => toast('跳转')} />
            
            <MetricCard title="拜访天数" value={8} unit="天" color="#8B5CF6" extra={<span className="text-[10px] text-[#9CA3AF]">不含协访</span>} onClick={() => toast('跳转')} />
            <MetricCard title="拜访商业客户" value={5} unit="家" color="#8B5CF6" onClick={() => toast('跳转')} />
            
            <MetricCard title="协访商业客户" value={2} unit="家" color="#10B981" onClick={() => toast('跳转')} />
            <MetricCard title="拜访次数" value={8} unit="次" color="#8B5CF6" onClick={() => toast('跳转')} />
            
            <MetricCard title="协访商业客户次数" value={2} unit="次" color="#06B6D4" isFull onClick={() => toast('跳转')} />
          </div>
        </div>

      </div>
    </div>
  );
}
