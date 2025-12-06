import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabaseServer";

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient();

  // Controllo autenticazione lato server
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Conteggio dipendenti
  const { count: employeesCount } = await supabase
    .from("employees")
    .select("*", { count: "exact", head: true });

  // Conteggio fornitori attivi
  const { count: suppliersCount } = await supabase
    .from("suppliers")
    .select("*", { count: "exact", head: true })
    .eq("status", "attivo");

  // Contratti in scadenza entro 30 giorni
  const today = new Date();
  const in30Days = new Date();
  in30Days.setDate(today.getDate() + 30);

  const todayStr = today.toISOString().slice(0, 10);
  const in30DaysStr = in30Days.toISOString().slice(0, 10);

  const { count: expiringContractsCount } = await supabase
    .from("employees")
    .select("*", { count: "exact", head: true })
    .gte("contract_end_date", todayStr)
    .lte("contract_end_date", in30DaysStr);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <div className="text-sm text-slate-500">Dipendenti totali</div>
          <div className="mt-2 text-2xl font-bold">
            {employeesCount ?? "—"}
          </div>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <div className="text-sm text-slate-500">
            Contratti in scadenza (30 giorni)
          </div>
          <div className="mt-2 text-2xl font-bold">
            {expiringContractsCount ?? "—"}
          </div>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <div className="text-sm text-slate-500">Fornitori attivi</div>
          <div className="mt-2 text-2xl font-bold">
            {suppliersCount ?? "—"}
          </div>
        </div>
      </div>
    </div>
  );
}
