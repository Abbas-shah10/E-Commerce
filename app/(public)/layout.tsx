import Footer from "@/components/layout/layout/Footer";
import Navbar from "@/components/layout/layout/Navbar";
import { Suspense } from "react";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Suspense
        fallback={
          <div className="h-16 border-b border-white/70 bg-white/80 sm:h-20" />
        }
      >
        <Navbar />
      </Suspense>
      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8 lg:px-8">
        {children}
      </main>
      <Footer />
    </div>
  );
}
