import React, { useState, useEffect } from 'react';
import { useApp } from '../store';
import { BottomSheet } from './ui';
import { Mic, Square, Loader2, Sparkles } from 'lucide-react';

export function AiVoiceAgentSheet() {
  const { voiceAgentVisible, setVoiceAgentVisible, toast } = useApp();
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');

  // Reset state when opened
  useEffect(() => {
    if (voiceAgentVisible) {
      setIsRecording(false);
      setIsProcessing(false);
      setTranscript('');
      setResponse('');
      // Optionally auto-start recording
      // startRecording();
    }
  }, [voiceAgentVisible]);

  const startRecording = () => {
    setIsRecording(true);
    setTranscript('正在聆听...');
    setResponse('');
  };

  const stopRecording = () => {
    setIsRecording(false);
    setTranscript('帮我查一下张主任最近的态度以及推荐的拜访策略。');
    setIsProcessing(true);
    
    // Mock AI processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setResponse('张主任近期表现出积极态度。建议本次拜访直接切入上月遗留的疗效疑问，推荐携带最新 III 期临床亚组分析数据。您要把他加入今天的拜访计划吗？');
    }, 1500);
  };

  const handleToggleRecord = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <BottomSheet 
      isOpen={voiceAgentVisible} 
      onClose={() => setVoiceAgentVisible(false)} 
      title="AI 语音助手"
    >
      <div className="flex flex-col items-center justify-center min-h-[300px] p-6 text-center">
        
        {/* Conversation Area */}
        <div className="flex-1 w-full flex flex-col justify-end min-h-[160px] mb-8 space-y-4">
          {transcript && !isRecording && (
            <div className="self-end bg-primary-100 text-primary-900 rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%] text-left text-sm shadow-sm animate-in fade-in slide-in-from-bottom-2">
              {transcript}
            </div>
          )}
          
          {isProcessing && (
            <div className="self-start bg-gray-100 text-gray-800 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%] text-left text-sm flex items-center shadow-sm animate-in fade-in">
              <Loader2 className="w-4 h-4 animate-spin mr-2 text-primary-600" />
              正在思考...
            </div>
          )}
          
          {response && (
            <div className="self-start bg-gradient-to-br from-secondary-50 to-white text-secondary-900 border border-secondary-100 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[90%] text-left text-sm shadow-sm animate-in fade-in slide-in-from-bottom-2 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-1 opacity-20">
                 <Sparkles size={24} className="text-secondary-600" />
              </div>
              <p className="relative z-10 leading-relaxed">{response}</p>
              
              <div className="mt-3 flex gap-2 relative z-10">
                 <button 
                  onClick={() => {
                    toast('已加入待办');
                    setVoiceAgentVisible(false);
                  }}
                  className="bg-secondary-100 text-secondary-700 px-3 py-1.5 text-xs rounded-lg font-medium active:bg-secondary-200"
                 >
                   加入计划
                 </button>
                 <button 
                  onClick={() => setResponse('好的，已为您继续查询其他信息...')}
                  className="bg-white border border-gray-200 text-gray-600 px-3 py-1.5 text-xs rounded-lg font-medium active:bg-gray-50"
                 >
                   继续提问
                 </button>
              </div>
            </div>
          )}
        </div>

        {/* Status Text overlay */}
        <div className="h-6 mb-4 text-sm font-medium text-primary-600 animate-pulse">
            {isRecording ? '正在聆听您的声音...' : ''}
        </div>

        {/* Microphone Button */}
        <button
          onClick={handleToggleRecord}
          className={`relative w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all transform active:scale-95 ${
            isRecording 
              ? 'bg-red-500 text-white shadow-red-200' 
              : 'bg-primary-600 text-white shadow-primary-200 hover:bg-primary-700'
          }`}
        >
          {isRecording && (
            <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping opacity-75"></div>
          )}
          <div className="relative z-10">
             {isRecording ? <Square size={28} fill="currentColor" /> : <Mic size={36} />}
          </div>
        </button>
        
        <p className="mt-6 text-xs text-gray-400">
           您可以尝试说："查一下张明主任的信息"
        </p>
      </div>
    </BottomSheet>
  );
}
