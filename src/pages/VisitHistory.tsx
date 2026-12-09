import React, { useState } from 'react';
import { ChevronLeft, Search, ChevronDown, ChevronUp, Copy, Sparkles, Pin } from 'lucide-react';
import { useApp } from '../store';
import { AiSuggestionSheet } from '../components/AiSuggestionSheet';

export function VisitHistory() {
  const { setActiveSubView, setFormContext } = useApp() as any;
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [showAI, setShowAI] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const allRecords = [
    {
      id: 1,
      hcp: '张明',
      title: '采购经理',
      hospital: '广东九州通',
      department: '采购部',
      visitMode: '现场', // 💻 线上 / 🏥 现场
      purpose: '业务运营', // 业务运营/客情维护/业务运营/业务赋能
      date: '今天 10:00',
      duration: '45分钟',
      status: '已提交', // 已提交 / 草稿
      group: '今天', // 今天 / 昨天 / 本周 / 更早
      filterGroup: 'this_week', // 'this_week' / 'this_month' / 'last_month'
      goalOutcome: '完全达成', // 🏆完全达成/✅部分达成/⚠️未达成/🌟超出预期
      attitude: '积极', // 😊积极 / 😐中性 / 😟消极 / —未表态
      products: ['嘉林·某产品A', '嘉林·某产品B'],
      summary: '介绍了新产品在心力衰竭治疗中的临床获益，张主任表示高度认可，并表示将会在后续病例中尝试该方案。目前部门里有两名患者很适合新疗法，打算下周开处方。',
      docs: '传递 2 份学术资料（临床指南、病例分享）',
      digital: '企微分享 1 篇推文，已阅读',
      followUps: 2,
    },
    {
      id: 7,
      hcp: '李林',
      title: '采购经理',
      hospital: '广东九州通',
      department: '采购部',
      visitMode: '现场',
      purpose: '业务赋能',
      date: '今天 09:15',
      duration: '20分钟',
      status: '已提交',
      group: '今天',
      filterGroup: 'this_week',
      goalOutcome: '完全达成',
      attitude: '积极',
      products: ['嘉林·某产品A'],
      commType: '会前邀约',
      inviteResult: '接受邀请',
      rejectReason: '',
      meetingTheme: '嘉林·心血管规范化治疗部门研讨会',
      meetingExtraNotes: '李主任爽快答应了下周的学术邀约，并表示会亲自宣讲。',
      summary: '会前邀约沟通。李主任对下周的规范化治疗部门研讨会非常支持，已口头承诺接受邀请，并确认会准时参加。',
      docs: '传递部门会日程方案与邀请函',
      digital: '企微发送会议地址定位',
      followUps: 0,
    },
    {
      id: 2,
      hcp: '李华',
      title: '副采购经理',
      hospital: '广东九州通',
      department: '业务部',
      visitMode: '现场',
      purpose: '业务运营',
      date: '昨天 15:30',
      duration: '30分钟',
      status: '草稿',
      group: '昨天',
      filterGroup: 'this_week',
      goalOutcome: '部分达成',
      attitude: '中性',
      products: ['嘉林·某产品A'],
      summary: '进行常规拜访沟通。重点讨论了下个月部门学术会的筹备工作，李主任建议以多中心临床病例讨论为主，尽量减少单纯商业宣传，以提升学术价值。',
      docs: '传递 1 份病例学术手册',
      digital: '',
      followUps: 0,
    },
    {
      id: 8,
      hcp: '陈娟',
      title: '副采购经理',
      hospital: '国药控股广东',
      department: '采购部',
      visitMode: '线上',
      purpose: '业务赋能',
      date: '昨天 11:45',
      duration: '35分钟',
      status: '已提交',
      group: '昨天',
      filterGroup: 'this_week',
      goalOutcome: '超出预期',
      attitude: '积极',
      products: ['嘉林·某产品B'],
      commType: '会后跟进',
      followupContent: ['满意度跟进', '建议收集'],
      meetingExtraNotes: '收集到3位联系人对学术会议的积极反馈，满意度极高。',
      summary: '会后跟进。陈主任表示昨天的病例讨论会形式生动、内容充实，部门青年医师获益良多，对此次研讨会非常满意。',
      docs: '',
      digital: '分享会上专家发言录音及PPT讲义',
      followUps: 1,
    },
    {
      id: 3,
      hcp: '陈磊',
      title: '采购专员',
      hospital: '国药控股广东',
      department: '质管部',
      visitMode: '线上',
      purpose: '业务运营',
      date: '本周二 09:15',
      duration: '15分钟',
      status: '已提交',
      group: '本周',
      filterGroup: 'this_week',
      goalOutcome: '完全达成',
      attitude: '积极',
      products: [],
      summary: '通过线上企微视频会议向陈联系人传达了最新的呼吸疾病诊疗共识。陈联系人对其中关于联合用药的推荐级别非常关注，后续需要提供指南原文。',
      docs: '',
      digital: '企微分享 1 篇诊疗指南解读推文，已阅读',
      followUps: 1,
    },
    {
      id: 4,
      hcp: '王伟',
      title: '采购经理',
      hospital: '华润广东医药',
      department: '采购部',
      visitMode: '现场',
      purpose: '客情维护',
      date: '上周五 14:00',
      duration: '60分钟',
      status: '已提交',
      group: '更早',
      filterGroup: 'this_month',
      goalOutcome: '超出预期',
      attitude: '积极',
      products: ['嘉林·某产品B'],
      summary: '与王主任沟通新产品进院进度。王主任透露目前部门内部意见高度一致，已经正式向药事会提交了采购申请，预计下月上会。希望能配合提供更多竞品对比报告。',
      docs: '传递 1 份进院学术申报书及临床指南',
      digital: '企微分享 3 篇文献链接',
      followUps: 0,
    },
    {
      id: 5,
      hcp: '刘洋',
      title: '副采购经理',
      hospital: '广州医药',
      department: '采购部',
      visitMode: '线上',
      purpose: '业务赋能',
      date: '上月 05-18 16:30',
      duration: '50分钟',
      status: '已提交',
      group: '更早',
      filterGroup: 'last_month',
      goalOutcome: '部分达成',
      attitude: '中性',
      products: ['嘉林·某产品A', '嘉林·某产品B'],
      commType: '会前沟通',
      meetingTheme: '病例讨论',
      conceptConfirmation: '认可',
      materialPrep: '资料已备齐',
      meetingExtraNotes: '详细介绍了即将举办的学术沙龙主题，主任对学术设计方案表示认可。',
      summary: '会前沟通。邀请刘主任参加即将举办的嘉林学术沙龙。刘主任表示时间上可能有冲突，但表示会尽量安排出席或者委派部门骨干医师参加，对沙龙主题很感兴趣。',
      docs: '传递沙龙电子邀请函及日程安排',
      digital: '企微分享沙龙推文链接',
      followUps: 0,
    },
    {
      id: 6,
      hcp: '张明',
      title: '采购经理',
      hospital: '广东九州通',
      department: '采购部',
      visitMode: '现场',
      purpose: '业务运营',
      date: '上月 05-10 11:15',
      duration: '40分钟',
      status: '已提交',
      group: '更早',
      filterGroup: 'last_month',
      goalOutcome: '未达成',
      attitude: '消极',
      products: [],
      summary: '因患者对副作用产生疑问，临时前往商业客户进行临床反馈处理。张主任情绪较为急躁，抱怨新药的某些副作用发生率偏高，详细解答后仍持保留态度。',
      docs: '传递安全性及不良反应管理文献',
      digital: '',
      followUps: 2,
    }
  ];

  const filteredRecords = allRecords.filter(r => {
    // Search filter
    const matchesSearch = search.trim() === '' || 
      r.hcp.toLowerCase().includes(search.toLowerCase()) || 
      r.hospital.toLowerCase().includes(search.toLowerCase()) || 
      r.department.toLowerCase().includes(search.toLowerCase());
      
    if (!matchesSearch) return false;

    // Filter selector
    if (filter === 'this_week') {
      return r.filterGroup === 'this_week';
    } else if (filter === 'this_month') {
      return r.filterGroup === 'this_week' || r.filterGroup === 'this_month';
    } else if (filter === 'last_month') {
      return r.filterGroup === 'last_month';
    }
    return true; // 'all'
  });

  const toggleGroup = (group: string) => {
    setCollapsedGroups(prev => ({ ...prev, [group]: !prev[group] }));
  };

  // Grouped by custom dates order: 今天, 昨天, 本周, 更早
  const groupsOrder = ['今天', '昨天', '本周', '更早'];
  
  const groupedRecords = filteredRecords.reduce((acc, record) => {
    if (!acc[record.group]) acc[record.group] = [];
    acc[record.group].push(record);
    return acc;
  }, {} as Record<string, typeof allRecords>);

  const handleCopy = (record: any) => {
    setFormContext({
      source: '从历史拜访复制',
      hospital: record.hospital,
      department: record.department,
      doctors: [record.hcp],
      purpose: record.purpose,
      date: new Date().toISOString().split('T')[0],
    });
    setActiveSubView('create-plan');
  };

  return (
    <div className="absolute inset-0 bg-gray-50 flex flex-col z-50">
      {/* 页面标题 + 返回按钮 */}
      <div className="bg-white px-4 pt-12 pb-3 shadow-sm border-b border-gray-100 flex items-center shrink-0">
        <button onClick={() => setActiveSubView('main')} className="p-2 -ml-2 mr-2 text-gray-600 cursor-pointer">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold text-gray-900">我的拜访记录</h2>
      </div>

      {/* 顶部汇总栏 */}
      <div className="bg-white px-4 py-3 flex text-xs text-gray-500 justify-between shadow-sm border-b border-gray-100 items-center z-10 relative shrink-0">
        <div className="flex-1 text-center border-r border-gray-100 last:border-r-0 py-0.5">
          <span className="block text-[10px] text-gray-400 mb-0.5 font-medium">本月已拜访</span>
          <span className="font-extrabold text-gray-900 text-sm">35 <span className="text-[10px] font-normal text-gray-500">次</span></span>
        </div>
        <div className="flex-1 text-center border-r border-gray-100 last:border-r-0 py-0.5">
          <span className="block text-[10px] text-gray-400 mb-0.5 font-medium">覆盖</span>
          <span className="font-extrabold text-gray-900 text-sm">28 <span className="text-[10px] font-normal text-gray-500">家商业客户</span></span>
        </div>
        <div className="flex-1 text-center last:border-r-0 py-0.5">
          <span className="block text-[10px] text-gray-400 mb-0.5 font-medium">累计时长</span>
          <span className="font-extrabold text-gray-900 text-sm">23.5 <span className="text-[10px] font-normal text-gray-500">小时</span></span>
        </div>
      </div>

      {/* 搜索框 */}
      <div className="bg-white px-4 py-2 border-b border-gray-100 z-10 relative shrink-0">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="搜索商业客户 / 联系人 / 部门"
            className="w-full bg-gray-50 border border-transparent rounded-xl pl-9 pr-4 py-2 text-xs outline-none focus:bg-white focus:border-primary-500 focus:ring-1 focus:ring-primary-500 text-gray-700 transition-all duration-200"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* 分段控制器 */}
      <div className="bg-white px-4 py-2.5 border-b border-gray-100 z-10 relative shrink-0">
        <div className="bg-gray-100 p-1 rounded-xl flex">
          {['all', 'this_week', 'this_month', 'last_month'].map(f => {
            const labels: any = { all: '全部', this_week: '本周', this_month: '本月', last_month: '上月' };
            const isSelected = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`flex-1 text-center py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  isSelected 
                    ? 'bg-white text-primary-600 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {labels[f]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 列表形式 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {filteredRecords.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex flex-col items-center justify-center mb-4 border border-gray-200">
              <span className="text-4xl">📝</span>
            </div>
            <p className="text-sm font-semibold text-gray-700 mb-1">暂无拜访记录</p>
            <p className="text-xs text-gray-400 max-w-[240px] leading-relaxed">暂无拜访记录，完成首次拜访后此处将显示历史记录</p>
          </div>
        ) : (
          <div className="space-y-6">
            {groupsOrder.map((groupName) => {
              const records = groupedRecords[groupName] || [];
              if (records.length === 0) return null;
              const isCollapsed = !!collapsedGroups[groupName];

              return (
                <div key={groupName} className="space-y-3">
                  <div 
                    className="flex items-center justify-between cursor-pointer py-1 select-none"
                    onClick={() => toggleGroup(groupName)}
                  >
                    <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase flex items-center">
                      {groupName} 
                      <span className="ml-2 text-[10px] font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
                        {records.length}条
                      </span>
                    </h3>
                    <div className="text-gray-400">
                      {isCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
                    </div>
                  </div>
                  
                  {!isCollapsed && (
                    <div className="space-y-3 animate-in fade-in-50 duration-200">
                      {records.map((record: any) => (
                        <RecordCard 
                          key={record.id} 
                          record={record} 
                          isExpanded={expandedId === record.id}
                          onToggle={() => setExpandedId(expandedId === record.id ? null : record.id)}
                          onShowAI={() => setShowAI(true)}
                          onGoFollowUp={() => setActiveSubView('follow-up')}
                          onCopy={() => handleCopy(record)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <AiSuggestionSheet isOpen={showAI} onClose={() => setShowAI(false)} />
    </div>
  );
}

function RecordCard({ record, isExpanded, onToggle, onShowAI, onGoFollowUp, onCopy }: any) {
  const [showFullSummary, setShowFullSummary] = useState(false);

  // When parent toggle closes, reset summary state
  React.useEffect(() => {
    if (!isExpanded) {
      setShowFullSummary(false);
    }
  }, [isExpanded]);

  const summaryText = record.summary;
  const isLongSummary = summaryText.length > 40;
  const displaySummary = showFullSummary || !isLongSummary ? summaryText : summaryText.substring(0, 40) + '…';

  // Helper for outcome label
  const getOutcomeLabel = (outcome: string) => {
    switch (outcome) {
      case '完全达成': return '🏆 完全达成';
      case '部分达成': return '✅ 部分达成';
      case '未达成': return '⚠️ 未达成';
      case '超出预期': return '🌟 超出预期';
      default: return outcome;
    }
  };

  // Helper for attitude label
  const getAttitudeLabel = (att: string) => {
    switch (att) {
      case '积极': return '😊 积极';
      case '中性': return '😐 中性';
      case '消极': return '😟 消极';
      case '未表态': return '— 未表态';
      default: return att;
    }
  };

  return (
    <div className={`bg-white rounded-2xl shadow-sm border ${isExpanded ? 'border-primary-200 ring-4 ring-primary-50/30' : 'border-gray-100'} overflow-hidden transition-all duration-300`}>
      {/* 默认收起态 */}
      <div 
        className="p-4 cursor-pointer hover:bg-gray-50/50 transition-colors"
        onClick={onToggle}
      >
        <div className="flex justify-between items-start mb-2.5">
          <div className="flex-1 pr-2">
            <div className="flex items-center flex-wrap gap-1 mb-1">
              <span className="font-extrabold text-gray-900 text-sm">{record.hcp}</span>
              <span className="text-gray-500 text-xs ml-1 font-medium">{record.hospital}</span>
              <span className="text-gray-300 text-xs font-normal">|</span>
              <span className="text-gray-500 text-[11px] bg-gray-50 px-1.5 py-0.5 rounded-md border border-gray-100 font-medium">{record.department}</span>
            </div>
            <div className="flex items-center space-x-1.5 flex-wrap mt-2">
              {record.visitMode === '线上' ? (
                <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-blue-50 text-blue-600 border border-blue-100 flex items-center space-x-0.5">
                  <span>💻</span> <span>线上</span>
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center space-x-0.5">
                  <span>🏥</span> <span>现场</span>
                </span>
              )}
              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-50 text-gray-600 border border-gray-100">
                {record.purpose}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end shrink-0">
            <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${record.status === '已提交' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
              {record.status === '已提交' ? '✅已提交' : '📝草稿'}
            </span>
          </div>
        </div>
        <div className="flex justify-between items-center text-xs text-gray-400 border-t border-gray-50 pt-2.5 mt-2.5">
          <div className="flex items-center space-x-1.5">
            <span>{record.date}</span>
            <span>·</span>
            <span>{record.duration}</span>
          </div>
          <div className="text-gray-400">
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </div>
      </div>

      {/* 点击展开 */}
      {isExpanded && (
        <div className="px-4 pb-4 pt-1.5 border-t border-gray-50 bg-gray-50/10 animate-in slide-in-from-top-2 duration-200">
          {/* 目标达成标签 + 联系人态度 */}
          <div className="flex items-center space-x-2 text-xs mb-3 flex-wrap gap-y-1">
            <span className="px-2 py-1 rounded-lg bg-white border border-gray-100 text-gray-700 font-semibold shadow-2xs">
              {getOutcomeLabel(record.goalOutcome)}
            </span>
            <span className="px-2 py-1 rounded-lg bg-white border border-gray-100 text-gray-700 font-semibold shadow-2xs">
              {getAttitudeLabel(record.attitude)}
            </span>
          </div>

          {/* 🆕 沟通产品 */}
          <div className="mb-3 text-xs flex items-center flex-wrap gap-1.5 bg-white border border-gray-100 rounded-xl p-2.5 shadow-3xs">
            <span className="text-gray-500 font-bold flex items-center shrink-0">💊 沟通产品：</span>
            {record.products && record.products.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {record.products.map((p: string) => (
                  <span key={p} className="bg-primary-50 text-primary-600 border border-primary-100 px-2 py-0.5 rounded-full font-bold text-[10px]">
                    {p}
                  </span>
                ))}
              </div>
            ) : (
              <span className="text-gray-400 font-medium">—未记录</span>
            )}
          </div>

          {/* 🆕 业务赋能专属结构化摘要行 */}
          {record.purpose === '业务赋能' && record.commType && (
            <div className="mb-3 text-xs bg-indigo-50/50 border border-indigo-100/80 rounded-xl p-3 shadow-3xs space-y-2">
              <div className="flex items-center space-x-1.5 pb-1.5 border-b border-indigo-100/50">
                <span className="text-indigo-800 font-extrabold text-[12px]">📅 业务赋能 · {record.commType}</span>
              </div>
              
              {record.commType === '会前邀约' && (
                <div className="space-y-1">
                  <p className="text-gray-700">
                    <span className="font-bold text-gray-900">邀约结果：</span>
                    <span className={`font-semibold ${record.inviteResult === '接受邀请' ? 'text-green-600' : 'text-red-500'}`}>{record.inviteResult || '—'}</span>
                  </p>
                  {record.inviteResult === '拒绝邀请' && record.rejectReason && (
                    <p className="text-gray-700">
                      <span className="font-bold text-gray-900">拒绝原因：</span>
                      <span className="text-red-500">{record.rejectReason}</span>
                    </p>
                  )}
                </div>
              )}

              {record.commType === '会前沟通' && (
                <div className="space-y-1">
                  <p className="text-gray-700">
                    <span className="font-bold text-gray-900">会议主题：</span>
                    <span className="font-medium text-gray-800 bg-white/80 px-1.5 py-0.5 rounded-md border border-indigo-50/50">{record.meetingTheme || '—'}</span>
                  </p>
                  <p className="text-gray-700 mt-1">
                    <span className="font-bold text-gray-900">观念确认：</span>
                    <span className="font-semibold text-indigo-700">{record.conceptConfirmation || '—'}</span>
                  </p>
                  <p className="text-gray-700 mt-1">
                    <span className="font-bold text-gray-900">资料准备：</span>
                    <span className="font-semibold text-indigo-700">{record.materialPrep || '—'}</span>
                  </p>
                </div>
              )}

              {record.commType === '会后跟进' && (
                <div className="space-y-1">
                  <p className="text-gray-700">
                    <span className="font-bold text-gray-900">跟进内容：</span>
                    {record.followupContent && record.followupContent.length > 0 ? (
                      <span className="inline-flex flex-wrap gap-1">
                        {record.followupContent.map((item: string) => (
                          <span key={item} className="inline-block bg-white/80 text-indigo-700 font-semibold px-1.5 py-0.5 rounded-md border border-indigo-50/50 text-[10px]">
                            {item}
                          </span>
                        ))}
                      </span>
                    ) : (
                      <span className="text-gray-400 font-medium">—未记录</span>
                    )}
                  </p>
                </div>
              )}

              {record.meetingExtraNotes && (
                <p className="text-gray-700 pt-1.5 border-t border-indigo-100/50 text-[11px] leading-relaxed">
                  <span className="font-bold text-gray-900">补充说明：</span>
                  <span className="text-gray-600 font-medium">{record.meetingExtraNotes}</span>
                </p>
              )}
            </div>
          )}

          {/* 讨论要点摘要 */}
          <div className="bg-gray-50 rounded-xl p-3 text-sm text-gray-700 leading-relaxed mb-3 border border-gray-100/60 relative">
            <span className="font-bold text-gray-900 block mb-1.5 text-xs text-gray-400">💬 讨论要点：</span>
            <span className="text-[13px] text-gray-700 font-medium leading-relaxed">{displaySummary}</span>
            {isLongSummary && (
              <button 
                onClick={(e) => { e.stopPropagation(); setShowFullSummary(!showFullSummary); }} 
                className="text-primary-600 ml-1 font-bold text-xs inline-block focus:outline-none hover:underline cursor-pointer"
              >
                {showFullSummary ? '收起' : '…展开全部'}
              </button>
            )}
          </div>

          {/* 资料传递摘要 */}
          {record.docs && (
            <div className="text-xs text-gray-600 flex items-start mb-2 bg-slate-50 border border-slate-100 rounded-xl p-2.5">
              <span className="mr-1.5">📄</span> 
              <div className="flex-1 font-medium text-gray-700">
                <span className="font-bold text-gray-900">资料传递：</span>
                <span>{record.docs}</span>
              </div>
            </div>
          )}

          {/* 数字化分享摘要 */}
          {record.digital && (
            <div className="text-xs text-gray-600 flex items-start mb-2.5 bg-slate-50 border border-slate-100 rounded-xl p-2.5">
              <span className="mr-1.5">🔗</span>
              <div className="flex-1 font-medium text-gray-700">
                <span className="font-bold text-gray-900">数字化分享：</span>
                <span>{record.digital}</span>
              </div>
            </div>
          )}

          {/* 相关待跟进链接 */}
          {record.followUps > 0 && (
            <button 
              onClick={(e) => { e.stopPropagation(); onGoFollowUp(); }}
              className="mt-2.5 mb-3 flex items-center text-xs font-bold text-orange-600 bg-orange-50/80 hover:bg-orange-100/80 border border-orange-100 px-3 py-2.5 rounded-xl transition-colors w-full cursor-pointer shadow-3xs"
            >
              <Pin size={13} className="mr-1.5 text-orange-500" />
              <span>📌 相关待跟进：{record.followUps} 项</span>
              <span className="ml-auto text-[10px] text-orange-400 font-semibold">点击跳转 &rarr;</span>
            </button>
          )}

          {/* 底部按钮 */}
          <div className="flex space-x-2.5 mt-3 pt-2.5 border-t border-gray-100">
            <button 
              onClick={(e) => { e.stopPropagation(); onShowAI(); }}
              className="flex-1 flex justify-center items-center py-2.5 bg-secondary-50 hover:bg-secondary-100 text-secondary-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              <Sparkles size={14} className="mr-1 text-secondary-600" />
              查看AI建议
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onCopy(); }}
              className="flex-1 flex justify-center items-center py-2.5 bg-primary-50 hover:bg-primary-100 text-primary-700 font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              <Copy size={14} className="mr-1 text-primary-600" />
              复制到新拜访
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
