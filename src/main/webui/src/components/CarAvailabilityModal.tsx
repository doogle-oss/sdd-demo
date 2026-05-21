import { useMemo, useState } from 'react';
import { checkAvailability } from '../api/client';
import { AvailabilityResponse, CarView } from '../api/models';
import { withUiSpan } from '../instrumentation';
import DateSelector from './DateSelector';

interface CarAvailabilityModalProps {
  car: CarView;
  onClose: () => void;
  onReserve: (payload: {
    car: CarView;
    checkInDate: string;
    checkOutDate: string;
  }) => void;
}

const CarAvailabilityModal = ({ car, onClose, onReserve }: CarAvailabilityModalProps) => {
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [checking, setChecking] = useState(false);
  const [availability, setAvailability] = useState<AvailabilityResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const canCheck = useMemo(
    () => Boolean(checkInDate && checkOutDate),
    [checkInDate, checkOutDate]
  );

  const handleCheck = async () => {
    if (!canCheck) {
      return;
    }

    setChecking(true);
    setError(null);

    try {
      const response = await withUiSpan('ui.check-availability', () =>
        checkAvailability({
          carId: car.id,
          checkInDate,
          checkOutDate
        })
      );
      setAvailability(response);
    } catch (err) {
      setError((err as Error).message);
      setAvailability(null);
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 px-4 py-8">
      <div className="w-full max-w-2xl rounded-3xl bg-parchment p-6 shadow-soft md:p-8">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-ocean">Availability</p>
            <h3 className="mt-2 text-2xl">{car.manufacturer} {car.model}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-ink/20 px-3 py-1 text-xs uppercase tracking-[0.2em]"
          >
            Close
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <DateSelector
            checkInDate={checkInDate}
            checkOutDate={checkOutDate}
            onChange={({ checkInDate: nextCheckIn, checkOutDate: nextCheckOut }) => {
              setCheckInDate(nextCheckIn);
              setCheckOutDate(nextCheckOut);
            }}
          />

          <button
            type="button"
            onClick={handleCheck}
            disabled={!canCheck || checking}
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-parchment disabled:cursor-not-allowed disabled:opacity-60"
          >
            {checking ? 'Checking...' : 'Check availability'}
          </button>

          {availability ? (
            <div
              className={`rounded-2xl border px-4 py-3 text-sm ${
                availability.available
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-rose-200 bg-rose-50 text-rose-700'
              }`}
            >
              {availability.available ? 'Available for those dates.' : 'Already taken for those dates.'}
            </div>
          ) : null}

          {error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          ) : null}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-ink/50">Daily rate</p>
            <p className="mt-2 text-lg font-semibold">${car.dailyRate.toFixed(0)}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              onReserve({
                car,
                checkInDate,
                checkOutDate
              })
            }
            disabled={!availability?.available}
            className="rounded-full border border-ink/20 bg-white px-5 py-2 text-sm font-semibold text-ink shadow-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            Reserve this car
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarAvailabilityModal;
