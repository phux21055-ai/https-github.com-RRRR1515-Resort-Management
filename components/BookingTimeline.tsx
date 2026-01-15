
import React, { useMemo } from 'react';
import { Room, Booking, PaymentStatus } from '../types';
import { format, addDays, differenceInDays, parseISO, startOfDay, isWithinInterval, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';

interface TimelineProps {
  rooms: Room[];
  bookings: Booking[];
}

const BookingTimeline: React.FC<TimelineProps> = ({ rooms, bookings }) => {
  // เริ่มจากต้นเดือนปัจจุบันเพื่อให้ดูเหมือนภาพตัวอย่าง
  const startDate = startOfMonth(new Date());
  const endDate = endOfMonth(addDays(startDate, 30));
  const dates = eachDayOfInterval({ start: startDate, end: endDate });

  const CELL_WIDTH = 40;

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-white">
        <div>
          <h2 className="font-bold text-slate-800 text-sm">Booking Timeline</h2>
          <p className="text-[11px] text-slate-400">Visualize guest stay durations by room</p>
        </div>
        <div className="flex gap-4 text-[11px] font-bold">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-blue-200 rounded-sm"></div> Pending Review</div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-emerald-200 rounded-sm"></div> Approved</div>
        </div>
      </div>
      
      <div className="overflow-auto flex-1 bg-slate-50">
        <div className="relative inline-block min-w-full">
          {/* Timeline Header */}
          <div className="flex sticky top-0 z-20 bg-white border-b border-slate-200">
            <div className="w-48 sticky left-0 z-30 bg-white border-r border-slate-200 p-3 text-[11px] font-bold text-slate-500 uppercase flex items-end">
              Room Name
            </div>
            <div className="flex">
              {dates.map((date, i) => (
                <div key={i} style={{ width: CELL_WIDTH }} className="flex-shrink-0 text-center border-r border-slate-100 py-2">
                  <div className="text-[9px] font-bold text-slate-400">{format(date, 'EEE').charAt(0)}</div>
                  <div className="text-[11px] font-bold text-slate-700">{format(date, 'd')}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Grid Rows */}
          {rooms.map(room => (
            <div key={room.id} className="flex border-b border-slate-100 group">
              <div className="w-48 sticky left-0 z-10 bg-white group-hover:bg-slate-50 border-r border-slate-200 p-3 flex flex-col justify-center">
                <span className="text-xs font-bold text-slate-800">{room.name}</span>
                <span className="text-[10px] text-slate-400">{room.type}</span>
              </div>
              <div className="flex relative min-h-[48px]">
                {/* Background lines */}
                {dates.map((_, i) => (
                  <div key={i} style={{ width: CELL_WIDTH }} className="flex-shrink-0 border-r border-slate-100/50 h-full"></div>
                ))}

                {/* Booking Bars */}
                {bookings.filter(b => b.roomId === room.id).map(booking => {
                  const checkIn = parseISO(booking.checkIn);
                  const checkOut = parseISO(booking.checkOut);
                  
                  // คำนวณตำแหน่งเริ่มต้นและความยาว
                  const startOffset = differenceInDays(checkIn, startDate);
                  const duration = differenceInDays(checkOut, checkIn);
                  
                  if (startOffset + duration < 0 || startOffset > dates.length) return null;

                  return (
                    <div 
                      key={booking.id}
                      className={`absolute top-2 h-8 rounded-md shadow-sm border px-2 flex items-center text-[10px] truncate font-medium z-10 cursor-pointer hover:brightness-95 transition-all
                        ${booking.paymentStatus === PaymentStatus.Approved ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 
                          booking.paymentStatus === PaymentStatus.Cancelled ? 'bg-rose-100 text-rose-800 border-rose-200' :
                          'bg-blue-100 text-blue-800 border-blue-200'}
                      `}
                      style={{ 
                        left: startOffset * CELL_WIDTH + 4, 
                        width: Math.max(duration * CELL_WIDTH - 8, 40)
                      }}
                      title={`${booking.guestName} (฿${booking.totalPrice})`}
                    >
                      <img src={booking.paymentSlip} className="w-4 h-4 rounded-full mr-2 hidden sm:block object-cover" />
                      {booking.guestName}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingTimeline;
