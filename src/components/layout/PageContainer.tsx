import type { ReactNode } from 'react';

interface PageContainerProps {
  builder: ReactNode;
  review: ReactNode;
}

export function PageContainer({ builder, review }: PageContainerProps) {
  return (
    <div className="min-h-screen bg-white px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
      <div className="mx-auto w-full max-w-[1220px]">
        <h1 className="mb-4 text-center text-2xl font-bold tracking-tight text-slate-900 sm:hidden">
          Let&apos;s get started!
        </h1>
        <main className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">{builder}</div>
          <aside className="lg:sticky lg:top-6 lg:col-span-4">{review}</aside>
        </main>
      </div>
    </div>
  );
}
