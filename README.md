# 🚀 Dashboard Aziendale – Next.js + Supabase

Dashboard aziendale interna per la gestione di:

- Dipendenti e contratti  
- Fornitori e moduli d’ordine  
- Ruoli e permessi (HR, Area Manager, Store Manager, Admin)  
- Autenticazione protetta con Supabase Auth  
- Storage documenti (contratti, proroghe, policy, moduli PDF)

  <img width="891" height="612" alt="Screenshot 2025-12-06 at 15 39 27" src="https://github.com/user-attachments/assets/1f25babc-a62f-48e6-944f-6f25415f071d" />


Il progetto è in sviluppo ed è già strutturato in modo scalabile, modulare e sicuro, utilizzando Next.js App Router e Supabase con RLS.

---

## 🧱 Stack Tecnologico

### Frontend
- Next.js 15 (App Router)  
- React 19  
- TypeScript  
- Tailwind CSS  
- Server Components / Server Actions  

### Backend
- Supabase PostgreSQL  
- Supabase Auth  
- Supabase Storage  
- Row Level Security (RLS)  
- API custom tramite route handlers  

---

## 🏗️ Architettura del progetto

app/
layout.tsx → layout globale (sidebar + topbar)
page.tsx → dashboard protetta
login/page.tsx → login client-side

ordini/
page.tsx → lista fornitori
[supplierId]/page.tsx → dettaglio fornitore + contatti + moduli

contratti/
page.tsx → lista dipendenti
[employeeId]/page.tsx → dettaglio dipendente + documenti

components/
layout/Topbar.tsx → login/logout + stato utente
ui/ → componenti riutilizzabili
ordini/ → sezioni fornitori
contratti/ → sezioni dipendenti

lib/
supabaseClient.ts → Supabase client browser-side
supabaseServer.ts → Supabase client server-side
types.ts → Tipi TypeScript condivisi


---

## 🔐 Autenticazione & Sicurezza

- Login client-side con Supabase Auth  
- Logout dalla topbar  
- Pagine protette lato server (redirect se non autenticato)  
- RLS in Supabase (in progress)  
- Topbar reattiva allo stato utente  

---

## ✅ Funzionalità completate

### ✔️ Autenticazione
- Login funzionante  
- Logout funzionante  
- Persistenza sessione  
- Redirect automatici  

### ✔️ Dashboard (protetta)
UI base pronta ed estendibile.

### ✔️ Gestione Fornitori
- Lista fornitori  
- Dettaglio fornitore con:
  - Info base
  - Contatti (`supplier_contacts`)
  - Moduli d’ordine (`order_forms`)

### ✔️ Gestione Dipendenti & Contratti
- Lista dipendenti  
- Dettaglio dipendente con:
  - Info anagrafiche
  - Assegnazione store
  - Stato contratto
  - Documenti (`employee_documents`)

### ✔️ Compatibilità con Next.js 15
- Corretto uso di `params` come Promise  
- Server-side fetch tramite `createSupabaseServerClient`  
- Routing dinamico funzionante  

---

## 🚧 Prossimi step

- Upload documenti dipendenti  
- Upload moduli fornitori  
- Creazione contatti fornitore da UI  
- Moduli gestione store e profili  
- RLS avanzata basata su ruoli (HR, Area Manager, Store Manager)  
- Filtri avanzati per liste (ruolo, store, stato, categoria)  
- Workflow richieste d’ordine (bozza → approvazione)  

---


