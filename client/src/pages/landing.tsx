import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Sparkles, Target, Zap, CheckCircle2, BrainCircuit } from "lucide-react";
import heroImage from "@assets/generated_images/abstract_blue_purple_tech_mesh_gradient.png";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-40">
        <div className="container px-4 mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 space-y-8 animate-in slide-in-from-left duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                <span>AI-Powered Recruiting v2.0</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight text-foreground">
                Hiring, but <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Intelligent.</span>
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Stop sifting through thousands of resumes. Our AI matches the perfect candidate to the right role instantly with 98% accuracy.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/signup">
                  <Button size="lg" className="h-12 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 shadow-xl shadow-primary/25">
                    Get Started <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full border-2">
                    Live Demo
                  </Button>
                </Link>
              </div>

              <div className="pt-8 flex items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>14-day free trial</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 relative animate-in slide-in-from-right duration-700 delay-200">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 border border-white/10 aspect-square lg:aspect-[4/3]">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 mix-blend-overlay z-10"></div>
                <img 
                  src={heroImage} 
                  alt="AI Dashboard Preview" 
                  className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating UI Elements */}
                <div className="absolute top-8 left-8 bg-card/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20 z-20 animate-in fade-in zoom-in delay-500 duration-500">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-xs font-medium text-muted-foreground">Match Found</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">JD</div>
                    <div>
                      <p className="font-bold text-sm">Jane Doe</p>
                      <p className="text-xs text-muted-foreground">Senior AI Engineer • 98% Match</p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-12 right-8 bg-card/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20 z-20 animate-in fade-in zoom-in delay-700 duration-500">
                   <div className="flex items-center gap-3">
                    <Target className="h-8 w-8 text-accent" />
                    <div>
                      <p className="font-bold text-lg">24 Applicants</p>
                      <p className="text-xs text-muted-foreground">Processed in 0.4s</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Why choose JobAI?</h2>
            <p className="text-muted-foreground text-lg">
              Traditional hiring is broken. We fixed it with intelligent automation and predictive analytics.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <BrainCircuit className="h-8 w-8 text-primary" />,
                title: "Smart Matching",
                desc: "Our algorithms analyze skills, not keywords, to find the perfect cultural and technical fit."
              },
              {
                icon: <Zap className="h-8 w-8 text-accent" />,
                title: "Instant Screening",
                desc: "Screen thousands of applicants in seconds. No more manual resume reviews."
              },
              {
                icon: <Target className="h-8 w-8 text-blue-500" />,
                title: "Bias Elimination",
                desc: "Blind screening process ensures you hire based on merit and potential alone."
              }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-card border hover:border-primary/50 transition-colors shadow-sm hover:shadow-md group">
                <div className="mb-6 p-3 rounded-xl bg-background inline-block border group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 font-display">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
