import React from 'react';
import { User, Activity, FileText, Bell, Settings, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import { useApp } from '../store';

export function Profile() {
  const { toast, setActiveSubView } = useApp();
  
  return (
    <div className="flex flex-col h-full bg-gray-100 overflow-y-auto pb-24">
      
      {/* Header Profile Area */}
      <div className="bg-primary-600 px-6 pt-16 pb-8 rounded-b-[32px] text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full border-2 border-white/40 overflow-hidden bg-white/20">
             <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-1">李伟</h2>
            <div className="flex items-center space-x-2 text-primary-100 text-sm">
              <span>工号: 2021008</span>
              <span className="w-1 h-1 bg-primary-200 rounded-full"></span>
              <span>XX事业部</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 -mt-4">
        {/* Nav List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          
          <MenuItem 
            onClick={() => setActiveSubView('visit-history')}
            icon={<FileText className="text-primary-500" />} 
            title="我的拜访记录" 
            desc="本月拜访 35 次 | 覆盖 28 家商业客户" 
          />
          
        </div>

      </div>
    </div>
  );
}

function MenuItem({ icon, title, desc, badge, onClick }: any) {
  return (
    <button onClick={onClick} className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition-colors text-left">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div>
          <h4 className="text-sm font-bold text-gray-800">{title}</h4>
          {desc && <p className="text-xs text-gray-500 mt-0.5">{desc}</p>}
        </div>
      </div>
      <div className="flex items-center space-x-2">
        {badge && (
          <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
            {badge}
          </span>
        )}
        <ChevronRight size={16} className="text-gray-400" />
      </div>
    </button>
  );
}
