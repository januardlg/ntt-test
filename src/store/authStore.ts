import { create } from "zustand";
import Cookies from "js-cookie";

const ACCESS_TOKEN_KEY = "access_token";

interface AuthState {
  accessToken: string | null;
  isAuthenticated: boolean;

  login: (token: string) => void;
  logout: () => void;
  initialize: () => void;
}

const expiredToken = new Date(new Date().getTime() + 30 * 60 * 1000);

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  isAuthenticated: false,

  login: (token) => {
    Cookies.set(ACCESS_TOKEN_KEY, token, {
      expires: expiredToken,
    });

    set({
      accessToken: token,
      isAuthenticated: true,
    });
  },

  logout: () => {
    Cookies.remove(ACCESS_TOKEN_KEY);

    set({
      accessToken: null,
      isAuthenticated: false,
    });
  },

  initialize: () => {
    const token = Cookies.get(ACCESS_TOKEN_KEY);

    set({
      accessToken: token ?? null,
      isAuthenticated: !!token,
    });
  },
}));
