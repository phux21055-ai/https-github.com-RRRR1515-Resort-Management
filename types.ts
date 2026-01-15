
export enum RoomType {
  Standard = 'Standard',
  Deluxe = 'Deluxe',
  Villa = 'Villa'
}

export enum RoomStatus {
  Clean = 'Clean',
  Dirty = 'Dirty',
  Maintenance = 'Maintenance'
}

export enum PaymentStatus {
  Pending = 'Pending Review',
  Approved = 'Approved',
  Cancelled = 'Cancelled'
}

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  pricePerNight: number;
  status: RoomStatus;
  image: string;
  avgOccupancy?: number;
}

export interface Booking {
  id: string;
  guestName: string;
  checkIn: string; // ISO string
  checkOut: string; // ISO string
  roomId: string;
  guestsCount: number;
  totalPrice: number;
  paymentStatus: PaymentStatus;
  email: string;
  phone: string;
  createdTime: string;
  paymentSlip?: string; // base64 or URL
}

export type ViewType = 'Dashboard' | 'Rooms' | 'List' | 'Timeline' | 'Kanban' | 'Calendar' | 'Form';
