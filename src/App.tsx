import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, VolumeX, Users, User, Crown, Phone, PhoneOff, MessageSquare, Shield, Star, Sparkles, Send, ArrowLeft, CheckCircle2, Flame, Globe, UserPlus, Copy, Check } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'friends' | 'subscription' | 'profile'>('home');
  const [callState, setCallState] = useState<'IDLE' | 'SEARCHING' | 'IN_CALL' | 'ENDED'>('IDLE');
  const [partnerLabel, setPartnerLabel] = useState('Anonymous Partner');
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [activeChatFriend, setActiveChatFriend] = useState<any | null>(null);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authName, setAuthName] = useState('Harish Singh');
  const [authEmail, setAuthEmail] = useState('harish@example.com');
  const [modalData, setModalData] = useState<{ title: string; text: string } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [friendCodeInput, setFriendCodeInput] = useState('');
  const [showAddFriend, setShowAddFriend] = useState(false);

  const [friendsList, setFriendsList] = useState([
    { id: '1', name: 'Priya Sharma', friendCode: 'P102', lastMessage: 'Great practice session!', online: true },
    { id: '2', name: 'Alex Johnson', friendCode: 'A205', lastMessage: 'See you tomorrow at 8 PM', online: true },
    { id: '3', name: 'Rahul Verma', friendCode: 'R311', lastMessage: 'Let us practice idioms.', online: false }
  ]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  // Call duration timer
  useEffect(() => {
    let timer: any;
    if (callState === 'IN_CALL') {
      timer = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(timer);
  }, [callState]);

  // Simulate finding partner
  const startFindingPartner = () => {
    setCallState('SEARCHING');
    setPartnerLabel('Anonymous Partner');
    setTimeout(() => {
      setCallState('IN_CALL');
      setPartnerLabel(isSubscribed ? 'VIP Partner #9482 (Native Speaker)' : 'Learner #8492');
      showToast('Connected to speaking partner!');
    }, 2500);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remSecs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100 flex flex-col items-center justify-center p-2 sm:p-4 font-sans">
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 z-50 bg-emerald-500 text-slate-950 font-bold px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4" />
          <span className="text-xs">{toast}</span>
        </div>
      )}

      {/* Top Banner Notice */}
      <div className="w-full max-w-md bg-[#111827] border border-emerald-500/30 rounded-xl p-3 mb-3 text-center text-xs text-emerald-400 flex items-center justify-center gap-2 shadow-lg">
        <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
        <span>SpeakFree Android Simulator • Kotlin Code in <code className="bg-slate-800 px-1 py-0.5 rounded text-slate-200">/app/</code></span>
      </div>

      {/* Android Phone Frame */}
      <div className="w-full max-w-[400px] h-[820px] bg-[#0b0f17] border-4 border-[#1f293d] rounded-[44px] shadow-2xl flex flex-col overflow-hidden relative">
        
        {/* Android Status Bar */}
        <div className="bg-[#080a0e] px-6 py-2.5 flex items-center justify-between text-xs text-slate-400 font-mono select-none">
          <span>9:41</span>
          <div className="w-20 h-3 bg-black rounded-full mx-auto absolute left-1/2 -translate-x-1/2 top-2"></div>
          <div className="flex items-center gap-1.5 text-[11px]">
            <span>5G</span>
            <div className="w-4 h-2.5 border border-slate-400 rounded-sm flex items-center p-0.5">
              <div className="h-full w-2.5 bg-emerald-400 rounded-2xs"></div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          
          {/* ACTIVE CALL / SEARCH OVERLAY */}
          {callState !== 'IDLE' && (
            <div className="absolute inset-0 bg-[#080a0e] z-50 flex flex-col p-6 animate-fadeIn">
              {callState === 'SEARCHING' && (
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  <div className="w-28 h-28 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center relative mb-6">
                    <div className="absolute inset-0 rounded-full border border-emerald-400/40 animate-ping"></div>
                    <Globe className="w-12 h-12 text-emerald-400 animate-spin" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-2">Finding Partner...</h2>
                  <p className="text-sm text-slate-400 mb-8">Connecting with an English learner worldwide</p>
                  <button 
                    onClick={() => setCallState('IDLE')}
                    className="px-6 py-3 bg-rose-500/20 text-rose-400 border border-rose-500/40 rounded-xl font-semibold hover:bg-rose-500/30 transition"
                  >
                    Cancel Search
                  </button>
                </div>
              )}

              {callState === 'IN_CALL' && (
                <div className="flex-1 flex flex-col justify-between items-center py-4">
                  {/* Top Ad Banner for Free Users during Call */}
                  {!isSubscribed && (
                    <div className="w-full bg-[#121824]/90 border border-slate-700/60 rounded-2xl p-2.5 flex items-center justify-between shadow-md mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-emerald-500/20 text-emerald-400 rounded-lg flex items-center justify-center font-bold text-[10px]">
                          AD
                        </div>
                        <div className="text-left">
                          <span className="text-[11px] font-bold text-slate-200 block">Upgrade to VIP Pass</span>
                          <span className="text-[10px] text-slate-400">Remove call ads &amp; time limits</span>
                        </div>
                      </div>
                      <span className="text-[10px] bg-amber-500/20 text-amber-400 font-semibold px-2 py-1 rounded-lg">AdMob</span>
                    </div>
                  )}

                  <div className="text-center my-auto">
                    <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium mb-3 border border-emerald-500/30">
                      ● Live P2P Voice Call
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-1">{partnerLabel}</h2>
                    <p className="text-3xl font-mono text-emerald-400 font-semibold tracking-wider">{formatTime(callDuration)}</p>
                  </div>

                  {/* Audio Wave Visualizer */}
                  <div className="w-full flex items-center justify-center gap-1.5 h-24 my-auto">
                    {[40, 70, 30, 90, 60, 100, 45, 80, 50, 85, 35].map((h, i) => (
                      <div 
                        key={i} 
                        className="w-1.5 bg-emerald-400 rounded-full animate-pulse" 
                        style={{ height: `${h}%`, animationDuration: `${0.4 + (i % 3) * 0.2}s` }}
                      ></div>
                    ))}
                  </div>

                  <div className="w-full space-y-6">
                    {/* Call Controls */}
                    <div className="flex items-center justify-center gap-6">
                      <button 
                        onClick={() => setIsMuted(!isMuted)}
                        className={`w-14 h-14 rounded-full flex items-center justify-center transition ${isMuted ? 'bg-rose-500 text-white' : 'bg-[#161f30] text-slate-200 border border-slate-700'}`}
                      >
                        {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                      </button>

                      <button 
                        onClick={() => setCallState('ENDED')}
                        className="w-18 h-18 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-600/30 transition transform active:scale-95"
                      >
                        <PhoneOff className="w-8 h-8" />
                      </button>

                      <button 
                        onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                        className={`w-14 h-14 rounded-full flex items-center justify-center transition ${isSpeakerOn ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-[#161f30] text-slate-200 border border-slate-700'}`}
                      >
                        {isSpeakerOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {callState === 'ENDED' && (
                <div className="flex-1 flex flex-col p-6 relative">
                  <div className="flex items-center mb-6">
                    <button 
                      onClick={() => setCallState('IDLE')}
                      className="p-2 text-slate-300 hover:bg-slate-800 rounded-xl transition"
                    >
                      <ArrowLeft className="w-6 h-6 text-white" />
                    </button>
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-center text-center -mt-12">
                    <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-4 border border-emerald-500/40">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Call Completed</h2>
                    <p className="text-slate-400 text-sm mb-8">Total practice time: {formatTime(callDuration)}</p>
                    <button 
                      onClick={startFindingPartner}
                      className="w-full py-4 bg-emerald-500 text-slate-950 font-bold rounded-2xl shadow-lg hover:bg-emerald-400 transition"
                    >
                      Call Again
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ACTIVE CHAT SCREEN */}
          {activeChatFriend && (
            <div className="absolute inset-0 bg-[#080a0e] z-40 flex flex-col">
              <div className="p-4 bg-[#111827] border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={() => setActiveChatFriend(null)} className="p-1.5 text-slate-300 hover:bg-slate-800 rounded-lg">
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div>
                    <h3 className="font-bold text-white text-sm">{activeChatFriend.name}</h3>
                    <span className="text-xs text-emerald-400">Online</span>
                  </div>
                </div>
                <button 
                  onClick={() => { setActiveChatFriend(null); startFindingPartner(); }}
                  className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30"
                >
                  <Phone className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                <div className="bg-[#161f30] p-3 rounded-2xl max-w-[80%] text-sm text-slate-200">
                  Hi {authName}! Ready for a quick speaking session?
                </div>
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-3 rounded-2xl max-w-[80%] text-sm ${msg.sender === 'me' ? 'bg-emerald-500 text-slate-950 font-medium' : 'bg-[#161f30] text-slate-200'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-[#111827] border-t border-slate-800 flex items-center gap-2">
                <input 
                  type="text" 
                  value={messageInput}
                  onChange={e => setMessageInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && messageInput.trim()) {
                      setChatMessages([...chatMessages, { sender: 'me', text: messageInput }]);
                      setMessageInput('');
                    }
                  }}
                  placeholder="Type a message..." 
                  className="flex-1 bg-[#161f30] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
                />
                <button 
                  onClick={() => {
                    if (messageInput.trim()) {
                      setChatMessages([...chatMessages, { sender: 'me', text: messageInput }]);
                      setMessageInput('');
                    }
                  }}
                  className="p-2.5 bg-emerald-500 text-slate-950 rounded-xl hover:bg-emerald-400 transition"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* TAB CONTENT */}
          <div className="flex-1 overflow-y-auto p-4">
            
            {/* HOME TAB */}
            {activeTab === 'home' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-xl font-bold text-white">SpeakFree P2P</h1>
                    <p className="text-xs text-slate-400">Welcome back, {authName}</p>
                  </div>
                  <div className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 rounded-full text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>1,420 Online</span>
                  </div>
                </div>

                {/* Main Call Banner Card */}
                <div className="bg-gradient-to-br from-[#111827] to-[#162235] border border-emerald-500/30 rounded-3xl p-6 text-center relative overflow-hidden shadow-xl">
                  <div className="absolute -right-10 -bottom-10 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl"></div>
                  
                  <div className="w-20 h-20 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400 shadow-inner">
                    <Mic className="w-8 h-8" />
                  </div>
                  
                  <h2 className="text-lg font-bold text-white mb-1">Practice English Live</h2>
                  <p className="text-xs text-slate-400 mb-6">Connect instantly with verified global English learners via P2P voice.</p>

                  <button 
                    onClick={startFindingPartner}
                    className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-2xl shadow-lg shadow-emerald-500/20 transition transform active:scale-98 flex items-center justify-center gap-2 text-sm"
                  >
                    <Phone className="w-5 h-5" />
                    <span>Find Speaking Partner</span>
                  </button>
                </div>

                {/* Topic Cards */}
                <div>
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Popular Topics</h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['Travel & Culture', 'Business English', 'Daily Routine', 'Tech & AI'].map((topic, i) => (
                      <div 
                        key={i} 
                        onClick={() => { startFindingPartner(); showToast(`Topic selected: ${topic}`); }}
                        className="bg-[#111827] border border-slate-800 p-3.5 rounded-2xl hover:border-emerald-500/40 transition cursor-pointer"
                      >
                        <span className="text-xs font-medium text-slate-200">💬 {topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Google AdMob Banner Ad (Shown for Free Users only) */}
                {!isSubscribed && (
                  <div className="bg-[#121824] border border-dashed border-slate-700 rounded-2xl p-3 text-center relative overflow-hidden">
                    <div className="absolute top-1 right-2 text-[9px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono uppercase">
                      AdMob Banner
                    </div>
                    <div className="flex items-center justify-center gap-3 py-1">
                      <div className="w-10 h-10 bg-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center font-bold text-xs">
                        AD
                      </div>
                      <div className="text-left">
                        <h4 className="text-xs font-bold text-slate-200">Upgrade to VIP Pass</h4>
                        <p className="text-[11px] text-slate-400">Remove ads and enjoy unlimited 10+ min calls.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* FRIENDS TAB */}
            {activeTab === 'friends' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-white">Study Friends</h2>
                  <button 
                    onClick={() => setShowAddFriend(true)}
                    className="px-3 py-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5 hover:bg-emerald-500/30 transition"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Add Friend</span>
                  </button>
                </div>

                {showAddFriend && (
                  <div className="bg-[#111827] border border-emerald-500/30 p-3 rounded-2xl space-y-2.5 animate-fadeIn">
                    <span className="text-xs text-slate-300 block font-medium">Enter Friend Code (e.g., F502)</span>
                    <div className="flex gap-2">
                      <input 
                        type="text"
                        value={friendCodeInput}
                        onChange={e => setFriendCodeInput(e.target.value)}
                        placeholder="e.g. A991"
                        className="flex-1 bg-[#161f30] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white uppercase focus:outline-none focus:border-emerald-500 font-mono"
                      />
                      <button 
                        onClick={() => {
                          if (friendCodeInput.trim()) {
                            setFriendsList([...friendsList, { id: Date.now().toString(), name: `Learner (${friendCodeInput})`, friendCode: friendCodeInput.toUpperCase(), lastMessage: 'Added as study friend', online: true }]);
                            setFriendCodeInput('');
                            setShowAddFriend(false);
                            showToast('Friend added successfully!');
                          }
                        }}
                        className="px-4 bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs hover:bg-emerald-400 transition"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-2.5">
                  {friendsList.map(friend => (
                    <div key={friend.id} className="bg-[#111827] border border-slate-800 p-3.5 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center border border-emerald-500/30 relative">
                          {friend.name.charAt(0)}
                          {friend.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#111827] rounded-full"></span>}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h4 className="font-semibold text-white text-sm">{friend.name}</h4>
                            <span className="text-[10px] text-slate-400 font-mono bg-slate-800 px-1.5 rounded">{friend.friendCode}</span>
                          </div>
                          <p className="text-xs text-slate-400">{friend.lastMessage}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setActiveChatFriend(friend)}
                          className="p-2 bg-[#161f30] text-slate-300 hover:text-emerald-400 rounded-xl border border-slate-700 transition"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={startFindingPartner}
                          className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30 transition hover:bg-emerald-500/30"
                        >
                          <Phone className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SUBSCRIPTION TAB */}
            {activeTab === 'subscription' && (
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-[#111827] to-[#1e1b18] border border-amber-500/30 rounded-3xl p-5 text-center shadow-xl">
                  <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-amber-500/30">
                    <Crown className="w-6 h-6" />
                  </div>
                  <h2 className="text-lg font-bold text-white mb-1">VIP Unlimited Pass</h2>
                  <p className="text-xs text-slate-300 mb-4">Remove 10-minute free call limits and unlock priority global matching via Google Play Billing v7.</p>
                  
                  <div className="bg-[#0b0f17] p-4 rounded-2xl border border-slate-800 mb-4 text-left space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-200">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span>Unlimited call duration</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-200">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span>Priority P2P server connection</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-200">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span>Zero AdMob banner interruptions</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      setIsSubscribed(true);
                      showToast('VIP Pass activated via Google Play Billing v7!');
                    }}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold rounded-xl shadow-lg hover:opacity-95 transition"
                  >
                    {isSubscribed ? '✓ VIP Active (Google Play v7)' : 'Upgrade for ₹299 / month'}
                  </button>
                </div>
              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="space-y-4">
                <div className="bg-[#111827] border border-slate-800 p-5 rounded-3xl text-center">
                  <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 font-bold text-2xl rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-500/40">
                    {authName.charAt(0)}
                  </div>
                  <h2 className="text-lg font-bold text-white">{authName}</h2>
                  <p className="text-xs text-slate-400 mb-4">{authEmail}</p>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-[#0b0f17] p-3 rounded-2xl border border-slate-800 text-center">
                      <span className="text-xs text-slate-400 block">Total Practice</span>
                      <span className="text-lg font-bold text-emerald-400">42 mins</span>
                    </div>
                    <div 
                      onClick={() => { navigator.clipboard?.writeText('FR842'); showToast('Friend Code copied!'); }}
                      className="bg-[#0b0f17] p-3 rounded-2xl border border-slate-800 text-center cursor-pointer hover:border-emerald-500/40 transition"
                    >
                      <span className="text-xs text-slate-400 block flex items-center justify-center gap-1">Friend Code <Copy className="w-3 h-3" /></span>
                      <span className="text-lg font-bold text-white font-mono">FR842</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setShowAuth(true)}
                    className="w-full py-3 bg-[#161f30] text-slate-200 font-semibold rounded-xl border border-slate-700 hover:bg-slate-800 transition text-sm mb-2"
                  >
                    Edit Profile & Account
                  </button>
                </div>

                {/* Play Store Compliant Links Card */}
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-3xl space-y-3">
                  <div 
                    onClick={() => setModalData({
                      title: "Privacy Policy",
                      text: "SpeakFree respects your privacy. We do not store or record any voice calls. All P2P audio sessions are encrypted end-to-end between participants. Account emails are stored securely in Firebase Firestore solely for authentication."
                    })}
                    className="flex items-center justify-between p-2 hover:bg-slate-800/50 rounded-xl cursor-pointer transition"
                  >
                    <span className="text-sm font-medium text-slate-200">Privacy Policy</span>
                    <span className="text-xs text-emerald-400 font-medium">View &gt;</span>
                  </div>
                  <div 
                    onClick={() => setModalData({
                      title: "Terms & Conditions",
                      text: "By using SpeakFree, you agree to maintain respectful, polite English conversation. Any abuse, harassment, or inappropriate behavior will result in an immediate and permanent account ban."
                    })}
                    className="flex items-center justify-between p-2 hover:bg-slate-800/50 rounded-xl cursor-pointer transition"
                  >
                    <span className="text-sm font-medium text-slate-200">Terms & Conditions</span>
                    <span className="text-xs text-emerald-400 font-medium">View &gt;</span>
                  </div>
                  <div 
                    onClick={() => setModalData({
                      title: "Data Safety",
                      text: "Data Safety: App collects email address for authentication and temporary matchmaking tokens. Signaling records are instantly deleted upon call connection. No data is shared with third parties."
                    })}
                    className="flex items-center justify-between p-2 hover:bg-slate-800/50 rounded-xl cursor-pointer transition"
                  >
                    <span className="text-sm font-medium text-slate-200">Data Safety</span>
                    <span className="text-xs text-emerald-400 font-medium">Secure &gt;</span>
                  </div>
                  <div 
                    onClick={() => setModalData({
                      title: "Blocked Users",
                      text: "You currently have 0 blocked users. When you block someone during a call, their ID will appear here and they will no longer be able to match with you."
                    })}
                    className="flex items-center justify-between p-2 hover:bg-slate-800/50 rounded-xl cursor-pointer transition"
                  >
                    <span className="text-sm font-medium text-slate-200">Blocked Users</span>
                    <span className="text-xs text-slate-400 font-medium">0 Blocked &gt;</span>
                  </div>
                  <div 
                    onClick={() => window.location.href = "mailto:support@speakfree.app?subject=SpeakFree%20Support"}
                    className="flex items-center justify-between p-2 hover:bg-slate-800/50 rounded-xl cursor-pointer transition"
                  >
                    <span className="text-sm font-medium text-slate-200">Support Mail</span>
                    <span className="text-xs text-emerald-400 font-medium">support@speakfree.app &gt;</span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Bottom Navigation Bar */}
          <div className="bg-[#080a0e] border-t border-slate-800 px-6 py-3 flex items-center justify-between text-slate-400">
            <button 
              onClick={() => setActiveTab('home')} 
              className={`flex flex-col items-center gap-1 transition ${activeTab === 'home' ? 'text-emerald-400' : 'hover:text-slate-200'}`}
            >
              <Mic className="w-5 h-5" />
              <span className="text-[10px] font-medium">Home</span>
            </button>
            <button 
              onClick={() => setActiveTab('friends')} 
              className={`flex flex-col items-center gap-1 transition ${activeTab === 'friends' ? 'text-emerald-400' : 'hover:text-slate-200'}`}
            >
              <Users className="w-5 h-5" />
              <span className="text-[10px] font-medium">Friends</span>
            </button>
            <button 
              onClick={() => setActiveTab('subscription')} 
              className={`flex flex-col items-center gap-1 transition ${activeTab === 'subscription' ? 'text-emerald-400' : 'hover:text-slate-200'}`}
            >
              <Crown className="w-5 h-5" />
              <span className="text-[10px] font-medium">VIP</span>
            </button>
            <button 
              onClick={() => setActiveTab('profile')} 
              className={`flex flex-col items-center gap-1 transition ${activeTab === 'profile' ? 'text-emerald-400' : 'hover:text-slate-200'}`}
            >
              <User className="w-5 h-5" />
              <span className="text-[10px] font-medium">Profile</span>
            </button>
          </div>

          {/* Edit Profile Modal */}
          {showAuth && (
            <div className="absolute inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-6 animate-fadeIn">
              <div className="bg-[#111827] border border-slate-800 rounded-3xl p-6 w-full max-w-xs shadow-2xl space-y-4">
                <h3 className="text-lg font-bold text-white">Edit Profile</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Display Name</label>
                    <input 
                      type="text"
                      value={authName}
                      onChange={e => setAuthName(e.target.value)}
                      className="w-full bg-[#161f30] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Email Address</label>
                    <input 
                      type="email"
                      value={authEmail}
                      onChange={e => setAuthEmail(e.target.value)}
                      className="w-full bg-[#161f30] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <button 
                    onClick={() => setShowAuth(false)}
                    className="flex-1 py-2.5 bg-[#161f30] text-slate-300 font-semibold rounded-xl text-xs hover:bg-slate-800 transition"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => { setShowAuth(false); showToast('Profile updated successfully!'); }}
                    className="flex-1 py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs hover:bg-emerald-400 transition"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Modal Popup Overlay */}
          {modalData && (
            <div className="absolute inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-6 animate-fadeIn">
              <div className="bg-[#111827] border border-slate-800 rounded-3xl p-6 w-full max-w-xs shadow-2xl space-y-4">
                <h3 className="text-lg font-bold text-white">{modalData.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{modalData.text}</p>
                <button 
                  onClick={() => setModalData(null)}
                  className="w-full py-3 bg-emerald-500 text-slate-950 font-bold rounded-xl hover:bg-emerald-400 transition text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
