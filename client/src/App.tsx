import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import NotFound from "@/pages/not-found";
import { Navbar } from "@/components/layout/Navbar";

// Pages
import Landing from "@/pages/landing";
import AuthPage from "@/pages/auth";
import CandidateDashboard from "@/pages/dashboard/candidate";
import RecruiterDashboard from "@/pages/dashboard/recruiter";

function ProtectedRoute({ component: Component, allowedRole }: { component: any, allowedRole?: "candidate" | "recruiter" }) {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!isAuthenticated) return <Redirect to="/login" />;

  if (allowedRole && user?.role !== allowedRole) {
    // Redirect to correct dashboard if trying to access wrong one
    return <Redirect to={user?.role === "recruiter" ? "/dashboard/recruiter" : "/dashboard/candidate"} />;
  }

  return <Component />;
}

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Landing} />
          <Route path="/login" component={AuthPage} />
          <Route path="/signup" component={AuthPage} />
          
          <Route path="/dashboard/candidate">
            <ProtectedRoute component={CandidateDashboard} allowedRole="candidate" />
          </Route>
          
          <Route path="/dashboard/recruiter">
            <ProtectedRoute component={RecruiterDashboard} allowedRole="recruiter" />
          </Route>

          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
