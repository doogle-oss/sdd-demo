import { ReservationResponse } from '../api/models';

interface ConfirmationViewProps {
  reservation: ReservationResponse;
  guestName?: string;
}

const ConfirmationView = ({ reservation, guestName }: ConfirmationViewProps) => {
  return (
    <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-700">
      <p className="text-xs uppercase tracking-[0.25em]">Confirmed</p>
      <h3 className="mt-2 text-2xl">Reservation confirmed</h3>
      <div className="mt-4 space-y-2 text-sm">
        <p>Reservation ID: {reservation.id}</p>
        <p>Car ID: {reservation.carId}</p>
        <p>Trip: {reservation.startDay} to {reservation.endDay}</p>
        {guestName ? <p>Guest: {guestName}</p> : null}
      </div>
    </div>
  );
};

export default ConfirmationView;
