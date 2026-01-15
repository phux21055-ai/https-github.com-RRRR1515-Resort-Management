
import React, { useState } from 'react';
import { Room, RoomType } from '../types';
import { Calendar, User, Mail, Phone, CreditCard, Users, BedDouble, Info } from 'lucide-react';

interface BookingFormProps {
  rooms: Room[];
  onSubmit: (data: any) => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ rooms, onSubmit }) => {
  const [formData, setFormData] = useState({
    guestName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    roomId: '',
    guestsCount: 1
  });

  const selectedRoom = rooms.find(r => r.id === formData.roomId);
  const diffDays = formData.checkIn && formData.checkOut 
    ? Math.ceil((new Date(formData.checkOut).getTime() - new Date(formData.checkIn).getTime()) / (1000 * 60 * 60 * 24))
    : 0;
  
  const totalPrice = selectedRoom && diffDays > 0 ? selectedRoom.pricePerNight * diffDays : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (diffDays <= 0) return alert("Check-out date must be after check-in date.");
    onSubmit({ ...formData, totalPrice });
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden mt-10">
      <div className="h-48 bg-slate-100 flex flex-col items-center justify-center relative border-b border-slate-200">
         <div className="absolute top-4 right-4 bg-white/80 px-3 py-1.5 rounded-md text-[11px] font-bold text-slate-500 cursor-pointer hover:bg-white">+ Add a cover image</div>
         <div className="w-20 h-20 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
           <BedDouble size={40} />
         </div>
         <div className="mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">+ Add a logo</div>
      </div>

      <div className="p-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-3">Book Your Stay at LuxeHaven Resort</h1>
          <p className="text-slate-500 max-w-lg mx-auto text-sm leading-relaxed">Please fill out the form below to request a room booking. Our staff will review your submission and confirm your reservation via email or phone. Attach your payment slip for faster processing.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Guest Name</label>
            <input 
              required
              type="text" 
              className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"
              placeholder="Your full name"
              value={formData.guestName}
              onChange={e => setFormData({...formData, guestName: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Check-in Date</label>
              <input 
                required
                type="date" 
                className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"
                value={formData.checkIn}
                onChange={e => setFormData({...formData, checkIn: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Check-out Date</label>
              <input 
                required
                type="date" 
                className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"
                value={formData.checkOut}
                onChange={e => setFormData({...formData, checkOut: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Number of Guests</label>
              <input 
                required
                type="number" 
                min="1"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"
                value={formData.guestsCount}
                onChange={e => setFormData({...formData, guestsCount: parseInt(e.target.value)})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Preferred Room</label>
              <select 
                required
                className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"
                value={formData.roomId}
                onChange={e => setFormData({...formData, roomId: e.target.value})}
              >
                <option value="">Select a room...</option>
                {rooms.map(room => (
                  <option key={room.id} value={room.id}>{room.name} ({room.type})</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Payment Slip</label>
            <div className="border-2 border-dashed border-slate-200 rounded-lg p-10 text-center flex flex-col items-center justify-center hover:bg-slate-50 transition-colors cursor-pointer">
               <Info size={24} className="text-slate-300 mb-2" />
               <p className="text-xs text-slate-400">Drop files here or <span className="text-emerald-600 font-bold underline">browse</span></p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email</label>
              <input 
                required
                type="email" 
                className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"
                placeholder="your@email.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Phone Number</label>
              <input 
                required
                type="tel" 
                className="w-full px-4 py-2.5 border border-slate-200 rounded-md focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm"
                placeholder="08XXXXXXXX"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          {totalPrice > 0 && (
            <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100 flex justify-between items-center">
              <span className="text-sm text-emerald-800 font-medium">Estimated Total Price:</span>
              <span className="text-xl font-black text-emerald-700">฿{totalPrice.toLocaleString()}</span>
            </div>
          )}

          <div className="flex justify-between items-center pt-6">
            <button type="button" className="text-xs font-bold text-emerald-600 underline">Clear form</button>
            <button 
              type="submit"
              className="bg-slate-900 text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-black transition-all active:scale-95"
            >
              Submit
            </button>
          </div>
        </form>
      </div>

      <div className="bg-slate-50 py-4 px-10 border-t border-slate-100 flex items-center gap-2 text-[10px] text-slate-400">
        <div className="w-5 h-5 bg-slate-400 rounded-sm flex items-center justify-center text-white font-black">A</div>
        LuxeHaven Resort Management | <span className="underline">Report abuse</span>
      </div>
    </div>
  );
};

export default BookingForm;
