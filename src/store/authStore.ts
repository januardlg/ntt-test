import { create } from "zustand";
import Cookies from "js-cookie";

const ACCESS_TOKEN_KEY = "access_token";
const USER_DATA_KEY = "user_data";

interface UserAuth {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

interface AuthState {
  accessToken: string | null;
  isAuthenticated: boolean;
  userData: {
    firstName?: string;
    lastName?: string;
  };

  login: (userAuth: UserAuth) => void;
  logout: () => void;
  initialize: () => void;
}

const expiredToken = new Date(new Date().getTime() + 30 * 60 * 1000);

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  isAuthenticated: false,
  userData: {
    firstName: "",
    lastName: "",
  },

  login: (userAuth: UserAuth) => {
    const userData = {
      firstName: userAuth.firstName,
      lastName: userAuth.lastName,
    };

    Cookies.set(ACCESS_TOKEN_KEY, userAuth.accessToken, {
      expires: expiredToken,
    });

    Cookies.set(USER_DATA_KEY, JSON.stringify(userData), {
      expires: expiredToken,
    });

    set({
      accessToken: userAuth.accessToken,
      isAuthenticated: true,
      userData,
    });
  },

  logout: () => {
    Cookies.remove(ACCESS_TOKEN_KEY);
    Cookies.remove(USER_DATA_KEY);
    set({
      accessToken: null,
      isAuthenticated: false,
      userData: {
        firstName: "",
        lastName: "",
      },
    });
  },

  initialize: () => {
    const token = Cookies.get(ACCESS_TOKEN_KEY);
    const userData = Cookies.get(USER_DATA_KEY);

    set({
      accessToken: token ?? null,
      isAuthenticated: !!token,
      userData: userData
        ? JSON.parse(userData)
        : {
            firstName: "",
            lastName: "",
          },
    });
  },
}));
