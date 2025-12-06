import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import type { Employee } from "@/lib/types";
import { NewEmployeeForm } from "@/components/contratti/NewEmployeeForm";

export default async function ContrattiPage() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data, error } = await supabase
    .from("employees")
    .select(
      "id, first_name, last_name, role, status, contract_end_date"
    )
    .order("last_name", { ascending: true });

  if (error) {
    console.error(error);
  }

  const employees = (data ?? []) as Employee[];

  return (
    <div className="space-y-6">
      {/* Header pagina */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Contratti attivi
          </h1>
          <p className="text-sm text-slate-600">
            Gestisci i dipendenti, lo stato dei contratti e i documenti
            associati.
          </p>
        </div>
        <div className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
          {employees.length
            ? `${employees.length} dipendenti in archivio`
            : "Nessun dipendente"}
        </div>
      </div>

      {/* Form nuovo dipendente/contratto */}
      <NewEmployeeForm />

      {/* Tabella dipendenti */}
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            Elenco dipendenti
          </h2>
        </div>

        {employees.length === 0 ? (
          <div className="text-sm text-slate-500">
            Nessun dipendente presente. Aggiungine uno tramite il form
            qui sopra.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                  <th className="py-2 pr-4">Nome</th>
                  <th className="py-2 pr-4">Ruolo</th>
                  <th className="py-2 pr-4">Stato</th>
                  <th className="py-2 pr-4">Fine contratto</th>
                  <th className="py-2 pr-4 text-right">
                    Dettagli &amp; documenti
                  </th>
                </tr>
              </thead>
              <tbody>
                {employees.map((e) => (
                  <tr key={e.id} className="border-b border-slate-100">
                    <td className="py-2 pr-4 font-medium text-slate-800">
                      <Link
                        href={`/contratti/${e.id}`}
                        className="hover:underline"
                      >
                        {e.first_name} {e.last_name}
                      </Link>
                    </td>
                    <td className="py-2 pr-4 text-slate-600">
                      {e.role || "—"}
                    </td>
                    <td className="py-2 pr-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${
                          e.status === "attivo"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {e.status ?? "—"}
                      </span>
                    </td>
                    <td className="py-2 pr-4 text-slate-600">
                      {e.contract_end_date
                        ? new Date(
                            e.contract_end_date
                          ).toLocaleDateString("it-IT")
                        : "—"}
                    </td>
                    <td className="py-2 pr-4 text-right">
                      <Link
                        href={`/contratti/${e.id}`}
                        className="inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Dettagli &amp; documenti →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
