'use client';

import * as React from 'react';
import { useAuth } from '@/context/auth-context';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  HeartPulse, 
  Send, 
  UserCheck, 
  AlertCircle, 
  TrendingUp, 
  UserPlus, 
  Calendar, 
  Activity, 
  Flame, 
  PhoneCall,
  Loader2,
  Clock
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

// Types
interface Message {
  id: string;
  sender: 'user' | 'nurse';
  text: string;
  timestamp: string;
}

interface VitalRecord {
  time: string;
  pulse: number;
  systolic: number;
  diastolic: number;
}

interface PatientRecord {
  id: string;
  name: string;
  week: number;
  risk: 'Low' | 'Medium' | 'High';
  lastVital: string;
  avatar: string;
}

export default function CareDashboard() {
  const { user } = useAuth();
  if (!user) return null;

  const isDoctor = user.email.includes('doctor') || user.name.includes('Dr.');

  return (
    <section id="dashboard" className="relative py-20 bg-slate-950/40 border-y border-white/5 scroll-mt-20 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs uppercase tracking-[0.2em] text-foreground/50 font-semibold">Active Session</span>
            </div>
            <h2 className="text-3xl font-bold text-foreground mt-1">
              Welcome back, {user.name}
            </h2>
            <p className="text-sm text-foreground/60 mt-1">
              {isDoctor ? 'Accessing Naivaidya Physician Portal & Active Charts' : 'Your Naivaidya Maternal & Emergency Care Console'}
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-xs text-foreground/40 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <Clock className="h-3 w-3 text-cyan-400" />
              Response SLA: <strong className="text-foreground">10 mins</strong>
            </span>
          </div>
        </div>

        {isDoctor ? <DoctorPortal /> : <PatientConsole />}
      </div>
    </section>
  );
}

// ----------------------------------------------------
// PATIENT VIEW CONSOLE
// ----------------------------------------------------
function PatientConsole() {
  const [pulse, setPulse] = React.useState('78');
  const [sys, setSys] = React.useState('120');
  const [dia, setDia] = React.useState('80');
  const [isEmergencyActive, setIsEmergencyActive] = React.useState(false);
  const [countdown, setCountdown] = React.useState(5);
  
  // Dynamic Vitals Chart State
  const [vitalsData, setVitalsData] = React.useState<VitalRecord[]>([
    { time: '08:00 AM', pulse: 74, systolic: 118, diastolic: 76 },
    { time: '12:00 PM', pulse: 80, systolic: 122, diastolic: 82 },
    { time: '04:00 PM', pulse: 76, systolic: 119, diastolic: 79 },
    { time: '08:00 PM', pulse: 78, systolic: 120, diastolic: 80 },
  ]);

  // Chat State
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: '1',
      sender: 'nurse',
      text: 'Hello! I am your Naivaidya AI Nurse. How are you feeling today? You can log your vitals, check emergency timelines, or ask me any healthcare questions.',
      timestamp: 'Just now',
    },
  ]);
  const [inputText, setInputText] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const chatEndRef = React.useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  React.useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Countdown timer for Emergency Dispatch
  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isEmergencyActive && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [isEmergencyActive, countdown]);

  const triggerEmergency = () => {
    setIsEmergencyActive(true);
    setCountdown(5);
  };

  const cancelEmergency = () => {
    setIsEmergencyActive(false);
  };

  const handleVitalsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const newRecord: VitalRecord = {
      time: formattedTime,
      pulse: parseInt(pulse) || 72,
      systolic: parseInt(sys) || 120,
      diastolic: parseInt(dia) || 80,
    };

    setVitalsData([...vitalsData, newRecord]);
    
    // Auto Response in Chat
    setMessages(prev => [
      ...prev,
      {
        id: Math.random().toString(),
        sender: 'nurse',
        text: `Vitals recorded! Heart Rate: ${newRecord.pulse} BPM, BP: ${newRecord.systolic}/${newRecord.diastolic} mmHg. These stats look healthy and stable. Keep tracking!`,
        timestamp: 'Just now',
      }
    ]);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(),
      sender: 'user',
      text: inputText,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // AI Nurse Intelligent Reply Simulation
    setTimeout(() => {
      setIsTyping(false);
      let replyText = "I've noted that down. Can you share any other symptoms, or would you like me to connect you with an on-call obstetrician?";
      
      const promptLower = userMsg.text.toLowerCase();
      if (promptLower.includes('emergency') || promptLower.includes('pain') || promptLower.includes('bleeding')) {
        replyText = "⚠️ This sounds critical. Please click the red 'SOS Trigger Emergency' button on your console immediately. We are ready to dispatch an emergency ambulance and alert your primary doctor.";
      } else if (promptLower.includes('medicine') || promptLower.includes('order')) {
        replyText = "I can request an instant 10-minute medicine delivery for you. Please confirm which prescription medications or maternity vitamins you need.";
      } else if (promptLower.includes('diet') || promptLower.includes('food') || promptLower.includes('eat')) {
        replyText = "During pregnancy, focus on rich iron, calcium, and folic acid intakes. Make sure to hydrate with at least 3 liters of water. Avoid unpasteurized dairy and undercooked meats.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'nurse',
          text: replyText,
          timestamp: 'Just now',
        },
      ]);
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Vitals Graph & Log Form */}
      <div className="lg:col-span-2 space-y-6">
        <Card className="border-white/10 bg-slate-950/80 shadow-xl rounded-2xl backdrop-blur-sm overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-4">
            <div>
              <CardTitle className="text-xl font-bold flex items-center gap-2 text-foreground">
                <HeartPulse className="h-5 w-5 text-rose-500 animate-pulse" />
                Vitals Tracking & Telemetry
              </CardTitle>
              <CardDescription className="text-foreground/50">Heart Rate & Blood Pressure trend</CardDescription>
            </div>
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded border border-cyan-400/20">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                BPM
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] bg-pink-500/10 text-pink-400 px-2 py-0.5 rounded border border-pink-400/20">
                <span className="h-1.5 w-1.5 rounded-full bg-pink-400" />
                BP (Sys)
              </span>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[220px] w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={vitalsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPulse" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorSys" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f472b6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#f472b6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" />
                  <XAxis dataKey="time" stroke="#ffffff40" />
                  <YAxis stroke="#ffffff40" />
                  <Tooltip contentStyle={{ backgroundColor: '#090d16', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} />
                  <Area type="monotone" dataKey="pulse" stroke="#22d3ee" strokeWidth={2} fillOpacity={1} fill="url(#colorPulse)" name="Heart Rate (BPM)" />
                  <Area type="monotone" dataKey="systolic" stroke="#f472b6" strokeWidth={2} fillOpacity={1} fill="url(#colorSys)" name="Systolic BP" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Quick entry form */}
            <form onSubmit={handleVitalsSubmit} className="grid grid-cols-3 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/5 items-end">
              <div>
                <label className="text-[11px] text-foreground/60 block mb-1">Pulse (BPM)</label>
                <Input 
                  type="number" 
                  value={pulse}
                  onChange={(e) => setPulse(e.target.value)}
                  className="bg-white/5 border-white/10 rounded-xl text-center font-bold text-cyan-400"
                  required 
                />
              </div>
              <div>
                <label className="text-[11px] text-foreground/60 block mb-1">Systolic BP</label>
                <Input 
                  type="number" 
                  value={sys}
                  onChange={(e) => setSys(e.target.value)}
                  className="bg-white/5 border-white/10 rounded-xl text-center font-bold text-pink-400"
                  required 
                />
              </div>
              <div>
                <label className="text-[11px] text-foreground/60 block mb-1">Diastolic BP</label>
                <Input 
                  type="number" 
                  value={dia}
                  onChange={(e) => setDia(e.target.value)}
                  className="bg-white/5 border-white/10 rounded-xl text-center font-bold"
                  required 
                />
              </div>
              <Button type="submit" size="sm" className="col-span-3 sm:col-span-1 w-full bg-primary hover:bg-primary/90 h-9 rounded-xl font-semibold cursor-pointer">
                Log Vitals
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* SOS Emergency Console */}
        <Card className="border-red-500/20 bg-red-950/10 shadow-xl rounded-2xl overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-red-500" />
          <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-500/10 border border-red-500/20 text-red-500">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-red-500">Emergency Distress Console</h3>
                <p className="text-sm text-foreground/60 leading-relaxed mt-1">
                  Experiencing intense pain, contractions, or bleeding? Pressing the button initiates a rapid 10-second alert dispatcher.
                </p>
              </div>
            </div>

            <div className="w-full md:w-auto">
              <AnimatePresence mode="wait">
                {!isEmergencyActive ? (
                  <Button 
                    onClick={triggerEmergency}
                    size="lg" 
                    className="w-full md:w-auto bg-red-600 hover:bg-red-500 text-white font-bold px-8 h-12 rounded-xl transition-all shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Flame className="h-4 w-4 fill-white animate-pulse" />
                    SOS Trigger Emergency
                  </Button>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full md:min-w-[280px] rounded-xl border border-red-500/30 bg-slate-950 p-4 text-center space-y-3"
                  >
                    {countdown > 0 ? (
                      <>
                        <h4 className="text-sm font-semibold text-red-500 animate-pulse">DISPATCHING IN {countdown}S</h4>
                        <p className="text-xs text-foreground/50">Your active GPS coordinates are shared.</p>
                        <Button 
                          onClick={cancelEmergency} 
                          variant="outline" 
                          size="sm" 
                          className="w-full border-white/10 hover:bg-red-500/10 hover:text-red-400 text-[11px] h-8 rounded-lg cursor-pointer"
                        >
                          Cancel Alert
                        </Button>
                      </>
                    ) : (
                      <div className="py-1">
                        <div className="flex justify-center mb-1">
                          <Loader2 className="h-5 w-5 animate-spin text-red-500" />
                        </div>
                        <h4 className="text-sm font-semibold text-red-500">Ambulance & Doctor Dispatched</h4>
                        <p className="text-[11px] text-emerald-400 mt-1">ETA: Mumbai West (8 minutes)</p>
                        <Button 
                          onClick={cancelEmergency} 
                          variant="ghost" 
                          size="sm" 
                          className="mt-2 text-[10px] text-foreground/40 hover:text-foreground cursor-pointer"
                        >
                          Reset
                        </Button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Nurse Consultation Chat */}
      <Card className="border-white/10 bg-slate-950/80 shadow-xl rounded-2xl flex flex-col h-[460px] overflow-hidden backdrop-blur-sm lg:col-span-1">
        <CardHeader className="border-b border-white/5 px-6 py-4 flex flex-row items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
            <Activity className="h-4 w-4 animate-pulse" />
          </div>
          <div>
            <CardTitle className="text-sm font-bold text-foreground">Naivaidya AI Nurse</CardTitle>
            <CardDescription className="text-[11px] text-foreground/50 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              On-Call Instant Response
            </CardDescription>
          </div>
        </CardHeader>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[85%] ${
                msg.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
              }`}
            >
              <div
                className={`p-3 rounded-2xl leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-primary text-primary-foreground rounded-tr-none'
                    : 'bg-white/5 border border-white/10 text-foreground/90 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[9px] text-foreground/30 mt-1 px-1">{msg.timestamp}</span>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-center gap-2 text-foreground/40 bg-white/5 border border-white/5 px-3 py-2 rounded-xl rounded-tl-none max-w-max">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Typing advice...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <form onSubmit={handleSendMessage} className="p-4 border-t border-white/5 flex gap-2">
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type symptoms or dietary questions..."
            className="flex-1 bg-white/5 border-white/10 rounded-xl h-10 text-xs focus-visible:ring-primary"
          />
          <Button type="submit" size="icon" className="h-10 w-10 bg-primary hover:bg-primary/95 text-primary-foreground rounded-xl shrink-0 cursor-pointer">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </Card>
    </div>
  );
}

// ----------------------------------------------------
// CLINICAL PHYSICIAN PORTAL (DOCTOR VIEW)
// ----------------------------------------------------
function DoctorPortal() {
  const [patients, setPatients] = React.useState<PatientRecord[]>([
    { id: '1', name: 'Pooja Patel', week: 24, risk: 'High', lastVital: 'BP 142/92, Pulse 89', avatar: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?w=150&auto=format&fit=crop&q=80' },
    { id: '2', name: 'Meera Sen', week: 32, risk: 'Medium', lastVital: 'BP 125/82, Pulse 76', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80' },
    { id: '3', name: 'Alia Khan', week: 14, risk: 'Low', lastVital: 'BP 118/76, Pulse 72', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
  ]);

  const [newName, setNewName] = React.useState('');
  const [newWeek, setNewWeek] = React.useState('12');
  const [newRisk, setNewRisk] = React.useState<'Low' | 'Medium' | 'High'>('Low');

  const addPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newPat: PatientRecord = {
      id: Math.random().toString(),
      name: newName,
      week: parseInt(newWeek) || 12,
      risk: newRisk,
      lastVital: 'Pending initial telemetry logs',
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 1000000)}?w=150&auto=format&fit=crop&q=80`,
    };

    setPatients([newPat, ...patients]);
    setNewName('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Patient Charts List */}
      <div className="lg:col-span-2 space-y-6">
        <Card className="border-white/10 bg-slate-950/80 shadow-xl rounded-2xl backdrop-blur-sm">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-xl font-bold flex items-center gap-2 text-foreground">
              <UserCheck className="h-5 w-5 text-cyan-400" />
              Active Patient Surveillance Board
            </CardTitle>
            <CardDescription className="text-foreground/50">Real-time status of connected maternal telemetry bands</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {patients.map((pat) => (
                <div 
                  key={pat.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <img src={pat.avatar} alt={pat.name} className="h-11 w-11 rounded-full object-cover border border-white/10" />
                    <div>
                      <h4 className="font-bold text-foreground">{pat.name}</h4>
                      <p className="text-xs text-foreground/50 mt-0.5">Pregnancy Progress: <strong className="text-foreground/80">{pat.week} Weeks</strong></p>
                    </div>
                  </div>

                  <div className="w-full sm:w-auto flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
                    <span 
                      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                        pat.risk === 'High' 
                          ? 'bg-red-500/10 text-red-400 ring-red-500/20' 
                          : pat.risk === 'Medium' 
                          ? 'bg-yellow-500/10 text-yellow-400 ring-yellow-500/20' 
                          : 'bg-green-500/10 text-green-400 ring-green-500/20'
                      }`}
                    >
                      {pat.risk} Risk Profile
                    </span>
                    <span className="text-[11px] text-foreground/60 flex items-center gap-1">
                      <Activity className="h-3 w-3 text-rose-500 shrink-0" />
                      {pat.lastVital}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Record Form */}
      <div className="space-y-6">
        <Card className="border-white/10 bg-slate-950/80 shadow-xl rounded-2xl backdrop-blur-sm">
          <CardHeader className="border-b border-white/5 pb-4">
            <CardTitle className="text-base font-bold flex items-center gap-2 text-foreground">
              <UserPlus className="h-5 w-5 text-pink-400" />
              Enroll New Patient telemetry
            </CardTitle>
            <CardDescription className="text-xs text-foreground/50">Register patients to activate vital tracking telemetry bands.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={addPatient} className="space-y-4">
              <div>
                <label className="text-xs text-foreground/70 block mb-1">Full Name</label>
                <Input 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Diya Sen"
                  className="bg-white/5 border-white/10 rounded-xl h-10 text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-foreground/70 block mb-1">Gestation Week</label>
                  <Input 
                    type="number"
                    value={newWeek}
                    onChange={(e) => setNewWeek(e.target.value)}
                    min="1"
                    max="42"
                    className="bg-white/5 border-white/10 rounded-xl h-10 text-xs text-center font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs text-foreground/70 block mb-1">Risk Profile</label>
                  <select 
                    value={newRisk}
                    onChange={(e) => setNewRisk(e.target.value as any)}
                    className="w-full bg-slate-900 border border-white/10 hover:border-white/20 rounded-xl h-10 text-xs px-3 text-foreground outline-hidden focus:ring-1 focus:ring-primary font-semibold"
                  >
                    <option value="Low">Low Risk</option>
                    <option value="Medium">Medium Risk</option>
                    <option value="High">High Risk</option>
                  </select>
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-sm font-semibold h-11 rounded-xl cursor-pointer">
                Provision Telemetry Account
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Doctor Quick Actions */}
        <Card className="border-white/10 bg-slate-950/80 shadow-xl rounded-2xl overflow-hidden relative">
          <CardContent className="p-5 space-y-3.5">
            <h4 className="text-xs uppercase tracking-wider text-foreground/40 font-bold">Quick Diagnostics</h4>
            <div className="space-y-2">
              <Button variant="outline" className="w-full flex items-center justify-start gap-2.5 border-white/10 hover:bg-white/5 text-xs text-foreground/80 h-10 rounded-xl cursor-pointer">
                <Calendar className="h-4 w-4 text-cyan-400" />
                Appointments Scheduler
              </Button>
              <Button variant="outline" className="w-full flex items-center justify-start gap-2.5 border-white/10 hover:bg-white/5 text-xs text-foreground/80 h-10 rounded-xl cursor-pointer">
                <PhoneCall className="h-4 w-4 text-emerald-400" />
                Join On-Call Video Bridge
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
