import React, { useState, useEffect } from 'react';
import { useApp } from '../store';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation2, FilePlus, Play, Square, RotateCcw, Check, ChevronLeft, Mic, AlertCircle, Info, PlusCircle, MonitorSmartphone } from 'lucide-react';
import { BottomSheet, Modal } from '../components/ui';

export function Visit() {
  const { activeSubView, setActiveSubView } = useApp();

  return (
    <AnimatePresence mode="wait">
      {activeSubView === 'main' && <CheckinView key="checkin" />}
      {activeSubView === 'visit-form' && <VisitFormView key="visit-form" />}
      {activeSubView === 'voice-input' && <VoiceInputView key="voice-input" />}
      {activeSubView === 'ai-preview' && <AIPreviewView key="ai-preview" />}
      {activeSubView === 'checkout' && <CheckoutView key="checkout" />}
    </AnimatePresence>
  );
}

// -------------------------------------------------------------
// 1. Check-in View
// -------------------------------------------------------------
function CheckinView() {
  const { setActiveSubView, toast } = useApp();
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [isCheckedOut, setIsCheckedOut] = useState(false);
  const [timer, setTimer] = useState(0);
  const [showCheckOutModal, setShowCheckOutModal] = useState(false);

  // Mocked state for requirement demonstration
  const [visitType, setVisitType] = useState<'现场拜访' | '线上拜访'>('现场拜访');
  const [inGeofence, setInGeofence] = useState(true);
  const [showOutOfRangeSheet, setShowOutOfRangeSheet] = useState(false);
  const [outOfRangeReason, setOutOfRangeReason] = useState('');
  const outOfRangeCount = 3;

  useEffect(() => {
    let interval: any;
    if (isCheckedIn && !isCheckedOut) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isCheckedIn, isCheckedOut]);

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const formatMinutes = (secs: number) => {
     return Math.floor(secs / 60) || 1;
  };

  const handleCheckIn = () => {
    if (visitType === '线上拜访') {
      setIsCheckedIn(true);
      return;
    }
    
    if (!inGeofence) {
      setShowOutOfRangeSheet(true);
    } else {
      setIsCheckedIn(true);
    }
  };

  const handleOutOfRangeSubmit = () => {
    if (!outOfRangeReason.trim()) {
      toast('请填写打卡原因', 'warning');
      return;
    }
    setShowOutOfRangeSheet(false);
    setIsCheckedIn(true);
    toast('已签到 · 本次为范围外打卡');
  };

  const handleCheckOut = () => {
     setShowCheckOutModal(true);
  };

  const confirmCheckOut = () => {
     setShowCheckOutModal(false);
     setIsCheckedOut(true);
     toast(`已签退 · 本次拜访时长 ${formatMinutes(timer)} 分钟`);
     handleGoToForm();
  };

  const handleGoToForm = () => {
    sessionStorage.setItem('visitType', visitType);
    setActiveSubView('visit-form');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0 }} 
      className="absolute inset-0 bg-gray-100 flex flex-col"
    >
      <div className="bg-white px-4 pt-12 pb-4 shadow-sm z-20 flex flex-col items-center relative">
        <div className="w-full flex justify-between items-center mb-4">
           <h2 className="text-xl font-bold text-gray-900 flex-1 text-center pl-8">开始拜访</h2>
           <div className="w-8"></div>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-lg w-full max-w-[200px] text-sm">
           <button onClick={() => setVisitType('现场拜访')} className={`flex-1 py-1.5 rounded-md font-medium transition-colors ${visitType === '现场拜访' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500'}`}>现场</button>
           <button onClick={() => setVisitType('线上拜访')} className={`flex-1 py-1.5 rounded-md font-medium transition-colors ${visitType === '线上拜访' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500'}`}>线上</button>
        </div>
        {visitType === '现场拜访' && !isCheckedIn && (
           <label className="flex items-center text-xs text-gray-500 mt-3">
             <input type="checkbox" checked={inGeofence} onChange={e => setInGeofence(e.target.checked)} className="mr-1.5 rounded border-gray-300" />
             (模拟) 当前在围栏内
           </label>
        )}
      </div>

      <div className="flex-1 relative">
        {/* Out of range banner */}
        {visitType === '现场拜访' && !inGeofence && !isCheckedIn && (
          <div className="absolute top-0 inset-x-0 bg-orange-100 z-10 p-3 shadow-sm flex justify-between items-center animate-in slide-in-from-top-4">
            <div className="flex items-center text-orange-700 text-sm font-bold">
              <span className="mr-2">⚠️</span> 当前位置超出商业客户围栏范围
            </div>
            <div className="text-xs text-gray-500 font-medium bg-white/60 px-2 py-1 rounded">
              本月范围外打卡：{outOfRangeCount} 次
            </div>
          </div>
        )}

        {/* Fake Map Background */}
        <div className="absolute inset-0 bg-blue-50 overflow-hidden flex items-center justify-center">
          <div className="w-[800px] h-[800px] bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-20 transform -translate-y-20"></div>
          
          {/* Geofence UI */}
          {visitType === '现场拜访' ? (
            <>
              <div className="absolute w-[280px] h-[280px] bg-blue-500/10 rounded-full border border-blue-400/30 flex flex-col items-center justify-center">
                <MapPin size={32} className="text-blue-600 mb-2 drop-shadow-md" />
                <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-blue-900 shadow-sm border border-white">
                  已进入广东九州通范围
                </div>
              </div>
              <div className={`absolute w-4 h-4 rounded-full border-2 border-white shadow-lg animate-pulse ${inGeofence ? 'top-[48%] left-[48%] bg-blue-600' : 'top-[20%] left-[20%] bg-orange-500'}`} />
            </>
          ) : (
             <div className="absolute top-[40%] bg-white/90 backdrop-blur px-6 py-4 rounded-2xl shadow-xl flex flex-col items-center z-10">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-3">
                  <MonitorSmartphone size={24} />
                </div>
                <div className="text-sm font-bold text-gray-900">💻 线上拜访 · 无需校验位置</div>
                <div className="text-xs text-gray-500 mt-1">直接点击下方签到即可</div>
             </div>
          )}
        </div>

        {/* Action Bottom Area */}
        <div className="absolute bottom-0 inset-x-0 bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-6 pb-24 flex flex-col items-center z-20">
          <h3 className="text-lg font-bold text-gray-900 mb-2">广东九州通</h3>
          <p className="text-sm text-gray-500 mb-8">目标：心内科 张建国主任</p>

          {!isCheckedIn ? (
            visitType === '现场拜访' && !inGeofence ? (
              <button 
                className="w-40 h-40 bg-orange-500 rounded-full shadow-[0_8px_30px_rgba(249,115,22,0.4)] flex flex-col items-center justify-center text-white active:scale-95 transition-transform"
                onClick={handleCheckIn}
              >
                <MapPin size={36} className="mb-2" />
                <span className="text-lg font-bold whitespace-nowrap">📍 填写说明后打卡</span>
              </button>
            ) : (
              <button 
                className="w-32 h-32 bg-green-500 rounded-full shadow-[0_8px_30px_rgba(34,197,94,0.4)] flex flex-col items-center justify-center text-white active:scale-95 transition-transform"
                onClick={handleCheckIn}
              >
                <MapPin size={36} className="mb-2" />
                <span className="text-xl font-bold">签到</span>
              </button>
            )
          ) : (
            <div className="w-full flex flex-col items-center">
              <div className="bg-green-50 border border-green-100 rounded-xl w-full py-3 flex flex-col items-center mb-6">
                 <div className="flex items-center text-green-600 font-medium">
                   <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2" />
                   已签到 · {formatTime(timer)} · 计时中
                 </div>
              </div>
              
              <button 
                className="w-32 h-32 bg-red-500 rounded-full shadow-[0_8px_30px_rgba(239,68,68,0.4)] flex flex-col items-center justify-center text-white active:scale-95 transition-transform mb-6"
                onClick={handleCheckOut}
              >
                <MapPin size={36} className="mb-2" />
                <span className="text-xl font-bold">签退</span>
              </button>
              
              <button 
                className="w-full bg-primary-600 text-white rounded-xl py-4 font-bold text-lg flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                onClick={handleGoToForm}
              >
                <FilePlus size={20} className="mr-2" /> 填写拜访记录
              </button>
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={showCheckOutModal} onClose={() => setShowCheckOutModal(false)} title="确认签退">
         <div className="p-4 pt-2 pb-6 space-y-4">
            <p className="text-[14px] text-gray-600 text-center">
               本次拜访时长 <span className="font-mono text-gray-900 font-bold">{formatTime(timer)}</span>
            </p>
            <div className="flex space-x-3 pt-2">
               <button onClick={() => setShowCheckOutModal(false)} className="flex-1 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl font-bold text-[14px] active:bg-gray-50">
                 取消
               </button>
               <button onClick={confirmCheckOut} className="flex-1 py-3 bg-red-500 text-white rounded-xl font-bold text-[14px] active:bg-red-600">
                 确认签退
               </button>
            </div>
         </div>
      </Modal>

      <BottomSheet isOpen={showOutOfRangeSheet} onClose={() => setShowOutOfRangeSheet(false)} title="范围外打卡说明">
         <div className="p-4 space-y-4">
            <div>
               <label className="text-[13px] font-bold text-gray-700 mb-1.5 block">打卡原因说明 <span className="text-red-500">*</span></label>
               <textarea 
                 value={outOfRangeReason}
                 onChange={e => setOutOfRangeReason(e.target.value)}
                 placeholder="请说明本次在围栏外打卡的原因（如：周边仓库拜访、临时约见联系人其他地点、社区诊所拜访等）…" 
                 className="w-full border border-gray-300 rounded-xl px-3 py-2.5 text-[14px] h-24 focus:ring-2 focus:ring-primary-500 outline-none bg-gray-50 text-gray-700 placeholder-gray-400"
               ></textarea>
            </div>
            
            <div className="bg-orange-50 border border-orange-100 rounded-lg p-3 text-[12px] text-orange-700 flex items-start">
               <span className="mr-1.5 mt-0.5">⚠️</span>
               <p>本月范围外打卡 {outOfRangeCount + 1} 次，将记录在分析报表中</p>
            </div>
            
            <div className="flex space-x-3 pt-2">
               <button onClick={() => setShowOutOfRangeSheet(false)} className="flex-1 py-3.5 bg-gray-100 text-gray-700 rounded-xl font-bold text-[15px] active:bg-gray-200 transition-colors">
                 取消
               </button>
               <button onClick={handleOutOfRangeSubmit} className="flex-[2] py-3.5 bg-orange-500 text-white rounded-xl font-bold text-[15px] shadow-sm active:bg-orange-600 transition-colors">
                 确认打卡
               </button>
            </div>
         </div>
      </BottomSheet>
    </motion.div>
  );
}

import { VisitFormView } from './VisitForm';

import { AIPreviewView } from './AiPreview';

// -------------------------------------------------------------
// 3. Voice Input View
// -------------------------------------------------------------
function VoiceInputView() {
  const { setActiveSubView } = useApp();
  const [recording, setRecording] = useState(true);
  const [processing, setProcessing] = useState(false);

  const handleFinish = () => {
    setRecording(false);
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setActiveSubView('ai-preview');
    }, 2500);
  };

  if (processing) {
    return (
      <motion.div 
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25 }}
        className="absolute inset-0 bg-[#0F172A] flex flex-col items-center justify-center z-30 px-6 text-center"
      >
         <div className="w-16 h-16 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin mb-6"></div>
         <h2 className="text-white text-xl font-bold tracking-wider mb-2">AI 正在提取关键信息...</h2>
         <p className="text-gray-400 text-sm animate-pulse">正在将语音转换为结构化表单</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25 }}
      className="absolute inset-0 bg-[#0F172A] flex flex-col z-30"
    >
      <div className="pt-16 pb-6 px-4 text-center">
        <h2 className="text-white text-xl font-bold tracking-wider">语音录入</h2>
        <div className="mt-6 font-mono text-4xl text-white font-light tracking-widest">
          00:02:35
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative px-6">
         {/* Big Wave Animation */}
         <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            {recording && [1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute w-32 h-32 rounded-full border-2 border-primary-500 opacity-20"
                animate={{ scale: [1, 4], opacity: [0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.6 }}
              />
            ))}
            {recording && (
              <div className="flex items-center justify-center space-x-1.5 w-64 h-32">
                {[40, 70, 30, 90, 50, 80, 20, 60, 40].map((h, i) => (
                  <motion.div
                    key={i}
                    className="w-2.5 bg-primary-400 rounded-full"
                    animate={{ height: [`${h}%`, `${h/2}%`, `${h}%`] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut', delay: i * 0.1 }}
                  />
                ))}
              </div>
            )}
         </div>

         {/* Subtitle / ASR Preview */}
         <div className="relative z-10 w-full bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 min-h-[120px] mt-12 overflow-hidden flex flex-col justify-end">
           <div className="absolute opacity-30 text-gray-400 text-[13px] leading-relaxed -translate-y-8 sm:text-[14px]">
             刚才和采购部张明对了一下上个月的回款明细...
           </div>
           <p className="text-gray-300 text-[14px] leading-relaxed animate-in fade-in slide-in-from-bottom-2">
             "张明表示没问题，但提到<span className="text-white font-bold bg-primary-600/30 px-1 rounded mx-0.5">有几箱货在物流中破损了</span>，希望我们能尽快走完破损赔付流程... "
           </p>
         </div>
      </div>

      <div className="pb-12 pt-6 px-10 flex justify-between items-center bg-[#0F172A]">
        <button className="flex flex-col items-center justify-center space-y-2 active:scale-95" onClick={() => setRecording(!recording)}>
          <div className="w-14 h-14 rounded-full bg-gray-500/20 border border-gray-500/50 flex items-center justify-center text-gray-400">
            {recording ? <Square size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
          </div>
          <span className="text-[11px] text-gray-400 font-medium">暂停</span>
        </button>
        <button 
          className="flex flex-col items-center justify-center space-y-2 active:scale-95"
          onClick={handleFinish}
        >
          <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.4)] text-white relative">
            <Square size={24} fill="currentColor" />
          </div>
          <span className="text-[13px] text-red-400 font-bold tracking-wide">结束录音</span>
        </button>
        <button className="flex flex-col items-center justify-center space-y-2 active:scale-95">
          <div className="w-14 h-14 rounded-full bg-gray-500/20 border border-gray-500/50 flex items-center justify-center text-gray-400">
            <RotateCcw size={20} />
          </div>
          <span className="text-[11px] text-gray-400 font-medium">重新录制</span>
        </button>
      </div>
    </motion.div>
  );
}

// -------------------------------------------------------------
// 5. Checkout / Sign-out View
// -------------------------------------------------------------
function CheckoutView() {
  const { setActiveSubView, setActiveTab } = useApp();

  return (
    <motion.div 
      initial={{ y: '100%' }} animate={{ y: 0 }}
      className="absolute inset-0 bg-secondary-600 flex flex-col z-50 text-white"
    >
      <div className="pt-20 px-6 text-center flex-1 flex flex-col items-center">
        <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6">
          <Check size={48} className="text-white" />
        </div>
        <h2 className="text-3xl font-bold mb-2">拜访完成</h2>
        <p className="text-secondary-100 text-lg">记录已安全同步至云端</p>
        
        <div className="mt-12 w-full bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-left space-y-4">
           <div className="flex justify-between items-center border-b border-white/10 pb-3">
             <span className="text-secondary-100">拜访商业客户</span>
             <span className="font-semibold">广东九州通</span>
           </div>
           <div className="flex justify-between items-center border-b border-white/10 pb-3">
             <span className="text-secondary-100">沟通时长</span>
             <span className="font-semibold">45 分钟</span>
           </div>
           <div className="flex justify-between items-center">
             <span className="text-secondary-100">AI 捕捉要素</span>
             <span className="font-semibold">竞品 1 项 | 痛点 2 项</span>
           </div>
        </div>
      </div>
      
      <div className="p-6">
         <button 
           className="w-full bg-white text-secondary-600 py-4 rounded-xl font-bold text-lg shadow-lg active:scale-95 transition-transform"
           onClick={() => {
             setActiveTab('home');
             setActiveSubView('main');
           }}
         >
           返回工作台
         </button>
      </div>
    </motion.div>
  );
}

import { Sparkles } from 'lucide-react'; // Needed for Sparkles missing import
