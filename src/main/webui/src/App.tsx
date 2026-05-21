import { Route, Routes } from 'react-router-dom';
import CatalogPage from './pages/CatalogPage';
import CheckoutPage from './pages/CheckoutPage';

const App = () => {
  return (
    <div className="min-h-screen text-ink">
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-10">
        <header className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ocean">Doogle Reserve</p>
            <h1 className="mt-2 text-4xl font-semibold">Reservation Portal</h1>
          </div>
          <div className="rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-sm text-ink shadow-soft">
            Premium car rentals, curated for the road ahead.
          </div>
        </header>

        <main className="mt-10">
          <Routes>
            <Route path="/" element={<CatalogPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
