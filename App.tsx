
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Room, 
  Booking, 
  ViewType, 
  PaymentStatus, 
  RoomStatus,
  RoomType 
} from './types';
import { INITIAL_ROOMS, INITIAL_BOOKINGS } from './constants';
import { getResortInsights } from './services/geminiService';
import BookingTimeline from './components/BookingTimeline';
import BookingKanban from './components/BookingKanban';
import BookingList from './components/BookingList';
import BookingForm from './components/BookingForm';
import { 
  LayoutDashboard, 
  BedDouble, 
  CalendarRange, 
  Kanban, 
  Calendar as CalendarIcon, 
  PlusCircle,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Menu,
  Table as TableIcon,
  ChevronDown
} from 'lucide-react';

const App: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [currentView, setCurrentView] = useState<ViewType>('Dashboard');
  const [aiInsights, setAiInsights] = useState<string>('Generating AI operational insights...');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const fetchInsights = useCallback(async () => {
    const insights = await getResortInsights(rooms, bookings);
    setAiInsights(insights || "No insights available.");
  }, [rooms, bookings]);

  useEffect(() => {
    fetchInsights();
  }, [fetchInsights]);

  const handleUpdatePaymentStatus = (bookingId: string, status: PaymentStatus) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, paymentStatus: status } : b));
  };

  const handleNewBooking = (data: any) => {
    const newBooking: Booking = {
      ...data,
      id: `${Math.floor(Math.random() * 1000)}`,
      paymentStatus: PaymentStatus.Pending,
      createdTime: new Date().toISOString(),
      paymentSlip: 'https://picsum.photos/seed/new/100/100'
    };
    setBookings(prev => [...prev, newBooking]);
    setCurrentView('List');
    alert("Booking request received!");
  };

  const renderContent = () => {
    switch (currentView) {
      case 'Dashboard':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center flex flex-col items-center justify-center min-h-[300px]">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mb-4">
                <LayoutDashboard size={32} />
              </div>
              <h1 className="text-2xl font-bold text-slate-800">Welcome to LuxeHaven Operations</h1>
              <p className="text-slate-500 mt-2 max-w-md">Use the navigation on the left to manage rooms, bookings, and guest requests.</p>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setCurrentView('List')} className="bg-emerald-700 text-white px-6 py-2 rounded-lg font-bold shadow-lg hover:bg-emerald-800 transition-all">Go to Bookings</button>
                <button onClick={() => setCurrentView('Rooms')} className="bg-white border border-slate-200 text-slate-600 px-6 py-2 rounded-lg font-bold hover:bg-slate-50 transition-all">Manage Rooms</button>
              </div>
            </div>
            
            <div className="bg-slate-900 rounded-xl p-6 text-white overflow-hidden relative">
              <Sparkles className="absolute -top-4 -right-4 w-32 h-32 text-white/5" />
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={20} className="text-amber-400" />
                <h3 className="font-bold">Operational Insights</h3>
              </div>
              <div className="text-sm opacity-90 leading-relaxed whitespace-pre-wrap">
                {aiInsights}
              </div>
            </div>
          </div>
        );
      case 'Rooms':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {rooms.map(room => (
              <div key={room.id} className="bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm flex flex-col">
                <div className="h-40 overflow-hidden relative">
                  <img src={room.image} className="w-full h-full object-cover" />
                  <div className={`absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    room.status === RoomStatus.Clean ? 'bg-blue-100 text-blue-700' : 
                    room.status === RoomStatus.Dirty ? 'bg-rose-100 text-rose-700' : 'bg-cyan-100 text-cyan-700'
                  }`}>
                    {room.status}
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-slate-800">{room.name}</h3>
                    <span className="text-emerald-700 font-bold text-sm">฿{room.pricePerNight.toLocaleString()}</span>
                  </div>
                  <div className="flex gap-2 mb-4">
                    <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-[10px] font-bold">{room.type}</span>
                    <span className="text-slate-400 text-[10px]">Avg. Occupancy: <span className="text-slate-700 font-bold">{room.avgOccupancy}%</span></span>
                  </div>
                  <div className="mt-auto pt-4 border-t border-slate-100 flex gap-2">
                    <button onClick={() => setRooms(r => r.map(it => it.id === room.id ? {...it, status: RoomStatus.Clean} : it))} className="flex-1 py-1.5 bg-slate-100 text-slate-600 rounded text-[11px] font-bold hover:bg-slate-200">Mark Clean</button>
                    <button className="flex-1 py-1.5 border border-slate-200 rounded text-[11px] font-bold text-slate-500">History</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      case 'List':
        return <BookingList bookings={bookings} rooms={rooms} />;
      case 'Kanban':
        return <BookingKanban bookings={bookings} rooms={rooms} onUpdateStatus={handleUpdatePaymentStatus} />;
      case 'Timeline':
        return <BookingTimeline rooms={rooms} bookings={bookings} />;
      case 'Calendar':
        return (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
            <CalendarIcon size={48} className="mx-auto text-slate-200 mb-4" />
            <h2 className="text-xl font-bold text-slate-800">Monthly Calendar</h2>
            <p className="text-slate-500 mt-2">Current month view of check-ins and check-outs.</p>
            <div className="mt-8 grid grid-cols-7 gap-2 max-w-4xl mx-auto">
              {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <div key={d} className="text-[10px] font-bold text-slate-400 uppercase">{d}</div>)}
              {Array.from({length: 30}).map((_, i) => (
                <div key={i} className="aspect-square border border-slate-100 rounded bg-slate-50/30 flex items-start justify-end p-1 text-[10px] text-slate-300">
                  {i+1}
                </div>
              ))}
            </div>
          </div>
        );
      case 'Form':
        return <BookingForm rooms={rooms} onSubmit={handleNewBooking} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-[#f1f5f9] font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Sidebar - Dark Green Forest Theme */}
      <aside className="w-[260px] bg-[#347d4e] flex flex-col text-white/90 border-r border-emerald-800/20 shrink-0">
        <div className="p-5 flex items-center gap-3 border-b border-emerald-600/30">
          <div className="w-8 h-8 bg-white/20 rounded flex items-center justify-center">
            <BedDouble size={20} />
          </div>
          <div>
            <h1 className="font-bold text-sm tracking-tight flex items-center gap-1">
              Resort Management <ChevronDown size={14} className="opacity-50" />
            </h1>
          </div>
        </div>

        <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
          <div className="px-3 py-2 text-[11px] font-bold text-white/40 uppercase tracking-widest mt-2">General</div>
          <button onClick={() => setCurrentView('Dashboard')} className={`flex items-center gap-2.5 px-3 py-2 rounded-md transition-colors text-sm ${currentView === 'Dashboard' ? 'bg-white/10 text-white font-bold' : 'hover:bg-white/5'}`}>
            <LayoutDashboard size={18} className="opacity-70" /> Rooms
          </button>

          <div className="px-3 py-2 text-[11px] font-bold text-white/40 uppercase tracking-widest mt-4">Bookings</div>
          <button onClick={() => setCurrentView('List')} className={`flex items-center gap-2.5 px-3 py-2 rounded-md transition-colors text-sm ${currentView === 'List' ? 'bg-white/10 text-white font-bold' : 'hover:bg-white/5'}`}>
            <TableIcon size={18} className="opacity-70" /> Booking List
          </button>
          <button onClick={() => setCurrentView('Kanban')} className={`flex items-center gap-2.5 px-3 py-2 rounded-md transition-colors text-sm ${currentView === 'Kanban' ? 'bg-white/10 text-white font-bold' : 'hover:bg-white/5'}`}>
            <Kanban size={18} className="opacity-70" /> Booking Kanban
          </button>
          <button onClick={() => setCurrentView('Timeline')} className={`flex items-center gap-2.5 px-3 py-2 rounded-md transition-colors text-sm ${currentView === 'Timeline' ? 'bg-white/10 text-white font-bold' : 'hover:bg-white/5'}`}>
            <CalendarRange size={18} className="opacity-70" /> Booking Timeline
          </button>
          <button onClick={() => setCurrentView('Calendar')} className={`flex items-center gap-2.5 px-3 py-2 rounded-md transition-colors text-sm ${currentView === 'Calendar' ? 'bg-white/10 text-white font-bold' : 'hover:bg-white/5'}`}>
            <CalendarIcon size={18} className="opacity-70" /> Booking Calendar
          </button>

          <div className="px-3 py-2 text-[11px] font-bold text-white/40 uppercase tracking-widest mt-6">Public Links</div>
          <button onClick={() => setCurrentView('Form')} className="flex items-center gap-2.5 px-3 py-2 rounded-md hover:bg-white/5 transition-colors text-sm">
            <PlusCircle size={18} className="opacity-70" /> Booking Form
          </button>
        </nav>

        <div className="p-4 bg-emerald-900/40 text-[10px] text-white/60">
          <p className="font-bold text-white/90">Previewing as Yourself</p>
          <p>Standard Manager Access</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header Bar */}
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
             <span className="hover:text-emerald-700 cursor-pointer transition-colors">Data</span>
             <span className="hover:text-emerald-700 cursor-pointer transition-colors">Automations</span>
             <span className="text-emerald-700 font-bold border-b-2 border-emerald-700 py-4 h-14 flex items-center">Interfaces</span>
             <span className="hover:text-emerald-700 cursor-pointer transition-colors">Forms</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="bg-slate-900 text-white px-3 py-1.5 rounded-md text-[11px] font-bold hover:bg-black transition-colors">Publish</button>
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">AD</div>
          </div>
        </header>

        {/* View Title & Tools */}
        <div className="bg-white border-b border-slate-200 px-6 py-4 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>Bookings</span> <ChevronRight size={12} /> <span className="text-slate-900 font-bold">{currentView === 'List' ? 'Booking List' : currentView}</span>
            </div>
            <button className="bg-slate-900 text-white px-4 py-1.5 rounded-md text-[11px] font-bold flex items-center gap-2">
              <PlusCircle size={14} /> Add record
            </button>
          </div>
        </div>

        {/* Dynamic View Area */}
        <div className="flex-1 p-6 overflow-auto scrollbar-thin scrollbar-thumb-slate-200">
           {renderContent()}
        </div>
        
        {/* Footer info like in Airtable */}
        <footer className="h-8 bg-white border-t border-slate-200 px-4 flex items-center justify-between text-[10px] text-slate-400 shrink-0">
          <div className="flex gap-4">
            <span>{bookings.length} records</span>
            {currentView === 'List' && <span>Sum: ฿{bookings.reduce((sum, b) => sum + b.totalPrice, 0).toLocaleString()}</span>}
          </div>
          <div className="flex gap-2">
            <span className="hover:text-slate-600 cursor-pointer">Feedback</span>
            <span>•</span>
            <span className="hover:text-slate-600 cursor-pointer">Help</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
