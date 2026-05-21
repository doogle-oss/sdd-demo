import { useState } from 'react';

export interface CustomerDetails {
  name: string;
  email: string;
  phoneNumber: string;
}

interface ReservationFormProps {
  onSubmit: (details: CustomerDetails) => void;
  loading?: boolean;
}

const ReservationForm = ({ onSubmit, loading = false }: ReservationFormProps) => {
  const [details, setDetails] = useState<CustomerDetails>({
    name: '',
    email: '',
    phoneNumber: ''
  });

  const handleChange = (field: keyof CustomerDetails, value: string) => {
    setDetails((current) => ({ ...current, [field]: value }));
  };

  const canSubmit = details.name && details.email && details.phoneNumber;

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (canSubmit) {
          onSubmit(details);
        }
      }}
    >
      <label className="flex flex-col gap-2 text-sm">
        Full name
        <input
          type="text"
          value={details.name}
          onChange={(event) => handleChange('name', event.target.value)}
          className="rounded-xl border border-ink/20 bg-white px-3 py-2"
          placeholder="Jordan Rivera"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm">
        Email address
        <input
          type="email"
          value={details.email}
          onChange={(event) => handleChange('email', event.target.value)}
          className="rounded-xl border border-ink/20 bg-white px-3 py-2"
          placeholder="jordan@email.com"
        />
      </label>
      <label className="flex flex-col gap-2 text-sm">
        Phone number
        <input
          type="tel"
          value={details.phoneNumber}
          onChange={(event) => handleChange('phoneNumber', event.target.value)}
          className="rounded-xl border border-ink/20 bg-white px-3 py-2"
          placeholder="(555) 019-210"
        />
      </label>

      <button
        type="submit"
        disabled={!canSubmit || loading}
        className="w-full rounded-full bg-ink px-4 py-3 text-sm font-semibold text-parchment disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Reserving...' : 'Confirm reservation'}
      </button>
    </form>
  );
};

export default ReservationForm;
