import React, { useState } from 'react';
import { ChevronLeft, Search, Plus, MapPin, ChevronRight, AlertCircle, Calendar } from 'lucide-react';
import { useApp } from '../store';
import { BottomSheet } from '../components/ui';

export function HospitalAccess() {
  const { setActiveSubView, setFormContext } = useApp() as any;
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('priority');
  
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [hospitalSearch, setHospitalSearch] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [newProjectType, setNewProjectType] = useState('正式采购');
  const [newProjectStage, setNewProjectStage] = useState('意向');

  const projects = [
    {
      id: 1,
      hospital: '北京协和商业客户',
      level: '三甲',
      address: '北京市东城区...',
      products: ['产品A', '产品B'],
      projectType: '正式采购',
      stage: '会前沟通',
      stageIndex: 2, // 0:意向, 1:已提单, 2:会前沟通, 3:已上会, 4:已采购
      updateTime: '3 天前',
      updater: '张代表',
      managerConfirmed: true,
      decisionMakersCount: 3,
      hurdle: '主要障碍：药事会排期延迟',
      milestone: '距预计上会 15 天',
      milestoneOverdue: false
    },
    {
      id: 2,
      hospital: '北京大学第一商业客户',
      level: '三甲',
      address: '北京市西城区...',
      products: ['产品C'],
      projectType: '临时采购',
      stage: '意向',
      stageIndex: 0,
      updateTime: '1 周前',
      updater: '李代表',
      managerConfirmed: false,
      decisionMakersCount: 1,
      hurdle: null,
      milestone: '预计上会已逾期 3 天',
      milestoneOverdue: true
    }
  ];

  const stages = ['意向', '已提单', '会前沟通', '已上会', '已采购'];

  return (
    <div className="absolute inset-0 bg-gray-50 flex flex-col z-50">
      <div className="bg-white px-4 pt-12 pb-3 shadow-sm border-b flex items-center shrink-0">
        <button onClick={() => setActiveSubView('main')} className="p-2 -ml-2 mr-2 text-gray-600">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold text-gray-900 flex-1">我的进院项目</h2>
        <button onClick={() => setShowAddSheet(true)} className="p-2 -mr-2 text-primary-600">
          <Plus size={24} />
        </button>
      </div>

      <div className="bg-white px-4 py-3 flex text-xs text-gray-600 justify-between shadow-sm items-center relative z-10 w-full overflow-x-auto hide-scrollbar whitespace-nowrap">
        <span className="mr-3">全部 <span className="font-bold text-gray-900 text-sm">8</span> 项</span>
        <span className="mr-3">推进中 <span className="font-bold text-primary-600 text-sm">5</span> 项</span>
        <span className="mr-3">已采购 <span className="font-bold text-green-600 text-sm">2</span> 项</span>
        <span>本月新增 <span className="font-bold text-orange-600 text-sm">1</span> 项</span>
      </div>

      <div className="bg-white px-4 py-2 border-t flex space-x-2 relative z-10">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="搜索商业客户 / 产品"
            className="w-full bg-gray-100 rounded-lg pl-9 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select 
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-gray-100 rounded-lg px-2 py-2 text-sm text-gray-700 outline-none"
        >
          <option value="priority">按阶段优先级</option>
          <option value="recent">按最近更新</option>
          <option value="milestone">按距上会时间</option>
        </select>
      </div>

      <div className="bg-white px-4 py-2 border-b flex space-x-2 overflow-x-auto hide-scrollbar relative z-10">
        {['all', 'in_progress', 'passed', 'hold'].map(f => {
          const labels: any = { all: '全部', in_progress: '推进中', passed: '已采购', hold: '搁置' };
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium shrink-0 transition-colors ${filter === f ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'}`}
            >
              {labels[f]}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {projects.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-4xl">🏥</span>
            </div>
            <p className="text-gray-500 text-sm max-w-[200px] leading-relaxed">
              暂无进院项目，填写准入拜访记录后自动生成，或点击右上角 <span className="font-bold text-gray-700">+ 新建</span>
            </p>
          </div>
        ) : (
          projects.map(project => (
            <div 
              key={project.id} 
              onClick={() => {
                setFormContext({ projectId: project.id });
                setActiveSubView('hospital-access-detail');
              }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden active:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <div className="flex items-center mb-1">
                      <h3 className="font-bold text-gray-900 text-base mr-2">{project.hospital}</h3>
                      <span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">{project.level}</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-500">
                      <MapPin size={12} className="mr-1" />
                      {project.address}
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-gray-400 shrink-0" />
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {project.products.map(p => (
                    <span key={p} className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-full font-medium">🔵 {p}</span>
                  ))}
                  {project.projectType && (
                    <span className={`text-[10px] px-2 py-1 rounded font-medium ${project.projectType === '正式采购' ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                      {project.projectType}
                    </span>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="mb-4 flex items-center">
                  <div className="flex-1 flex items-center space-x-1 h-2 mr-3">
                    {stages.map((_, i) => (
                      <div 
                        key={i} 
                        className={`flex-1 h-full rounded-full relative overflow-hidden ${
                          i < project.stageIndex ? 'bg-primary-600' : 
                          i === project.stageIndex ? 'bg-primary-200' : 'bg-gray-100'
                        }`}
                      >
                        {i === project.stageIndex && (
                          <div className="absolute inset-0 bg-primary-600 animate-pulse rounded-full"></div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="text-xs font-bold text-primary-600 whitespace-nowrap">
                    {project.stage}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-y-2 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-center">
                    <span className="bg-primary-100 text-primary-700 px-1.5 py-0.5 rounded text-[10px] mr-1">👥 {project.decisionMakersCount} 位决策人</span>
                  </div>
                  <div className="text-right">
                    {project.updateTime} {project.updater} 更新
                  </div>
                  
                  <div className="col-span-2 mt-1 space-y-1.5">
                    {project.hurdle && (
                      <div className="flex items-center text-orange-600 bg-orange-50 px-2 py-1.5 rounded">
                        <AlertCircle size={12} className="mr-1 shrink-0" />
                        <span className="truncate font-medium">{project.hurdle}</span>
                      </div>
                    )}
                    <div className={`flex items-center font-medium ${project.milestoneOverdue ? 'text-red-500' : 'text-primary-600'}`}>
                      <Calendar size={12} className="mr-1 shrink-0" />
                      {project.milestone}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))
        )}
      </div>

      <BottomSheet isOpen={showAddSheet} onClose={() => setShowAddSheet(false)} title="新建进院项目">
        <div className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">目标商业客户 <span className="text-red-500">*</span></label>
            <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary-500 outline-none" placeholder="搜索商业客户" value={hospitalSearch} onChange={e => setHospitalSearch(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">目标产品 <span className="text-red-500">*</span></label>
            <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary-500 outline-none" placeholder="搜索产品 (可多选)" value={productSearch} onChange={e => setProductSearch(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">项目类型 <span className="text-red-500">*</span></label>
            <div className="flex space-x-3">
              {['正式采购', '临时采购'].map(type => (
                <label key={type} className="flex items-center space-x-2">
                  <input 
                    type="radio" 
                    name="projectType" 
                    value={type}
                    checked={newProjectType === type}
                    onChange={(e) => setNewProjectType(e.target.value)}
                    className="text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">{type}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">初始阶段</label>
            <div className="flex flex-wrap gap-2">
               {stages.map(s => (
                 <button 
                   key={s} 
                   onClick={() => setNewProjectStage(s)}
                   className={`px-3 py-2 text-xs font-medium rounded-lg border ${newProjectStage === s ? 'bg-primary-50 border-primary-300 text-primary-700' : 'bg-white border-gray-200 text-gray-600'}`}
                 >
                   {s}
                 </button>
               ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">关键决策人</label>
            <button className="w-full bg-gray-50 border border-gray-200 border-dashed rounded-xl px-4 py-3 text-sm text-gray-500 text-left flex items-center">
              <Plus size={16} className="mr-2" />
              搜索并添加 联系人
            </button>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">备注</label>
            <textarea className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary-500 outline-none" rows={3} placeholder="添加备注信息..."></textarea>
          </div>

          <div className="pt-4 flex space-x-3">
             <button onClick={() => setShowAddSheet(false)} className="flex-1 py-3.5 bg-gray-100 text-gray-700 rounded-xl font-bold text-sm active:bg-gray-200">
               保存
             </button>
             <button onClick={() => setShowAddSheet(false)} className="flex-[2] py-3.5 bg-primary-600 text-white rounded-xl font-bold text-sm shadow-md active:bg-primary-700">
               保存并添加决策人
             </button>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
}
