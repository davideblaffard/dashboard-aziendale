import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import type { Employee, EmployeeDocument, Store } from "@/lib/types";
import { EmployeeDocumentsSection } from "@/components/contratti/EmployeeDocumentsSection";

export default async function EmployeeDetailPage({
  params,
}: {
  params: Promise<{ employeeId: string }>;
}) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Next 15: params è una Promise, va await-ata
  const { employeeId } = await params;

  // Dettagli dipendente
  const { data: employee, error: employeeError } = await supabase
    .from("employees")
    .select(
      "id, first_name, last_name, employee_code, role, store_id, email, phone, status, contract_end_date"
    )
    .eq("id", employeeId)
    .single<Employee>();

  if (employeeError) {
    console.log("[EmployeeDetailPage] employeeError", employeeError);
  }

  if (!employee) {
    notFound();
  }

  // Store (se presente)
  let store: Store | null = null;

  if (employee.store_id) {
    const { data: storeData, error: storeError } = await supabase
      .from("stores")
      .select("id, name, code, area")
      .eq("id", employee.store_id)
      .single<Store>();

    if (storeError) {
      console.log("[EmployeeDetailPage] storeError", storeError);
    }

    store = storeData ?? null;
  }

  // Documenti del dipendente
  const { data: docs, error: docsError } = await supabase
    .from("employee_documents")
    .select(
      "id, employee_id, doc_type, title, file_path, uploaded_by, uploaded_at, valid_from, valid_to"
    )
    .eq("employee_id", employeeId)
    .order("uploaded_at", { ascending: false });

  if (docsError) {
    console.log("[EmployeeDetailPage] docsError", docsError);
  }

  const docsSafe = (docs ?? []) as EmployeeDocument[];

  return (
    <div className="space-y-6">
      {/* Breadcrumb + header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Link
            href="/contratti"
            className="text-xs text-slate-500 hover:underline"
          >
            ← Torna a Contratti
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight">
            {employee.first_name} {employee.last_name}
          </h1>
          <p className="text-sm text-slate-600">
            Dettagli dipendente &amp; documenti contrattuali.
          </p>
        </div>
        <div className="text-right space-y-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
              employee.status === "attivo"
                ? "bg-emerald-100 text-emerald-700"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {employee.status ?? "—"}
          </span>
          <div className="text-xs text-slate-500">
            Fine contratto:{" "}
            {employee.contract_end_date
              ? new Date(
                  employee.contract_end_date
                ).toLocaleDateString("it-IT")
              : "non impostata"}
          </div>
        </div>
      </div>

      {/* Sezione dettagli anagrafici / contratto */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-800">
          Dettagli dipendente
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <h3 className="mb-2 text-sm font-semibold text-slate-800">
              Contatti
            </h3>
            <div className="space-y-1 text-sm text-slate-700">
              <div>
                <span className="text-slate-500">Email: </span>
                {employee.email ? (
                  <a
                    href={`mailto:${employee.email}`}
                    className="text-sky-700 hover:underline"
                  >
                    {employee.email}
                  </a>
                ) : (
                  "—"
                )}
              </div>
              <div>
                <span className="text-slate-500">Telefono: </span>
                {employee.phone || "—"}
              </div>
              {employee.employee_code && (
                <div className="text-xs text-slate-500">
                  Matricola: {employee.employee_code}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-white p-4 shadow-sm">
            <h3 className="mb-2 text-sm font-semibold text-slate-800">
              Contratto &amp; assegnazione
            </h3>
            <div className="space-y-1 text-sm text-slate-700">
              <div>
                <span className="text-slate-500">Ruolo: </span>
                {employee.role || "—"}
              </div>
              <div>
                <span className="text-slate-500">Stato contratto: </span>
                {employee.status || "—"}
              </div>
              <div>
                <span className="text-slate-500">
                  Fine contratto:{" "}
                </span>
                {employee.contract_end_date
                  ? new Date(
                      employee.contract_end_date
                    ).toLocaleDateString("it-IT")
                  : "non impostata"}
              </div>
              {store && (
                <div className="text-xs text-slate-500 mt-2">
                  Store: {store.name}
                  {store.code ? ` (${store.code})` : ""}{" "}
                  {store.area ? `• Area: ${store.area}` : ""}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Sezione documenti */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-800">
          Documenti contrattuali
        </h2>
        <p className="text-xs text-slate-500">
          Carica e gestisci contratti, proroghe, policy e altri documenti
          relativi a questo dipendente.
        </p>
        <EmployeeDocumentsSection
          employeeId={employeeId}
          initialDocuments={docsSafe}
        />
      </section>
    </div>
  );
}
