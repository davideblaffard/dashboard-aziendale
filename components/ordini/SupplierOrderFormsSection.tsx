"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { OrderForm } from "@/lib/types";

type Props = {
  supplierId: string;
  initialForms: OrderForm[];
};

export function SupplierOrderFormsSection({
  supplierId,
  initialForms,
}: Props) {
  const [forms, setForms] = useState<OrderForm[]>(initialForms);
  const [name, setName] = useState("");
  const [version, setVersion] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg("Inserisci un nome per il modulo d'ordine.");
      return;
    }

    if (!file) {
      setErrorMsg("Seleziona un file da caricare.");
      return;
    }

    try {
      setUploading(true);

      const fileName = `${Date.now()}_${file.name}`;
      const path = `${supplierId}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("order-forms")
        .upload(path, file);

      if (uploadError) {
        console.error(uploadError);
        throw uploadError;
      }

      const { data: urlData } = supabase.storage
        .from("order-forms")
        .getPublicUrl(path);

      const publicUrl = urlData.publicUrl;

      const { data: insertData, error: insertError } = await supabase
        .from("order_forms")
        .insert({
          supplier_id: supplierId,
          name,
          file_path: publicUrl,
          version: version || null,
          uploaded_at: new Date().toISOString(),
        })
        .select(
          "id, supplier_id, name, file_path, version, uploaded_at"
        )
        .single<OrderForm>();

      if (insertError) {
        console.error(insertError);
        throw insertError;
      }

      // reset stato + input file SENZA optional chaining in assegnazione
      setName("");
      setVersion("");
      setFile(null);

      const inputEl = document.getElementById(
        "order-form-file-input"
      ) as HTMLInputElement | null;
      if (inputEl) {
        inputEl.value = "";
      }

      setForms((prev) => [insertData, ...prev]);
    } catch (err: any) {
      setErrorMsg(
        err.message || "Errore durante il caricamento del modulo d'ordine."
      );
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      {/* header, form, lista... (come già avevamo) */}
      {/* ... */}
    </div>
  );
}
