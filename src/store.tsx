import React, { createContext, useContext, useState, ReactNode } from 'react';

// App Views & Routing
export type TabState = 'home' | 'plan' | 'visit' | 'analysis' | 'profile';
export type SubView = 'main' | 'visit-form' | 'voice-input' | 'ai-preview' | 'checkout' | 'create-plan' | 'visit-history' | 'follow-up' | 'hospital-access' | 'hospital-access-detail';

interface AppContextType {
  activeTab: TabState;
  setActiveTab: (tab: TabState) => void;
  activeSubView: SubView;
  setActiveSubView: (view: SubView) => void;
  toast: (message: string, type?: 'success' | 'error' | 'warning') => void;
  toastMessage: { text: string; type: 'success' | 'error' | 'warning' } | null;
  formContext?: any;
  setFormContext: (context: any) => void;
  aiPrefilled: boolean;
  setAiPrefilled: (val: boolean) => void;
  hcpDetailVisible: boolean;
  setHcpDetailVisible: (val: boolean) => void;
  voiceAgentVisible: boolean;
  setVoiceAgentVisible: (val: boolean) => void;
  memberDetailVisible: boolean;
  setMemberDetailVisible: (val: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<TabState>('home');
  const [activeSubView, setActiveSubView] = useState<SubView>('main');
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' | 'warning' } | null>(null);
  const [formContext, setFormContext] = useState<any>(null);
  const [aiPrefilled, setAiPrefilled] = useState(false);
  const [hcpDetailVisible, setHcpDetailVisible] = useState(false);
  const [voiceAgentVisible, setVoiceAgentVisible] = useState(false);
  const [memberDetailVisible, setMemberDetailVisible] = useState(false);

  const toast = (text: string, type: 'success' | 'error' | 'warning' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 2000);
  };

  return (
    <AppContext.Provider value={{
      activeTab, setActiveTab,
      activeSubView, setActiveSubView,
      toast, toastMessage,
      formContext, setFormContext,
      aiPrefilled, setAiPrefilled,
      hcpDetailVisible, setHcpDetailVisible,
      voiceAgentVisible, setVoiceAgentVisible,
      memberDetailVisible, setMemberDetailVisible
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
