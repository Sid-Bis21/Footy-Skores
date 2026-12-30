import { create } from "zustand";

const useTeam = create((set) => ({
  team: {
    name: "",
    tla: "",
    crest: "",
    id: "",
  },

  changeTeam: (team) => set({ team: team }),
}));

const useUser = create((set) => ({
  user: {
    email: "",
    displayName: "",
    photoUrl: "",
  },
  setUser: (res) =>
    set({
      user: {
        email: res.email,
        displayName: res.displayName,
        photoUrl: res.photoURL,
      },
    }),
}));

export { useTeam, useUser };
