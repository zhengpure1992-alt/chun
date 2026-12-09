import React, { useState } from 'react';
import { ChevronLeft, Plus, Calendar, Clock, CheckCircle2, Circle, MoreHorizontal } from 'lucide-react';
import { useApp } from '../store';
import { Modal } from '../components/ui';

export function FollowUp() {
  const { setActiveSubView, setActiveTab, setFormContext } = useApp() as any; // We'll add setFormContext later if needed
  const [tab, setTab] = useState<'pending' | 'completed'>('pending');
  const [items, setItems] = useState([
    {
      id: 1,
      title: '提供PAP项目最新资料',
      priority: 'high',
      deadline: '2023-06-12',
      overdue: 3,
      source: '协和商业客户·张主任 拜访（6月15日）',
      hcp: '张主任',
      hospital: '北京协和商业客户',
      department: '心内科',
      purpose: '产品介绍',
      status: 'pending'
    },
    {
      id: 2,
      title: '跟进部门会批复情况',
      priority: 'medium',
      deadline: '2023-06-20',
      overdue: 0,
      source: '人民商业客户·李主任 拜访（6月18日）',
      hcp: '李主任',
      hospital: '人民商业客户',
      department: '肿瘤科',
      purpose: '部门会沟通',
      status: 'pending'
    }
  ]);

  const pendingItems = items.filter(i => i.status === 'pending');
  const completedItems = items.filter(i => i.status === 'completed');

  const [confirmCompleteId, setConfirmCompleteId] = useState<number | null>(null);

  const handleComplete = (id: number) => {
    setItems(items.map(item => item.id === id ? { ...item, status: 'completed' } : item));
    setConfirmCompleteId(null);
  };

  const handleConvertToPlan = (item: any) => {
    setFormContext({
      source: '从待跟进创建',
      hospital: item.hospital,
      department: item.department,
      doctors: [item.hcp],
      purpose: item.purpose,
      note: item.title,
    });
    setActiveSubView('create-plan');
  };

  return (
    <div className="absolute inset-0 bg-gray-50 flex flex-col z-50">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-3 shadow-sm border-b flex items-center justify-between shrink-0">
        <div className="flex items-center flex-1">
          <button onClick={() => { setActiveTab('home'); setActiveSubView('main'); }} className="p-2 -ml-2 mr-2 text-gray-600">
            <ChevronLeft size={24} />
          </button>
          <h2 className="text-lg font-bold text-gray-900">待跟进事项</h2>
        </div>
        <button className="p-2 -mr-2 text-primary-600">
          <Plus size={24} />
        </button>
      </div>

      {/* Summary */}
      <div className="bg-white px-4 py-3 flex text-sm shadow-sm justify-between items-center mb-2">
        <div className="flex space-x-4">
          <span className="text-gray-600">待跟进 <span className="font-bold text-gray-900">{pendingItems.length}</span> 项</span>
          <span className="text-red-600">已逾期 <span className="font-bold">1</span> 项</span>
        </div>
        <span className="text-gray-600">已完成 <span className="font-bold text-gray-900">{completedItems.length}</span> 项</span>
      </div>

      {/* Tabs */}
      <div className="bg-white px-4 pt-2 -mt-2">
        <div className="flex border-b">
          <button 
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${tab === 'pending' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500'}`}
            onClick={() => setTab('pending')}
          >
            待跟进 ({pendingItems.length})
          </button>
          <button 
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${tab === 'completed' ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500'}`}
            onClick={() => setTab('completed')}
          >
            已完成 ({completedItems.length})
          </button>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {tab === 'pending' ? (
          pendingItems.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex relative">
              <div className={`w-1 shrink-0 ${item.priority === 'high' ? 'bg-red-500' : item.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}`} />
              <div className="p-4 flex-1 flex space-x-3">
                <button 
                  onClick={() => setConfirmCompleteId(item.id)}
                  className="mt-0.5 shrink-0 text-gray-300 hover:text-green-500 transition-colors"
                >
                  <Circle size={22} />
                </button>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-[15px] mb-2">{item.title}</h3>
                  <div className="flex items-center text-xs text-gray-500 mb-2">
                    <Calendar size={12} className="mr-1" />
                    <span className={item.overdue > 0 ? 'text-red-500 font-medium' : ''}>
                      {item.deadline} {item.overdue > 0 ? `(已逾期 ${item.overdue} 天)` : ''}
                    </span>
                  </div>
                  <div className="bg-gray-50 p-2 rounded relative mb-3 text-xs text-gray-600 cursor-pointer">
                    <p>来自 {item.source}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded">关联: {item.hcp}</span>
                    <button 
                      onClick={() => handleConvertToPlan(item)}
                      className="text-white bg-primary-600 hover:bg-primary-700 px-3 py-1.5 rounded-lg text-xs font-medium shadow-sm transition-colors"
                    >
                      转为计划
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          completedItems.length > 0 ? completedItems.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex opacity-60">
              <CheckCircle2 size={22} className="text-green-500 shrink-0 mr-3 mt-0.5" />
              <div>
                <h3 className="font-medium text-gray-500 line-through mb-1">{item.title}</h3>
                <p className="text-xs text-gray-400">来自 {item.source}</p>
              </div>
            </div>
          )) : (
            <div className="text-center py-12 text-gray-400 text-sm">
              暂无已完成事项
            </div>
          )
        )}
      </div>

      {/* Complete Confirm Modal */}
      <Modal isOpen={confirmCompleteId !== null} onClose={() => setConfirmCompleteId(null)} title="标记为已完成">
        <div className="p-4 text-center pb-2">
          <p className="text-gray-600 mb-6">确定要将该事项标记为已完成吗？</p>
          <div className="flex space-x-3">
            <button 
              onClick={() => setConfirmCompleteId(null)}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium"
            >
              取消
            </button>
            <button 
              onClick={() => confirmCompleteId && handleComplete(confirmCompleteId)}
              className="flex-1 py-3 bg-primary-600 text-white rounded-xl font-medium"
            >
              确定完成
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
