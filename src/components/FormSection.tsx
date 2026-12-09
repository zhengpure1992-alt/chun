import React, { useState } from 'react';
import { ChevronDown, ChevronRight, CheckCircle2 } from 'lucide-react';

interface FormSectionProps {
  title: string;
  isCompleted?: boolean;
  defaultOpen?: boolean;
  children: React.ReactNode;
  hint?: string;
}

export function FormSection({ title, isCompleted, defaultOpen = true, children, hint }: FormSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 pb-3 flex items-center justify-between bg-white text-left active:bg-gray-50 transition-colors"
      >
        <div className="flex items-center">
          <div className="w-1 h-4 bg-primary-500 rounded-full mr-2"></div>
          <h3 className="text-sm font-bold text-gray-900">{title}</h3>
          {isCompleted && (
            <CheckCircle2 size={16} className="text-green-500 ml-2" />
          )}
          {!isOpen && hint && (
            <span className="text-xs text-gray-400 ml-2 font-normal flex-1 truncate">{hint}</span>
          )}
        </div>
        <div className="text-gray-400">
          {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        </div>
      </button>
      
      {isOpen && (
        <div className="px-4 pb-4 border-t border-gray-50 pt-3 animate-in fade-in slide-in-from-top-2">
          {children}
        </div>
      )}
    </div>
  );
}
