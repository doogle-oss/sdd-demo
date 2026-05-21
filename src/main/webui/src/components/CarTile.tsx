import { CarView } from '../api/models';

interface CarTileProps {
  car: CarView;
  onSelect: (car: CarView) => void;
}

const CarTile = ({ car, onSelect }: CarTileProps) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white/90 shadow-soft transition hover:-translate-y-1">
      <div className="relative h-44 overflow-hidden">
        {car.imageUrl ? (
          <img
            src={car.imageUrl}
            alt={`${car.make} ${car.model}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-clay/50 to-parchment">
            <span className="text-sm uppercase tracking-[0.3em] text-ink/40">No image</span>
          </div>
        )}
        <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
          ${car.dailyRate.toFixed(0)}/day
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-ocean">{car.manufacturer}</p>
          <h3 className="mt-2 text-2xl font-semibold">{car.model}</h3>
        </div>

        <ul className="flex flex-wrap gap-2 text-xs text-ink/70">
          {car.featureTags.map((feature) => (
            <li key={feature} className="rounded-full border border-ink/10 bg-parchment px-3 py-1">
              {feature}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onSelect(car)}
          className="mt-auto rounded-full border border-ink/20 bg-ink px-4 py-2 text-sm font-semibold text-parchment transition hover:-translate-y-0.5 hover:bg-ink/90"
        >
          Check dates
        </button>
      </div>
    </article>
  );
};

export default CarTile;
