
import React from 'react';
import { Booking, PaymentStatus, Room } from '../types';
import { CheckCircle, Clock, XCircle, User, Mail, Phone, MoreHorizontal } from 'lucide-react';

interface KanbanProps {
  bookings: Booking[];
  rooms: Room[];
  onUpdateStatus: (bookingId: string, status: PaymentStatus) => void;
}

const BookingKanban: React.FC<KanbanProps> = ({ bookings, rooms, onUpdateStatus }) => {
  const statuses = [PaymentStatus.Pending, PaymentStatus.Approved, PaymentStatus.Cancelled];

  const getRoomName = (roomId: string) => rooms.find(r => r.id === roomId)?.name || 'Unknown Room';

  return (
    <div className="flex gap-6 overflow-x-auto pb-4 h-full items-start">
      {statuses.map(status => {
        const filtered = bookings.filter(b => b.paymentStatus === status);
        const headerColor = status === PaymentStatus.Approved ? 'bg-emerald-100 text-emerald-800' : 
                          status === PaymentStatus.Pending ? 'bg-blue-100 text-blue-800' : 
                          'bg-slate-200 text-slate-800';
        
        return (
          <div key={status} className="flex-shrink-0 w-[320px] flex flex-col gap-4">
            <div className={`px-3 py-1.5 rounded-md flex items-center gap-2 font-bold text-[12px] shadow-sm ${headerColor} w-fit`}>
              {status}
              <span className="opacity-50 font-normal">{filtered.length}</span>
            </div>
            
            <div className="flex flex-col gap-4 min-h-[200px] bg-slate-100/30 p-2 rounded-xl border border-dashed border-slate-200">
              {filtered.map(booking => (
                <div key={booking.id} className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden group hover:border-emerald-400 transition-all cursor-default flex flex-col">
                  {booking.paymentSlip && (
                    <img src={booking.paymentSlip} className="h-32 w-full object-cover border-b border-slate-100" />
                  )}
                  <div className="p-4 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                       <h3 className="font-bold text-slate-800 text-sm">{booking.guestName}</h3>
                       <button className="text-slate-300 hover:text-slate-600"><MoreHorizontal size={16} /></button>
                    </div>

                    <div className="space-y-1 text-[11px] text-slate-500">
                      <div className="flex justify-between border-b border-slate-50 pb-1">
                        <span>Check-in Date</span>
                        <span className="text-slate-700 font-medium">{booking.checkIn}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-50 pb-1">
                        <span>Check-out Date</span>
                        <span className="text-slate-700 font-medium">{booking.checkOut}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-50 pb-1">
                        <span>Room</span>
                        <span className="bg-blue-50 text-blue-600 px-1.5 rounded font-bold">{getRoomName(booking.roomId)}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-50 pb-1">
                        <span>Number of Guests</span>
                        <span className="text-slate-700 font-medium">{booking.guestsCount}</span>
                      </div>
                      <div className="flex justify-between font-bold text-slate-800 pt-1">
                        <span>Total Price</span>
                        <span>฿{booking.totalPrice.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col gap-1 text-[11px] text-slate-400">
                      <div className="flex items-center gap-1.5 truncate"><Mail size={12}/> {booking.email}</div>
                      <div className="flex items-center gap-1.5"><Phone size={12}/> {booking.phone}</div>
                    </div>
                    
                    <div className="flex gap-2 pt-2 mt-auto">
                      {status !== PaymentStatus.Approved && (
                        <button 
                          onClick={() => onUpdateStatus(booking.id, PaymentStatus.Approved)}
                          className="flex-1 text-[10px] font-bold py-1.5 rounded bg-emerald-600 text-white hover:bg-emerald-700 uppercase"
                        >
                          Approve
                        </button>
                      )}
                      {status === PaymentStatus.Approved && (
                        <button 
                          onClick={() => onUpdateStatus(booking.id, PaymentStatus.Pending)}
                          className="flex-1 text-[10px] font-bold py-1.5 rounded bg-blue-600 text-white hover:bg-blue-700 uppercase"
                        >
                          Revoke
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="py-8 text-center text-slate-400 text-[11px]">
                  No records
                </div>
              )}
              <button className="w-full py-2 border border-slate-200 border-dashed rounded text-[11px] text-slate-400 hover:bg-white hover:text-slate-600 transition-colors">+ Add record</button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BookingKanban;
