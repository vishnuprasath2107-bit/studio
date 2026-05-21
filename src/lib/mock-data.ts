export interface Booking {
  id: string;
  userId: string;
  vehicleNumber: string;
  slotDate: string;
  slotTime: string;
  queueNumber: number;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  estimatedWaitMinutes: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export const MOCK_USER: User = {
  id: 'user-123',
  name: 'Vishnu Thompson',
  email: 'vishnu@example.com',
  role: 'user',
};

export const MOCK_ADMIN: User = {
  id: 'admin-1',
  name: 'Station Manager',
  email: 'admin@flowcng.com',
  role: 'admin',
};

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'BK-1001',
    userId: 'user-123',
    vehicleNumber: 'ABC-1234',
    slotDate: '2023-10-27',
    slotTime: '08:30',
    queueNumber: 5,
    status: 'Confirmed',
    estimatedWaitMinutes: 15,
  },
  {
    id: 'BK-1002',
    userId: 'user-123',
    vehicleNumber: 'XYZ-9876',
    slotDate: '2023-10-25',
    slotTime: '14:00',
    queueNumber: 12,
    status: 'Completed',
    estimatedWaitMinutes: 0,
  },
];

export const MOCK_QUEUE_STATUS = {
  currentServing: 3,
  estimatedProcessingTimePerVehicle: 8,
  totalVehiclesInQueue: 18,
};

export const AVAILABLE_STATIONS = [
  { id: 'st-001', name: 'Main Road CNG Hub', location: 'Downtown', status: 'Active' },
  { id: 'st-002', name: 'Expressway Refill', location: 'Highway Exit 4', status: 'Active' },
  { id: 'st-003', name: 'City Center Gas', location: 'Central Square', status: 'Maintenance' },
];
