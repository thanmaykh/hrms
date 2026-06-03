"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

interface User {

  name: string;

  email: string;

  role: string;
}

interface AuthContextType {

  user: User | null;

  login: (user: User) => void;

  logout: () => void;
}

const AuthContext =
  createContext<AuthContextType | null>(
    null
  );

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const [user, setUser] =
    useState<User | null>(null);

  useEffect(() => {

    const stored =
      localStorage.getItem("user");

    if (stored) {

      setUser(JSON.parse(stored));
    }

  }, []);

  const login = (userData: User) => {

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    setUser(userData);
  };

  const logout = () => {

    localStorage.removeItem("user");

    setUser(null);

    window.location.href = "/login";
  };

  return (

    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >

      {children}

    </AuthContext.Provider>
  );
}

export function useAuth() {

  const context =
    useContext(AuthContext);

  if (!context) {

    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}