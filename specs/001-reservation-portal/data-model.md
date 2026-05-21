# Data Model: Reservation Portal

The frontend application requires data models (TypeScript interfaces) that strictly map 1:1 with the Quarkus backend DTOs, per the Constitution.

## Entities

### `Car`

Represents a vehicle available for reservation.

- `id`: string (UUID)
- `make`: string
- `model`: string
- `imageUrl`: string (URL to high-quality image)
- `features`: string[] (list of features like "Auto", "5 Seats")
- `dailyRate`: number

### `AvailabilityRequest`

Payload sent to check if a car is free.

- `carId`: string
- `checkInDate`: string (ISO 8601 Date)
- `checkOutDate`: string (ISO 8601 Date)

### `AvailabilityResponse`

Result of the availability check.

- `available`: boolean
- `carId`: string

### `CustomerDetails`

Basic info captured during guest checkout.

- `name`: string
- `email`: string
- `phoneNumber`: string

### `ReservationRequest`

Payload submitted to create a new reservation.

- `carId`: string
- `checkInDate`: string
- `checkOutDate`: string
- `customer`: CustomerDetails

### `ReservationResponse`

Returned after successful reservation.

- `reservationId`: string
- `status`: string (e.g., "CONFIRMED")
- `carId`: string
- `customer`: CustomerDetails
