
import React from 'react';
import { Booking, Room, PaymentStatus } from '../types';

interface ListProps {
  bookings: Booking[];
  rooms: Room[];
}

const BookingList: React.FC<ListProps> = ({ bookings, rooms }) => {
  const getRoomName = (id: string) => rooms.find(r => r.id === id)?.name || id;

  const statusGroups = [PaymentStatus.Cancelled, PaymentStatus.Pending, PaymentStatus.Approved];

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
      <table className="w-full text-left text-sm border-collapse">
        <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
          <tr>
            <th className="px-4 py-2 border-r border-slate-200 w-24 text-[11px] uppercase tracking-wider">Booking ID</th>
            <th className="px-4 py-2 border-r border-slate-200 text-[11px] uppercase tracking-wider">Guest Name</th>
            <th className="px-4 py-2 border-r border-slate-200 text-[11px] uppercase tracking-wider">Check-in</th>
            <th className="px-4 py-2 border-r border-slate-200 text-[11px] uppercase tracking-wider">Check-out</th>
            <th className="px-4 py-2 border-r border-slate-200 text-[11px] uppercase tracking-wider">Room</th>
            <th className="px-4 py-2 border-r border-slate-200 text-[11px] uppercase tracking-wider text-center">Guests</th>
            <th className="px-4 py-2 border-r border-slate-200 text-[11px] uppercase tracking-wider">Total Price</th>
            <th className="px-4 py-2 border-r border-slate-200 text-[11px] uppercase tracking-wider text-center">Slip</th>
            <th className="px-4 py-2 border-r border-slate-200 text-[11px] uppercase tracking-wider">Email</th>
            <th className="px-4 py-2 text-[11px] uppercase tracking-wider">Phone</th>
          </tr>
        </thead>
        <tbody>
          {statusGroups.map(status => {
            const group = bookings.filter(b => b.paymentStatus === status);
            if (group.length === 0) return null;
            return (
              <React.Fragment key={status}>
                <tr className="bg-slate-50/50 border-b border-slate-200">
                  <td colSpan={10} className="px-4 py-1.5">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                        status === PaymentStatus.Approved ? 'bg-emerald-100 text-emerald-700' :
                        status === PaymentStatus.Pending ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {status}
                      </span>
                      <span className="text-slate-400 text-[11px] font-bold">{group.length}</span>
                    </div>
                  </td>
                </tr>
                {group.map(b => (
                  <tr key={b.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-2 border-r border-slate-100 text-slate-400">{b.id}</td>
                    <td className="px-4 py-2 border-r border-slate-100 font-medium text-slate-800">{b.guestName}</td>
                    <td className="px-4 py-2 border-r border-slate-100">{b.checkIn}</td>
                    <td className="px-4 py-2 border-r border-slate-100">{b.checkOut}</td>
                    <td className="px-4 py-2 border-r border-slate-100"><span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-[11px] font-medium">{getRoomName(b.roomId)}</span></td>
                    <td className="px-4 py-2 border-r border-slate-100 text-center">{b.guestsCount}</td>
                    <td className="px-4 py-2 border-r border-slate-100 font-medium">฿{b.totalPrice.toLocaleString()}</td>
                    <td className="px-4 py-2 border-r border-slate-100 text-center">
                      {b.paymentSlip && <img src={b.paymentSlip} className="w-6 h-6 rounded border border-slate-200 inline-block object-cover" />}
                    </td>
                    <td className="px-4 py-2 border-r border-slate-100 text-slate-500 truncate max-w-[150px]">{b.email}</td>
                    <td className="px-4 py-2 text-slate-500">{b.phone}</td>
                  </tr>
                ))}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default BookingList;
