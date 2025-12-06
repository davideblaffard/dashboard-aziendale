import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import type { Supplier } from "@/lib/types";
import { NewSupplierForm } from "@/components/ordini/NewSupplierForm";

export default async function OrdiniPage() {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data, error } = await supabase
    .from("suppliers")
    .select("id, name, category, status")
    .order("name", { ascending: true });

  if (error) {
    console.error(error);
  }

  const suppliers = (data ?? []) as Supplier[];

  return (
    <div className="space-y-6">
      {/* Header pagina */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Fornitori &amp; ordini
          </h1>
          <p className="text-sm text-slate-600">
            Gestisci l&apos;anagrafica fornitori e i moduli d&apos;ordine
            collegati.
          </p>
        </div>
        <div className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
          {suppliers.length
            ? `${suppliers.length} fornitori attivi/in elenco`
            : "Nessun fornitore"}
        </div>
      </div>

      {/* Form nuovo fornitore */}
      <NewSupplierForm />

      {/* Tabella fornitori */}
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Elenco fornitori</h2>
        </div>

        {suppliers.length === 0 ? (
          <div className="text-sm text-slate-500">
            Nessun fornitore presente. Aggiungine uno tramite il form qui
            sopra.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                  <th className="py-2 pr-4">Nome</th>
                  <th className="py-2 pr-4">Categoria</th>
                  <th className="py-2 pr-4">Stato</th>
                  <th className="py-2 pr-4 text-right">
                    Dettagli &amp; moduli
                  </th>
                </tr>
              </thead>
              <tbody>
                {suppliers.map((s) => (
                  <tr key={s.id} className="border-b border-slate-100">
                    <td className="py-2 pr-4 font-medium text-slate-800">
                      <Link
                        href={`/ordini/${s.id}`}
                        className="hover:underline"
                      >
                        {s.name}
                      </Link>
                    </td>
                    <td className="py-2 pr-4 text-slate-600">
                      {s.category || "—"}
                    </td>
                    <td className="py-2 pr-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs ${
                          s.status === "attivo"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {s.status ?? "—"}
                      </span>
                    </td>
                    <td className="py-2 pr-4 text-right">
                      <Link
                        href={`/ordini/${s.id}`}
                        className="inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Dettagli &amp; moduli →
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
