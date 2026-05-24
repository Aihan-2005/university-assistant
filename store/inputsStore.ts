import { create } from 'zustand';

export interface Input {
  id: string;
  title: string;
  shortName: string;
  numberOfPeople: number;
  holidays?: string[];
  partitions?: Partition[];
}

export interface Partition {
  id: string;
  name: string;
  count: number;
}

interface InputsState {
  inputs: Input[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addInput: (input: Omit<Input, 'id'>) => void;
  updateInput: (id: string, input: Partial<Omit<Input, 'id'>>) => void;
  removeInput: (id: string) => void;
  getInputById: (id: string) => Input | undefined;
  addPartition: (inputId: string, partition: Omit<Partition, 'id'>) => void;
  removePartition: (inputId: string, partitionId: string) => void;
  clearInputs: () => void;
}

export const useInputsStore = create<InputsState>((set, get) => ({
  inputs: [],
  searchQuery: '',

  setSearchQuery: (query) => set({ searchQuery: query }),

  addInput: (input) => {
    const newInput: Input = {
      ...input,
      id: Date.now().toString(),
      partitions: []
    };
    set((state) => ({
      inputs: [...state.inputs, newInput]
    }));
  },

  updateInput: (id, updatedData) => {
    set((state) => ({
      inputs: state.inputs.map((input) =>
        input.id === id ? { ...input, ...updatedData } : input
      )
    }));
  },

  removeInput: (id) => {
    set((state) => ({
      inputs: state.inputs.filter((input) => input.id !== id)
    }));
  },

  getInputById: (id) => {
    return get().inputs.find((input) => input.id === id);
  },

  addPartition: (inputId, partition) => {
    const newPartition: Partition = {
      ...partition,
      id: Date.now().toString()
    };
    set((state) => ({
      inputs: state.inputs.map((input) =>
        input.id === inputId
          ? { ...input, partitions: [...(input.partitions || []), newPartition] }
          : input
      )
    }));
  },

  removePartition: (inputId, partitionId) => {
    set((state) => ({
      inputs: state.inputs.map((input) =>
        input.id === inputId
          ? {
              ...input,
              partitions: (input.partitions || []).filter((p) => p.id !== partitionId)
            }
          : input
      )
    }));
  },

  clearInputs: () => {
    set({ inputs: [] });
  }
}));
