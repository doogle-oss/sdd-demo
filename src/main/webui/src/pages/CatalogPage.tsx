import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCars } from '../api/client';
import { CarView } from '../api/models';
import CarAvailabilityModal from '../components/CarAvailabilityModal';
import CarGrid from '../components/CarGrid';
import { withUiSpan } from '../instrumentation';

const CatalogPage = () => {
  const [cars, setCars] = useState<CarView[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCar, setSelectedCar] = useState<CarView | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    withUiSpan('ui.load-catalog', () => getCars())
      .then((data) => {
        if (active) {
          setCars(data);
        }
      })
      .catch((err: Error) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="rounded-3xl border border-ink/10 bg-white/80 p-6 shadow-soft md:p-10">
      <div className="max-w-2xl">
        <p className="text-sm uppercase tracking-[0.25em] text-ocean">Browse</p>
        <h2 className="mt-3 text-3xl">Find your next drive</h2>
        <p className="mt-4 text-base text-ink/70">
          Explore the latest availability in real time. Tap a car to check the dates.
        </p>
      </div>

      <div className="mt-10">
        {loading ? (
          <div className="rounded-2xl border border-ink/10 bg-parchment p-6 text-sm text-ink/70">
            Loading the catalog...
          </div>
        ) : null}
        {error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-700">
            Unable to load cars: {error}
          </div>
        ) : null}
        {!loading && !error ? (
          <div className="stagger">
            <CarGrid cars={cars} onSelect={setSelectedCar} />
          </div>
        ) : null}
      </div>

      {selectedCar ? (
        <CarAvailabilityModal
          car={selectedCar}
          onClose={() => setSelectedCar(null)}
          onReserve={({ car, checkInDate, checkOutDate }) => {
            navigate('/checkout', {
              state: {
                car,
                checkInDate,
                checkOutDate
              }
            });
          }}
        />
      ) : null}
    </section>
  );
};

export default CatalogPage;
