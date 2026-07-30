import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { JobApplication, MasterProfile, ApplicationStatus } from "@/types";

interface AppState {
  // Profile
  profile: MasterProfile | null;
  setProfile: (profile: MasterProfile | null) => void;

  // Applications
  applications: JobApplication[];
  setApplications: (apps: JobApplication[]) => void;
  addApplication: (app: JobApplication) => void;
  updateApplicationStatus: (id: string, status: ApplicationStatus) => void;
  updateApplication: (id: string, updates: Partial<JobApplication>) => void;
  removeApplication: (id: string) => void;

  // UI State
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  theme: "light" | "dark";
  toggleTheme: () => void;

  // Onboarding
  onboardingStep: number;
  setOnboardingStep: (step: number) => void;
  onboardingCompleted: boolean;
  setOnboardingCompleted: (v: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      profile: null,
      setProfile: (profile) => set({ profile }),

      applications: [],
      setApplications: (applications) => set({ applications }),
      addApplication: (app) =>
        set((state) => ({ applications: [app, ...state.applications] })),
      updateApplicationStatus: (id, status) =>
        set((state) => ({
          applications: state.applications.map((a) =>
            a._id === id ? { ...a, status } : a
          ),
        })),
      updateApplication: (id, updates) =>
        set((state) => ({
          applications: state.applications.map((a) =>
            a._id === id ? { ...a, ...updates } : a
          ),
        })),
      removeApplication: (id) =>
        set((state) => ({
          applications: state.applications.filter((a) => a._id !== id),
        })),

      sidebarOpen: true,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

      theme: "light",
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),

      onboardingStep: 0,
      setOnboardingStep: (step) => set({ onboardingStep: step }),
      onboardingCompleted: false,
      setOnboardingCompleted: (v) => set({ onboardingCompleted: v }),
    }),
    {
      name: "applymate-store",
      partialize: (state) => ({
        theme: state.theme,
        sidebarOpen: state.sidebarOpen,
        onboardingStep: state.onboardingStep,
        onboardingCompleted: state.onboardingCompleted,
      }),
    }
  )
);
