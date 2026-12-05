import { Package } from 'lucide-react';

export function App() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900 text-white">
          <Package className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Home Bundle Builder
        </h1>
        <p className="text-sm text-slate-600">
          Project foundation initialized.
        </p>
      </div>
    </main>
  );
}

export default App;
