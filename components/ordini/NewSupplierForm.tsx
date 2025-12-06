"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export function NewSupplierForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState<"attivo" | "inattivo">("attivo");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg("Il nome del fornitore è obbligatorio.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.from("suppliers").insert({
        name: name.trim(),
        category: category.trim() || null,
        status,
        notes: notes.trim() || null,
      });

      if (error) {
        console.error(error);
        throw error;
      }

      // reset form
      setName("");
      setCategory("");
      setStatus("attivo");
      setNotes("");

      router.refresh();
    } catch (err: any) {
      setErrorMsg(
        err.message || "Errore durante la creazione del fornitore."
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
          Aggiungi nuovo fornitore
        </h2>
        {errorMsg && (
          <span className="text-xs text-red-600">{errorMsg}</span>
        )}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Nome fornitore *
          </label>
          <input
            type="text"
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Es. Forniture Rossi S.p.A."
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Categoria
          </label>
          <input
            type="text"
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Es. Divise, Cancelleria..."
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700">
            Stato
          </label>
          <select
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 bg-white focus:border-slate-900 focus:outline-none"
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as "attivo" | "inattivo")
            }
          >
            <option value="attivo">Attivo</option>
            <option value="inattivo">Inattivo</option>
          </select>
        </div>

        <div className="space-y-1 md:col-span-2">
          <label className="text-xs font-medium text-slate-700">
            Note interne
          </label>
          <textarea
            className="w-full rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Note di utilizzo, condizioni particolari, contatti principali..."
          />
        </div>
      </div>

      <div className="mt-3 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-medium text-slate-50 hover:bg-slate-800 disabled:opacity-60"
        >
          {loading ? "Salvataggio..." : "Salva fornitore"}
        </button>
      </div>
    </form>
  );
}
