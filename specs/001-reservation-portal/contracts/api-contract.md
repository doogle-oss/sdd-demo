# Reservation API Contract

```typescript
// Define frontend contracts to match backend ports

/**
 * GET /cars
 * Retrieves all available cars for the catalog display.
 * Response: Car[]
 */

/**
 * POST /reservation/availability
 * Checks if a specific car is available for a given date range.
 * Request: AvailabilityRequest
 * Response: AvailabilityResponse
 */

/**
 * POST /reservation
 * Books a car as a guest.
 * Request: ReservationRequest
 * Response: ReservationResponse
 */
```
