import { create } from 'zustand';
import type { ClientData } from '@/types';

interface ClientStore {
  clients: ClientData[];
  selectedClient: ClientData | null;
  isLoading: boolean;
  searchTerm: string;
  
  setClients: (clients: ClientData[]) => void;
  setSelectedClient: (client: ClientData | null) => void;
  setLoading: (loading: boolean) => void;
  setSearchTerm: (term: string) => void;
  addClient: (client: ClientData) => void;
  updateClient: (client: ClientData) => void;
  deleteClient: (id: string) => void;
}

export const useClientStore = create<ClientStore>((set) => ({
  clients: [],
  selectedClient: null,
  isLoading: false,
  searchTerm: '',
  
  setClients: (clients) => set({ clients }),
  setSelectedClient: (client) => set({ selectedClient: client }),
  setLoading: (loading) => set({ isLoading: loading }),
  setSearchTerm: (term) => set({ searchTerm: term }),
  
  addClient: (client) =>
    set((state) => ({
      clients: [client, ...state.clients],
    })),
    
  updateClient: (client) =>
    set((state) => ({
      clients: state.clients.map((c) => (c.id === client.id ? client : c)),
      selectedClient: state.selectedClient?.id === client.id ? client : state.selectedClient,
    })),
    
  deleteClient: (id) =>
    set((state) => ({
      clients: state.clients.filter((c) => c.id !== id),
      selectedClient: state.selectedClient?.id === id ? null : state.selectedClient,
    })),
}));
