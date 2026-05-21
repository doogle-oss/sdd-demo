import { CarView } from '../api/models';
import CarTile from './CarTile';

interface CarGridProps {
  cars: CarView[];
  onSelect: (car: CarView) => void;
}

const CarGrid = ({ cars, onSelect }: CarGridProps) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {cars.map((car) => (
        <CarTile key={car.id} car={car} onSelect={onSelect} />
      ))}
    </div>
  );
};

export default CarGrid;
