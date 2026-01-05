import React, { createContext, useContext, useState, useEffect } from "react";
import { User, LoginCredentials, SignupCredentials } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (credentials: SignupCredentials) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Check local storage for existing session
    const storedUser = localStorage.getItem("ai_job_portal_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock login logic
    if (credentials.email.includes("recruiter")) {
      const mockRecruiter: User = {
        id: "1",
        name: "Alice Recruiter",
        email: credentials.email,
        role: "recruiter",
        avatar: "https://i.pravatar.cc/150?u=recruiter",
      };
      setUser(mockRecruiter);
      localStorage.setItem("ai_job_portal_user", JSON.stringify(mockRecruiter));
      toast({ title: "Welcome back, Alice!", description: "Recruiter dashboard ready." });
    } else {
      const mockCandidate: User = {
        id: "2",
        name: "Bob Candidate",
        email: credentials.email,
        role: "candidate",
        avatar: "https://i.pravatar.cc/150?u=candidate",
      };
      setUser(mockCandidate);
      localStorage.setItem("ai_job_portal_user", JSON.stringify(mockCandidate));
      toast({ title: "Welcome back, Bob!", description: "Let's find your dream job." });
    }
    setIsLoading(false);
  };

  const signup = async (credentials: SignupCredentials) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: credentials.name,
      email: credentials.email,
      role: credentials.role,
      avatar: `https://i.pravatar.cc/150?u=${credentials.email}`,
    };
    
    setUser(newUser);
    localStorage.setItem("ai_job_portal_user", JSON.stringify(newUser));
    toast({ title: "Account created!", description: `Welcome to the future of hiring, ${newUser.name}.` });
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("ai_job_portal_user");
    toast({ title: "Logged out", description: "See you soon!" });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
