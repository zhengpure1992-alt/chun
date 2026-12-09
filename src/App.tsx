import React, { useState } from 'react';
import { Home, NotebookText, Mic, BarChart2, User } from 'lucide-react';
import { AppProvider, useApp } from './store';

import { Home as HomePage } from './pages/Home';
import { Plan } from './pages/Plan';
import { Analysis } from './pages/Analysis';
import { Profile } from './pages/Profile';
import { Visit } from './pages/Visit';
import { CreatePlan } from './pages/CreatePlan';

import { VisitHistory } from './pages/VisitHistory';
import { FollowUp } from './pages/FollowUp';
import { HospitalAccess } from './pages/HospitalAccess';
import { HospitalAccessDetail } from './pages/HospitalAccessDetail';
import { MyHospitalsList } from './pages/MyHospitalsList';
import { MyHospitalDetail } from './pages/MyHospitalDetail';

import { HcpDetailSheet } from './components/HcpDetailSheet';
import { AiVoiceAgentSheet } from './components/AiVoiceAgentSheet';

function BottomNav() {
  const { activeTab, setActiveTab, activeSubView, setVoiceAgentVisible } = useApp();

  if (activeSubView !== 'main') return null; // Hide in subviews

  const tabs = [
    { id: 'home', icon: Home, label: '首页' },
    { id: 'plan', icon: NotebookText, label: '计划' },
    { id: 'voice', icon: Mic, label: 'AI语音', special: true },
    { id: 'analysis', icon: BarChart2, label: '分析' },
    { id: 'profile', icon: User, label: '我的' },
  ];

  return (
    <div className="relative w-full shrink-0 bg-white border-t border-gray-200 z-30">
      <div className="flex justify-around items-center h-16 mb-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                if (tab.special) {
                  setVoiceAgentVisible(true);
                } else {
                  setActiveTab(tab.id as any);
                }
              }}
              className="flex flex-col items-center justify-center w-full h-full relative"
            >
              {tab.special ? (
                <div className="absolute -top-5 bg-primary-600 text-white rounded-full p-3 shadow-lg shadow-primary-200">
                  <tab.icon size={26} strokeWidth={2} />
                </div>
              ) : (
                <>
                  <tab.icon size={24} className={`mb-1 transition-colors ${isActive ? 'text-primary-600' : 'text-gray-400'}`} />
                  <span className={`text-[10px] font-medium transition-colors ${isActive ? 'text-primary-600' : 'text-gray-500'}`}>
                    {tab.label}
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MainView() {
  const { activeTab, activeSubView, toastMessage } = useApp();
  
  return (
    <div className="w-full h-full relative overflow-hidden bg-gray-100 selection:bg-primary-100 flex flex-col">
      {/* Toast Overlay */}
      {toastMessage && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4">
          <div className={`px-4 py-2 rounded-full shadow-lg text-sm font-medium text-white flex items-center
            ${toastMessage.type === 'success' ? 'bg-green-600' : toastMessage.type === 'error' ? 'bg-red-600' : 'bg-orange-500'}
          `}>
            {toastMessage.text}
          </div>
        </div>
      )}

      {/* Pages Container */}
      <div className="w-full relative flex-1">
        {/* We use standard cond-rendering to keep state alive without a real router */}
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeTab === 'home' && activeSubView === 'main' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
          <HomePage />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeTab === 'plan' && activeSubView === 'main' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
          <Plan />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeTab === 'analysis' && activeSubView === 'main' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
          <Analysis />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeTab === 'profile' && activeSubView === 'main' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
          <Profile />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeTab === 'visit' ? 'opacity-100 z-20' : 'opacity-0 z-0 pointer-events-none'}`}>
          <Visit />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeSubView === 'create-plan' ? 'opacity-100 z-30' : 'opacity-0 z-0 pointer-events-none'}`}>
          <CreatePlan />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeSubView === 'visit-history' ? 'opacity-100 z-30' : 'opacity-0 z-0 pointer-events-none'}`}>
          <VisitHistory />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeSubView === 'follow-up' ? 'opacity-100 z-30' : 'opacity-0 z-0 pointer-events-none'}`}>
          <FollowUp />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeSubView === 'hospital-access' ? 'opacity-100 z-30' : 'opacity-0 z-0 pointer-events-none'}`}>
          <HospitalAccess />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeSubView === 'hospital-access-detail' ? 'opacity-100 z-30' : 'opacity-0 z-0 pointer-events-none'}`}>
          <HospitalAccessDetail />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeSubView === 'my-hospitals' ? 'opacity-100 z-30' : 'opacity-0 z-0 pointer-events-none'}`}>
          <MyHospitalsList />
        </div>
        <div className={`absolute inset-0 transition-opacity duration-200 ${activeSubView === 'my-hospital-detail' ? 'opacity-100 z-30' : 'opacity-0 z-0 pointer-events-none'}`}>
          <MyHospitalDetail />
        </div>
      </div>
      
      <BottomNav />
      <HcpDetailSheet />
      <AiVoiceAgentSheet />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-0 sm:p-4">
        {/* Mobile Device Frame styling for desktop users */}
        <div className="w-full h-[100dvh] sm:h-[844px] sm:w-[390px] sm:rounded-[40px] shadow-2xl overflow-hidden relative bg-gray-100 sm:border-[8px] border-slate-800 flex flex-col">
          {/* SafeArea Notch Mock */}
          <div className="absolute top-0 inset-x-0 h-6 bg-transparent z-50 flex justify-center hidden sm:flex pointer-events-none">
             <div className="w-32 h-6 bg-slate-800 rounded-b-3xl"></div>
          </div>
          <MainView />
          <div id="overlay-root" className="absolute inset-0 pointer-events-none z-[100]"></div>
        </div>
      </div>
    </AppProvider>
  );
}
