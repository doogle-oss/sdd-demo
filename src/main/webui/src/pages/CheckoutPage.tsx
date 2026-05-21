import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createReservation } from '../api/client';
import { CarView, ReservationResponse } from '../api/models';
import ConfirmationView from '../components/ConfirmationView';
import ReservationForm, { CustomerDetails } from '../components/ReservationForm';
import { withUiSpan } from '../instrumentation';

interface CheckoutState {
  car: CarView;
  checkInDate: string;
  checkOutDate: string;
}

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as CheckoutState | undefined;
  const [reservation, setReservation] = useState<ReservationResponse | null>(null);
  const [guestName, setGuestName] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!state) {
    return (
      <section className="rounded-3xl border border-ink/10 bg-white/80 p-6 shadow-soft md:p-10">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.25em] text-ocean">Reserve</p>
          <h2 className="mt-3 text-3xl">Choose a car first</h2>
          <p className="mt-4 text-base text-ink/70">
            Head back to the catalog to select dates and reserve your next drive.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-6 rounded-full border border-ink/20 bg-white px-5 py-2 text-sm font-semibold text-ink shadow-soft"
          >
            Back to catalog
          </button>
        </div>
      </section>
    );
  }

  const handleSubmit = async (details: CustomerDetails) => {
    setSubmitting(true);
    setError(null);

    try {
      setGuestName(details.name);
      const response = await withUiSpan('ui.create-reservation', () =>
        createReservation({
          carId: state.car.id,
          startDay: state.checkInDate,
          endDay: state.checkOutDate
        })
      );
      setReservation(response);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="rounded-3xl border border-ink/10 bg-white/80 p-6 shadow-soft md:p-10">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-ocean">Reserve</p>
          <h2 className="mt-3 text-3xl">Complete your reservation</h2>
          <p className="mt-4 text-base text-ink/70">
            {state.car.make} {state.car.model} from {state.checkInDate} to {state.checkOutDate}.
          </p>

          <div className="mt-8">
            {reservation ? (
              <ConfirmationView reservation={reservation} guestName={guestName ?? undefined} />
            ) : (
              <ReservationForm onSubmit={handleSubmit} loading={submitting} />
            )}
            {error ? (
              <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            ) : null}
          </div>
        </div>
        <div className="rounded-3xl border border-ink/10 bg-parchment p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-ink/50">Summary</p>
          <div className="mt-4 space-y-2 text-sm">
            <p>Car ID: {state.car.id}</p>
            <p>Daily rate: ${state.car.dailyRate.toFixed(0)}</p>
            <p>Pick-up: {state.checkInDate}</p>
            <p>Return: {state.checkOutDate}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheckoutPage;
