import { create } from 'zustand';

//const api = "http://localhost:3000/auth/login";
const api = "https://back-compushop.vercel.app/auth/login";

const credenciales = async (user, pass) => {
  try {
    const response = await fetch(api, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: user, password: pass })
    });
    const data = await response.json();
    return data.token;
  } catch (error) {
    return null;
  }
};

const useLoginStore = create((set) => ({
  login: {
    user: "Omar Dario",
    email: "omar.virili@gmail.com",
    pass: "1234",
    validado: false,
  },
  valido: false,
  authToken: '',

  validarLogin: async (email, pass) => {
    const token = await credenciales(email, pass);
    if (token) {
      localStorage.setItem('token', token);
      set({ authToken: token, valido: true });
      return true;
    } else {
      set({ valido: false });
      return false;
    }
  },

  cerrarSeccion: () => {
    set({ valido: false });
  },
}));

export default useLoginStore;