export interface Car {
  id: number;
  licensePlateNumber: string;
  manufacturer: string;
  model: string;
}

export interface CarView extends Car {
  imageUrl: string;
  featureTags: string[];
  dailyRate: number;
}

export interface AvailabilityRequest {
  carId: number;
  checkInDate: string;
  checkOutDate: string;
}

export interface AvailabilityResponse {
  available: boolean;
  carId: number;
}

export interface ReservationRequest {
  carId: number;
  startDay: string;
  endDay: string;
}

export interface ReservationResponse {
  id: number;
  carId: number;
  startDay: string;
  endDay: string;
}
