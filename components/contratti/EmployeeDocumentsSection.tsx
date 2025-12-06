"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { EmployeeDocument } from "@/lib/types";

type Props = {
  employeeId: string;
  initialDocuments: EmployeeDocument[];
};

const DOC_TYPES: { value: EmployeeDocument["doc_type"]; label: string }[] = [
  { value: "contratto", label: "Contratto" },
  { value: "proroga", label: "Proroga" },
  { value: "policy", label: "Policy" },
  { value: "altro", label: "Altro" },
];

export function EmployeeDocumentsSection({
  employeeId,
  initialDocuments,
}: Props) {
  const [documents, setDocuments] = useState<EmployeeDocument[]>(initialDocuments);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [docType, setDocType] = useState<EmployeeDocument["doc_type"]>("contratto");
  const [file, setFile] = useState<File | null>(null);

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!file) {
      setErrorMsg("Seleziona un file da caricare.");
      return;
    }

    if (!title.trim()) {
      setErrorMsg("Inserisci un titolo per il documento.");
      return;
    }

    try {
      setUploading(true);

      const fileName = `${Date.now()}_${file.name}`;
      const path = `${employeeId}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("employee-documents")
        .upload(path, file);

      if (uploadError) {
        console.error(uploadError);
        throw uploadError;
      }

      const { data: publicData } = supabase.storage
        .from("employee-documents")
        .getPublicUrl(path);

      const publicUrl = publicData.publicUrl;

      const { data: insertData, error: insertError } = await supabase
        .from("employee_documents")
        .insert({
          employee_id: employeeId,
          doc_type: docType,
          title,
          file_path: publicUrl,
          uploaded_at: new Date().toISOString(),
        })
        .select(
          "id, employee_id, doc_type, title, file_path, uploaded_by, uploaded_at, valid_from, valid_to"
        )
        .single<EmployeeDocument>();

      if (insertError) {
        console.error(insertError);
        throw insertError;
      }

      setDocuments((prev) => [insertData, ...prev]);
      setTitle("");
      setDocType("contratto");
      setFile(null);

      const inputEl = document.getElementById(
        "doc-file-input"
      ) as HTMLInputElement | null;
      if (inputEl) {
        inputEl.value = "";
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Errore durante l'upload del documento.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      {/* resto del componente identico (form + lista documenti) */}
      {/* ... */}
    </div>
  );
}
