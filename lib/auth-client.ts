"use client";

import { createAuthClient } from "better-auth/react";
import { useRouter } from "next/navigation";

export const authClient = createAuthClient({
  baseURL: typeof window !== "undefined" ? window.location.origin : "",
});

export const useAuth = () => {
  const router = useRouter();

  const signUp = async (email: string, password: string, name: string) => {
    try {
      await authClient.signUp.email({
        email,
        password,
        name,
      });
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Sign up failed:", error);
      throw error;
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      await authClient.signIn.email({
        email,
        password,
      });
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Sign in failed:", error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      await authClient.signOut();
      router.push("/sign-in");
      router.refresh();
    } catch (error) {
      console.error("Sign out failed:", error);
      throw error;
    }
  };

  return {
    signUp,
    signIn,
    signOut,
  };
};
