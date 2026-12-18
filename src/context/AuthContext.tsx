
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

class AuthRequestError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AuthRequestError";
    this.status = status;
  }
}

// --------------------------------------------------
// RESPONSE HELPERS
// --------------------------------------------------

async function readResponse(response: Response): Promise<any> {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

function getResponseMessage(
  data: any,
  fallback: string
): string {
  return (
    data?.message ||
    data?.error ||
    data?.data?.message ||
    fallback
  );
}

function getResponseUser(data: any): AuthUser | null {
  const user = data?.user ?? data?.data?.user ?? null;

  if (!user || typeof user !== "object" || Array.isArray(user)) {
    return null;
  }

  return user as AuthUser;
}

function getResponseToken(data: any): string | null {
  const token =
    data?.sessionToken ??
    data?.data?.sessionToken ??
    null;

  return typeof token === "string" && token.trim()
    ? token
    : null;
}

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
  // CLEAR LOCAL SESSION
  // ----------------------------------------------

  const clearSession = useCallback(async () => {
    try {
      await removeStoredToken();
    } finally {
      setSessionToken(null);
      setUser(null);
    }
  }, []);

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

    const data = await readResponse(response);

    if (!response.ok) {
      throw new AuthRequestError(
        getResponseMessage(data, "Unable to verify your session."),
        response.status
      );
    }

    const currentUser = getResponseUser(data);

    if (!currentUser) {
      throw new Error(
        "The server did not return valid customer information."
      );
    }

    return currentUser;
  }, []);

  // ----------------------------------------------
  // HANDLE SESSION VERIFICATION ERRORS
  // ----------------------------------------------

  const handleSessionError = useCallback(
    async (error: unknown) => {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to verify your session.";

      // Only remove the session when the backend
      // explicitly rejects the token.
      if (
        error instanceof AuthRequestError &&
        (error.status === 401 || error.status === 403)
      ) {
        try {
          await clearSession();
        } catch (storageError) {
          console.error("Unable to clear expired session:", storageError);
        }

        setAuthError("Your session has expired. Please sign in again.");
        return;
      }

      // Keep the saved token during temporary network,
      // server, or unexpected response errors.
      setAuthError(message);
    },
    [clearSession]
  );

  // ----------------------------------------------
  // RESTORE EXISTING SESSION
  // ----------------------------------------------

  const restoreSession = useCallback(async () => {
    setIsLoading(true);

    try {
      const savedToken = await getStoredToken();

      if (!savedToken) {
        setUser(null);
        setSessionToken(null);
        setAuthError(null);
        return;
      }

      setSessionToken(savedToken);

      try {
        const currentUser = await fetchCurrentUser(savedToken);

        setUser(currentUser);
        setAuthError(null);
      } catch (error) {
        await handleSessionError(error);
      }
    } catch (error) {
      console.error("Session restoration failed:", error);
      setAuthError(
        "Unable to access your saved session. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, [fetchCurrentUser, handleSessionError]);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  // ----------------------------------------------
  // LOGIN
  // ----------------------------------------------

  const signIn = useCallback(
    async (email: string, password: string) => {
      setAuthError(null);

      try {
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

        const data = await readResponse(response);

        if (!response.ok || data.success === false) {
          throw new Error(
            getResponseMessage(data, "Login failed. Please try again.")
          );
        }

        const token = getResponseToken(data);

        if (!token) {
          throw new Error(
            "The server did not return a session token."
          );
        }

        await setSession(token, getResponseUser(data));
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Unable to sign in. Please try again.";

        setAuthError(message);
        throw error instanceof Error ? error : new Error(message);
      }
    },
    []
  );

  // ----------------------------------------------
  // SAVE SESSION AFTER OTP VERIFICATION
  // ----------------------------------------------

  const setSession = useCallback(
    async (token: string, verifiedUser?: AuthUser | null) => {
      if (!token || !token.trim()) {
        throw new Error("A valid session token is required.");
      }

      // Save the token before updating authentication state.
      await saveStoredToken(token);

      setSessionToken(token);
      setUser(verifiedUser ?? null);
      setAuthError(null);

      // If the verification response didn't include a user,
      // retrieve the account information from the backend.
      if (!verifiedUser) {
        try {
          const currentUser = await fetchCurrentUser(token);

          setUser(currentUser);
          setAuthError(null);
        } catch (error) {
          const isRejectedSession =
            error instanceof AuthRequestError &&
            (error.status === 401 || error.status === 403);

          if (isRejectedSession) {
            await handleSessionError(error);
            throw error;
          }

          // The token remains saved if this is a temporary
          // network/server problem. The user can retry loading
          // their account information later.
          setAuthError(
            error instanceof Error
              ? error.message
              : "Your session was saved, but your account could not be loaded."
          );
        }
      }
    },
    [fetchCurrentUser, handleSessionError]
  );

  // ----------------------------------------------
  // REFRESH CUSTOMER INFORMATION
  // ----------------------------------------------

  const refreshUser = useCallback(async () => {
    if (!sessionToken) {
      setUser(null);
      return;
    }

    try {
      const currentUser = await fetchCurrentUser(sessionToken);

      setUser(currentUser);
      setAuthError(null);
    } catch (error) {
      await handleSessionError(error);
      throw error;
    }
  }, [sessionToken, fetchCurrentUser, handleSessionError]);

  // ----------------------------------------------
  // LOGOUT
  // ----------------------------------------------

  const logout = useCallback(async () => {
    const token = sessionToken;

    // Clear local authentication first.
    try {
      await clearSession();
      setAuthError(null);
    } catch (error) {
      console.error("Unable to clear local session:", error);
      setAuthError("Unable to clear your saved session. Please try again.");
      throw error;
    }

    // Notify the backend after local logout.
    // A network failure must not restore local authentication.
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
  }, [sessionToken, clearSession]);

  // ----------------------------------------------
  // CONTEXT VALUE
  // ----------------------------------------------

  const value = useMemo(
    () => ({
      user,
      sessionToken,
      isLoading,

      // A saved token represents an active local session.
      // The backend clears it when it explicitly rejects it.
      // This also prevents temporary network failures from
      // automatically redirecting returning users to Login.
      isAuthenticated: Boolean(sessionToken),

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
