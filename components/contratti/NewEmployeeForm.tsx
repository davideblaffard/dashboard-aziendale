"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export function NewEmployeeForm() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [employeeCode, setEmployeeCode] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState<"attivo" | "in_prova" | "cessato">(
    "attivo"
  );
  const [contractEnd, setContractEnd] = useState("");
  const [storeId, setStoreId] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!firstName.trim() || !lastName.trim()) {
      setErrorMsg("Nome e cognome sono obbligatori.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.from("employees").insert({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        employee_code: employeeCode.trim() || null,
        role: role.trim() || null,
        status,
        contract_end_date: contractEnd || null,
        store_id: storeId.trim() || null,
        email: email.trim() || null,
        phone: phone.trim() || null,
      });

      if (error) {
        console.error(error);
        throw error;
      }

      // reset
      setFirstName("");
      setLastName("");
      setEmployeeCode("");
      setRole("");
      setStatus("attivo");
      setContractEnd("");
      setStoreId("");
      setEmail("");
      setPhone("");

      // ricarica lista
      router.refresh();
    } catch (err: any) {
      setErrorMsg(
        err.message || "Errore durante la creazione del dipendente."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm text-sm"
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-800">
          Aggiungi nuovo dipendente / contratto
        </h2>
        {errorMsg && (
          <span className="text-xs text-red-600">{errorMsg}</span>
        )}
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Nome *
          </label>
          <input
            type="text"
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Cognome *
          </label>
          <input
            type="text"
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Matricola (opzionale)
          </label>
          <input
            type="text"
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            value={employeeCode}
            onChange={(e) => setEmployeeCode(e.target.value)}
            placeholder="Es. M123"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Ruolo
          </label>
          <input
            type="text"
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Es. Store Manager"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Stato contratto
          </label>
          <select
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 bg-white focus:border-slate-900 focus:outline-none"
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value as "attivo" | "in_prova" | "cessato"
              )
            }
          >
            <option value="attivo">Attivo</option>
            <option value="in_prova">In prova</option>
            <option value="cessato">Cessato</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Fine contratto
          </label>
          <input
            type="date"
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            value={contractEnd}
            onChange={(e) => setContractEnd(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Store ID (opzionale)
          </label>
          <input
            type="text"
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            value={storeId}
            onChange={(e) => setStoreId(e.target.value)}
            placeholder="UUID store (se già esiste)"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Email (opzionale)
          </label>
          <input
            type="email"
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nome.cognome@azienda.it"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Telefono (opzionale)
          </label>
          <input
            type="tel"
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+39 ..."
          />
        </div>
      </div>

      <div className="mt-3 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-medium text-slate-50 hover:bg-slate-800 disabled:opacity-60"
        >
          {loading ? "Salvataggio..." : "Salva dipendente"}
        </button>
      </div>
    </form>
  );
}
