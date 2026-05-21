import {
  AvailabilityRequest,
  AvailabilityResponse,
  Car,
  CarView,
  ReservationRequest,
  ReservationResponse
} from './models';

const API_BASE = '';

const request = async <T>(path: string, options: RequestInit = {}): Promise<T> => {
  const headers = new Headers(options.headers);
  headers.set('Content-Type', 'application/json');

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return response.json() as Promise<T>;
};

const formatDate = (date: Date) => date.toISOString().slice(0, 10);

const addDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};

const toCarView = (car: Car): CarView => {
  return {
    ...car,
    imageUrl: '',
    featureTags: [`Plate ${car.licensePlateNumber}`],
    dailyRate: 85 + (car.id % 4) * 15
  };
};

export const getCars = async (): Promise<CarView[]> => {
  const today = new Date();
  const response = await request<Car[]>(
    `/reservation/availability?startDate=${formatDate(today)}&endDate=${formatDate(addDays(today, 1))}`
  );
  return response.map(toCarView);
};

export const checkAvailability = async (
  payload: AvailabilityRequest
): Promise<AvailabilityResponse> => {
  const response = await request<Car[]>(
    `/reservation/availability?startDate=${payload.checkInDate}&endDate=${payload.checkOutDate}`
  );
  const available = response.some((car) => car.id === payload.carId);
  return {
    available,
    carId: payload.carId
  };
};

export const createReservation = async (
  payload: ReservationRequest
): Promise<ReservationResponse> => {
  return request<ReservationResponse>('/reservation', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
};
