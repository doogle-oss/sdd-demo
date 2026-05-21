interface DateSelectorProps {
  checkInDate: string;
  checkOutDate: string;
  onChange: (next: { checkInDate: string; checkOutDate: string }) => void;
}

const DateSelector = ({ checkInDate, checkOutDate, onChange }: DateSelectorProps) => {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <label className="flex flex-col gap-2 text-sm">
        <span>Check-in date</span>
        <input
          type="date"
          value={checkInDate}
          onChange={(event) =>
            onChange({ checkInDate: event.target.value, checkOutDate })
          }
          className="rounded-xl border border-ink/20 bg-white px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm">
        <span>Check-out date</span>
        <input
          type="date"
          value={checkOutDate}
          onChange={(event) =>
            onChange({ checkInDate, checkOutDate: event.target.value })
          }
          className="rounded-xl border border-ink/20 bg-white px-3 py-2"
        />
      </label>
    </div>
  );
};

export default DateSelector;
