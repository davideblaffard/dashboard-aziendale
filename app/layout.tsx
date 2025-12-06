import type { Metadata } from "next";
import "./globals.css";
import Topbar from "@/components/layout/Topbar";

export const metadata: Metadata = {
  title: "Dashboard aziendale",
  description: "Gestione ruoli, ordini e contratti attivi",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className="min-h-screen bg-slate-100 text-slate-900 flex">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900 text-slate-50 flex flex-col">
          <div className="px-4 py-6 text-xl font-semibold border-b border-slate-800">
            Company Dashboard
          </div>
          <nav className="flex-1 px-4 py-4 space-y-2 text-sm">
            <a href="/" className="block rounded-lg px-3 py-2 hover:bg-slate-800">
              Dashboard
            </a>
            <a href="/ordini" className="block rounded-lg px-3 py-2 hover:bg-slate-800">
              Ordini
            </a>
            <a href="/contratti" className="block rounded-lg px-3 py-2 hover:bg-slate-800">
              Contratti attivi
            </a>
          </nav>
        </aside>

        {/* Contenuto + topbar */}
        <div className="flex-1 flex flex-col">
          {/* TOPBAR */}
          <Topbar />

          {/* Contenuto pagine */}
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
