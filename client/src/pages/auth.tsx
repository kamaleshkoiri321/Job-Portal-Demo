import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BrainCircuit, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AuthPage() {
  const [location] = useLocation();
  const isLogin = location === "/login";
  const { login, signup, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "candidate" as "candidate" | "recruiter"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isLogin) {
        await login({ email: formData.email, password: formData.password });
        // Redirect based on email for mock purposes, but normally based on returned user role
        if (formData.email.includes("recruiter")) {
          setLocation("/dashboard/recruiter");
        } else {
          setLocation("/dashboard/candidate");
        }
      } else {
        await signup(formData);
        if (formData.role === "recruiter") {
          setLocation("/dashboard/recruiter");
        } else {
          setLocation("/dashboard/candidate");
        }
      }
    } catch (error) {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: Form */}
      <div className="flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8 animate-in slide-in-from-left duration-500">
          <div className="flex flex-col space-y-2 text-center">
             <Link href="/">
              <a className="flex items-center justify-center gap-2 mb-8 group">
                <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <BrainCircuit className="h-8 w-8 text-primary" />
                </div>
                <span className="font-display font-bold text-2xl tracking-tight">JobAI</span>
              </a>
            </Link>
            <h1 className="text-2xl font-semibold tracking-tight">
              {isLogin ? "Welcome back" : "Create an account"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isLogin ? "Enter your email to sign in to your account" : "Enter your email below to create your account"}
            </p>
          </div>

          <Card className="border-border/50 shadow-xl">
            <CardHeader>
              <CardTitle>{isLogin ? "Login" : "Sign Up"}</CardTitle>
              <CardDescription>
                {isLogin ? "Access your dashboard." : "Join the future of hiring."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                   <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      placeholder="John Doe" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                )}
                
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="m@example.com" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    required 
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>

                {!isLogin && (
                  <div className="grid gap-2">
                    <Label>I am a...</Label>
                    <Tabs 
                      defaultValue="candidate" 
                      onValueChange={(v) => setFormData({...formData, role: v as any})}
                      className="w-full"
                    >
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="candidate">Candidate</TabsTrigger>
                        <TabsTrigger value="recruiter">Recruiter</TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                )}

                <Button className="w-full bg-primary hover:bg-primary/90" type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait</>
                  ) : (
                    isLogin ? "Sign In" : "Create Account"
                  )}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 text-center">
              <div className="text-sm text-muted-foreground">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <Link href={isLogin ? "/signup" : "/login"}>
                  <a className="text-primary hover:underline underline-offset-4">
                    {isLogin ? "Sign up" : "Log in"}
                  </a>
                </Link>
              </div>
              
              {isLogin && (
                <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                  <p>Demo Credentials:</p>
                  <p>Recruiter: recruiter@jobai.com / pass</p>
                  <p>Candidate: user@jobai.com / pass</p>
                </div>
              )}
            </CardFooter>
          </Card>
        </div>
      </div>

      {/* Right: Visual */}
      <div className="hidden lg:flex flex-col items-center justify-center p-8 bg-muted relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"></div>
        <div className="relative z-10 max-w-lg text-center space-y-6">
          <div className="h-64 w-64 bg-gradient-to-tr from-primary to-accent rounded-full blur-3xl opacity-20 mx-auto absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          
          <h2 className="text-4xl font-display font-bold">Find your next big thing.</h2>
          <p className="text-lg text-muted-foreground">
            Connect with top companies and talent using our advanced AI matching algorithms.
          </p>
          
          <div className="grid grid-cols-2 gap-4 mt-12 w-full">
            <div className="bg-card/50 backdrop-blur border p-4 rounded-xl shadow-lg animate-in slide-in-from-bottom duration-700 delay-100">
              <div className="h-2 w-20 bg-primary/20 rounded mb-2"></div>
              <div className="h-2 w-12 bg-muted-foreground/20 rounded"></div>
            </div>
             <div className="bg-card/50 backdrop-blur border p-4 rounded-xl shadow-lg animate-in slide-in-from-bottom duration-700 delay-300">
              <div className="h-2 w-16 bg-accent/20 rounded mb-2"></div>
              <div className="h-2 w-10 bg-muted-foreground/20 rounded"></div>
            </div>
             <div className="bg-card/50 backdrop-blur border p-4 rounded-xl shadow-lg animate-in slide-in-from-bottom duration-700 delay-500">
              <div className="h-2 w-24 bg-green-500/20 rounded mb-2"></div>
              <div className="h-2 w-8 bg-muted-foreground/20 rounded"></div>
            </div>
             <div className="bg-card/50 backdrop-blur border p-4 rounded-xl shadow-lg animate-in slide-in-from-bottom duration-700 delay-700">
              <div className="h-2 w-14 bg-blue-500/20 rounded mb-2"></div>
              <div className="h-2 w-16 bg-muted-foreground/20 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
