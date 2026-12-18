
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

// --------------------------------------------------
// CONFIGURATION
// --------------------------------------------------

const API_BASE_URL = (
  process.env.EXPO_PUBLIC_API_URL ||
  "https://flamingo-rentals.vercel.app"
).replace(/\/$/, "");

const SESSION_STORAGE_KEY = "flamingo_session_token";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

export type AuthUser = Record<string, unknown>;

type AuthContextValue = {
  user: AuthUser | null;
  sessionToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  authError: string | null;

  signIn: (email: string, password: string) => Promise<void>;
  setSession: (token: string, user?: AuthUser | null) => Promise<void>;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
};

// --------------------------------------------------
// STORAGE HELPERS
// --------------------------------------------------

async function getStoredToken(): Promise<string | null> {
  if (Platform.OS === "web") {
    return localStorage.getItem(SESSION_STORAGE_KEY);
  }

  return SecureStore.getItemAsync(SESSION_STORAGE_KEY);
}

async function saveStoredToken(token: string): Promise<void> {
  if (Platform.OS === "web") {
    localStorage.setItem(SESSION_STORAGE_KEY, token);
    return;
  }

  await SecureStore.setItemAsync(SESSION_STORAGE_KEY, token);
}

async function removeStoredToken(): Promise<void> {
  if (Platform.OS === "web") {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    return;
  }

  await SecureStore.deleteItemAsync(SESSION_STORAGE_KEY);
}

// --------------------------------------------------
// CONTEXT
// --------------------------------------------------

const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
);

// --------------------------------------------------
// PROVIDER
// --------------------------------------------------

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // ----------------------------------------------
  // GET CURRENT USER
  // ----------------------------------------------

  const fetchCurrentUser = useCallback(async (token: string) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Unable to verify your session.");
    }

    const currentUser = data.user ?? data.data?.user ?? null;

    if (!currentUser || typeof currentUser !== "object") {
      throw new Error("The server did not return valid customer information.");
    }

    return currentUser as AuthUser;
  }, []);

  // ----------------------------------------------
  // RESTORE EXISTING SESSION
  // ----------------------------------------------

  const restoreSession = useCallback(async () => {
    try {
      const savedToken = await getStoredToken();

      if (!savedToken) {
        setUser(null);
        setSessionToken(null);
        return;
      }

      setSessionToken(savedToken);

      try {
        const currentUser = await fetchCurrentUser(savedToken);
        setUser(currentUser);
        setAuthError(null);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Session verification failed.";

        // Only clear the token when the server explicitly
        // rejects the session.
        if (message.toLowerCase().includes("unauthorized")) {
          await removeStoredToken();
          setSessionToken(null);
          setUser(null);
        } else {
          setAuthError(message);
        }
      }
    } catch (error) {
      console.error("Session restoration failed:", error);
      setAuthError("Unable to restore your session.");
    } finally {
      setIsLoading(false);
    }
  }, [fetchCurrentUser]);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  // ----------------------------------------------
  // LOGIN
  // ----------------------------------------------

  const signIn = useCallback(
    async (email: string, password: string) => {
      setAuthError(null);

      const response = await fetch(
        `${API_BASE_URL}/api/auth/mobile/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Login failed. Please try again.");
      }

      if (!data.sessionToken) {
        throw new Error("The server did not return a session token.");
      }

      await saveStoredToken(data.sessionToken);

      setSessionToken(data.sessionToken);
      setUser(data.user ?? null);
      setAuthError(null);
    },
    []
  );

  // ----------------------------------------------
  // SAVE SESSION AFTER OTP VERIFICATION
  // ----------------------------------------------

  const setSession = useCallback(
    async (token: string, verifiedUser?: AuthUser | null) => {
      if (!token) {
        throw new Error("A valid session token is required.");
      }

      await saveStoredToken(token);

      setSessionToken(token);
      setUser(verifiedUser ?? null);
      setAuthError(null);

      if (!verifiedUser) {
        try {
          const currentUser = await fetchCurrentUser(token);
          setUser(currentUser);
        } catch (error) {
          setAuthError(
            error instanceof Error
              ? error.message
              : "Unable to load your account."
          );
        }
      }
    },
    [fetchCurrentUser]
  );

  // ----------------------------------------------
  // REFRESH CUSTOMER INFORMATION
  // ----------------------------------------------

  const refreshUser = useCallback(async () => {
    if (!sessionToken) {
      setUser(null);
      return;
    }

    const currentUser = await fetchCurrentUser(sessionToken);
    setUser(currentUser);
    setAuthError(null);
  }, [sessionToken, fetchCurrentUser]);

  // ----------------------------------------------
  // LOGOUT
  // ----------------------------------------------

  const logout = useCallback(async () => {
    const token = sessionToken;

    // Clear local authentication immediately.
    await removeStoredToken();

    setSessionToken(null);
    setUser(null);
    setAuthError(null);

    // Invalidate the server session.
    if (token) {
      try {
        await fetch(`${API_BASE_URL}/api/auth/mobile/logout`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({}),
        });
      } catch (error) {
        console.error("Server logout request failed:", error);
      }
    }
  }, [sessionToken]);

  // ----------------------------------------------
  // CONTEXT VALUE
  // ----------------------------------------------

  const value = useMemo(
    () => ({
      user,
      sessionToken,
      isLoading,
      isAuthenticated: Boolean(sessionToken && user),
      authError,
      signIn,
      setSession,
      refreshUser,
      logout,
    }),
    [
      user,
      sessionToken,
      isLoading,
      authError,
      signIn,
      setSession,
      refreshUser,
      logout,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// --------------------------------------------------
// CUSTOM HOOK
// --------------------------------------------------

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
