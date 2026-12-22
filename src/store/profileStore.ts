import { create } from "zustand";

interface Profile {
    firstName: string;
    lastName: string;
    email: string;
    age: number;
}

interface ProfileState {
    profile: Profile | null;
    setProfile: (profile: Profile) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
    profile: null,
    setProfile: (profile) => set({ profile })
}));
