import { create } from 'zustand';

type BookingModalState = {
  isOpen: boolean;
  serviceId?: string;
  step: number;
  openModal: (serviceId?: string) => void;
  closeModal: () => void;
  setStep: (step: number) => void;
};

export const useBookingModal = create<BookingModalState>((set) => ({
  isOpen: false,
  serviceId: undefined,
  step: 1,
  openModal: (serviceId) => set({ isOpen: true, serviceId, step: 1 }),
  closeModal: () => set({ isOpen: false }),
  setStep: (step) => set({ step }),
}));
