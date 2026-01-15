
import { Room, RoomType, RoomStatus, Booking, PaymentStatus } from './types';

export const INITIAL_ROOMS: Room[] = Array.from({ length: 15 }, (_, i) => {
  const id = (i + 1).toString().padStart(2, '0');
  const typeIdx = i % 3;
  const types = [RoomType.Standard, RoomType.Deluxe, RoomType.Villa];
  const prices = [1800, 2400, 3500];
  const occupancy = [82, 74, 65, 88, 91];
  
  return {
    id: `R${id}`,
    name: `Room ${id}`,
    type: types[typeIdx],
    pricePerNight: prices[typeIdx],
    status: i === 1 ? RoomStatus.Dirty : i === 2 ? RoomStatus.Maintenance : RoomStatus.Clean,
    image: `https://picsum.photos/seed/room${id}/400/300`,
    avgOccupancy: occupancy[i % 5]
  };
});

const getDayOffset = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: '1',
    guestName: 'Sopida Chaiyasit',
    checkIn: getDayOffset(-2),
    checkOut: getDayOffset(1),
    roomId: 'R01',
    guestsCount: 2,
    totalPrice: 3900,
    paymentStatus: PaymentStatus.Pending,
    email: 'sopida.c@email162c.com',
    phone: '0812345678',
    createdTime: new Date().toISOString(),
    paymentSlip: 'https://picsum.photos/seed/slip1/100/100'
  },
  {
    id: '2',
    guestName: 'Anan Phongchai',
    checkIn: getDayOffset(-1),
    checkOut: getDayOffset(3),
    roomId: 'R02',
    guestsCount: 4,
    totalPrice: 8000,
    paymentStatus: PaymentStatus.Approved,
    email: 'anan.p@email18b2.com',
    phone: '0898765432',
    createdTime: new Date().toISOString(),
    paymentSlip: 'https://picsum.photos/seed/slip2/100/100'
  },
  {
    id: '3',
    guestName: 'Mayuree Boonmee',
    checkIn: getDayOffset(0),
    checkOut: getDayOffset(2),
    roomId: 'R03',
    guestsCount: 1,
    totalPrice: 3000,
    paymentStatus: PaymentStatus.Pending,
    email: 'mayuree.b@email39e5.com',
    phone: '0823456789',
    createdTime: new Date().toISOString(),
    paymentSlip: 'https://picsum.photos/seed/slip3/100/100'
  },
  {
    id: '4',
    guestName: 'Chatchai Nimit',
    checkIn: getDayOffset(1),
    checkOut: getDayOffset(4),
    roomId: 'R04',
    guestsCount: 3,
    totalPrice: 3900,
    paymentStatus: PaymentStatus.Cancelled,
    email: 'chatchai.n@email44f9.com',
    phone: '0861234567',
    createdTime: new Date().toISOString(),
    paymentSlip: 'https://picsum.photos/seed/slip4/100/100'
  }
];
