import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import type {
  Supplier,
  SupplierContact,
  OrderForm,
} from "@/lib/types";
import { SupplierOrderFormsSection } from "@/components/ordini/SupplierOrderFormsSection";

export default async function SupplierDetailPage({
  params,
}: {
  params: Promise<{ supplierId: string }>;
}) {
  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // con Next 15: params è una Promise, va await-ata
  const { supplierId } = await params;

  const { data: supplier, error: supplierError } = await supabase
    .from("suppliers")
    .select("*")
    .eq("id", supplierId)
    .single<Supplier>();

  if (supplierError) {
    console.log("[SupplierDetailPage] supplierError", supplierError);
  }

  if (!supplier) {
    notFound();
  }

  const { data: contacts, error: contactsError } = await supabase
    .from("supplier_contacts")
    .select("id, supplier_id, contact_name, role, email, phone")
    .eq("supplier_id", supplierId)
    .order("contact_name", { ascending: true });

  if (contactsError) {
    console.log("[SupplierDetailPage] contactsError", contactsError);
  }

  const { data: forms, error: formsError } = await supabase
    .from("order_forms")
    .select("id, supplier_id, name, file_path, version, uploaded_at")
    .eq("supplier_id", supplierId)
    .order("uploaded_at", { ascending: false });

  if (formsError) {
    console.log("[SupplierDetailPage] formsError", formsError);
  }

  const contactsSafe = (contacts ?? []) as SupplierContact[];
  const formsSafe = (forms ?? []) as OrderForm[];

  return (
    <div className="space-y-6">
      {/* Breadcrumb + header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Link
            href="/ordini"
            className="text-xs text-slate-500 hover:underline"
          >
            ← Torna a Fornitori &amp; ordini
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight">
            {supplier.name}
          </h1>
          <p className="text-sm text-slate-600">
            Dettagli fornitore, contatti e moduli d&apos;ordine.
          </p>
        </div>
        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
            supplier.status === "attivo"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {supplier.status ?? "—"}
        </span>
      </div>

      {/* Dettagli + note */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-800">
          Dettagli fornitore
        </h2>

        <div className="grid gap-4 md:grid-cols-[2fr,3fr]">
          <div className="rounded-xl bg-white p-4 shadow-sm">
            <div className="space-y-1 text-sm text-slate-700">
              <div>
                <span className="text-slate-500">Nome: </span>
                {supplier.name}
              </div>
              <div>
                <span className="text-slate-500">Categoria: </span>
                {supplier.category || "—"}
              </div>
              <div>
                <span className="text-slate-500">Stato: </span>
                {supplier.status || "—"}
              </div>
            </div>
          </div>

          {("notes" in supplier && (supplier as any).notes) && (
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold text-slate-800">
                Note interne
              </h3>
              <p className="text-sm text-slate-700 whitespace-pre-line">
                {(supplier as any).notes}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Contatti */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-800">
          Contatti
        </h2>
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs text-slate-500">
              {contactsSafe.length
                ? `${contactsSafe.length} contatti`
                : "Nessun contatto inserito"}
            </span>
          </div>

          {contactsSafe.length === 0 ? (
            <p className="text-sm text-slate-500">
              Nessun contatto inserito per questo fornitore.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                    <th className="py-2 pr-4">Nome</th>
                    <th className="py-2 pr-4">Ruolo</th>
                    <th className="py-2 pr-4">Email</th>
                    <th className="py-2 pr-4">Telefono</th>
                  </tr>
                </thead>
                <tbody>
                  {contactsSafe.map((c) => (
                    <tr key={c.id} className="border-b border-slate-100">
                      <td className="py-2 pr-4 font-medium text-slate-800">
                        {c.contact_name}
                      </td>
                      <td className="py-2 pr-4 text-slate-600">
                        {c.role || "—"}
                      </td>
                      <td className="py-2 pr-4 text-slate-600">
                        {c.email ? (
                          <a
                            href={`mailto:${c.email}`}
                            className="text-sky-700 hover:underline"
                          >
                            {c.email}
                          </a>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="py-2 pr-4 text-slate-600">
                        {c.phone || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Moduli d'ordine */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-800">
          Moduli d&apos;ordine
        </h2>
        <p className="text-xs text-slate-500">
          Carica e gestisci i moduli d&apos;ordine utilizzati per questo
          fornitore.
        </p>
        <SupplierOrderFormsSection
          supplierId={supplierId}
          initialForms={formsSafe}
        />
      </section>
    </div>
  );
}
