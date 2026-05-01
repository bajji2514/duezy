import { create } from 'zustand';
import type { InvoiceData } from '@/types';

interface InvoiceStore {
  invoices: InvoiceData[];
  selectedInvoice: InvoiceData | null;
  isLoading: boolean;
  filter: 'all' | 'draft' | 'sent' | 'overdue' | 'paid' | 'cancelled';
  searchTerm: string;
  
  setInvoices: (invoices: InvoiceData[]) => void;
  setSelectedInvoice: (invoice: InvoiceData | null) => void;
  setLoading: (loading: boolean) => void;
  setFilter: (filter: InvoiceStore['filter']) => void;
  setSearchTerm: (term: string) => void;
  addInvoice: (invoice: InvoiceData) => void;
  updateInvoice: (invoice: InvoiceData) => void;
  deleteInvoice: (id: string) => void;
}

export const useInvoiceStore = create<InvoiceStore>((set) => ({
  invoices: [],
  selectedInvoice: null,
  isLoading: false,
  filter: 'all',
  searchTerm: '',
  
  setInvoices: (invoices) => set({ invoices }),
  setSelectedInvoice: (invoice) => set({ selectedInvoice: invoice }),
  setLoading: (loading) => set({ isLoading: loading }),
  setFilter: (filter) => set({ filter }),
  setSearchTerm: (term) => set({ searchTerm: term }),
  
  addInvoice: (invoice) =>
    set((state) => ({
      invoices: [invoice, ...state.invoices],
    })),
    
  updateInvoice: (invoice) =>
    set((state) => ({
      invoices: state.invoices.map((inv) => (inv.id === invoice.id ? invoice : inv)),
      selectedInvoice: state.selectedInvoice?.id === invoice.id ? invoice : state.selectedInvoice,
    })),
    
  deleteInvoice: (id) =>
    set((state) => ({
      invoices: state.invoices.filter((inv) => inv.id !== id),
      selectedInvoice: state.selectedInvoice?.id === id ? null : state.selectedInvoice,
    })),
}));
