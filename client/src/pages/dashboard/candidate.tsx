import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { api, Job } from "@/lib/api";
import { JobCard } from "@/components/ui/job-card";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function CandidateDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const loadJobs = async () => {
      const data = await api.getJobs();
      setJobs(data);
      setIsLoading(false);
    };
    loadJobs();
  }, []);

  const handleApply = async (id: string) => {
    await api.applyToJob(id);
    toast({
      title: "Application Sent!",
      description: "Good luck! The AI is analyzing your profile now.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Recommended for you</h1>
          <p className="text-muted-foreground">Based on your profile and preferences.</p>
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search jobs..." className="pl-9 bg-background" />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 rounded-xl border bg-card animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <JobCard 
              key={job.id} 
              job={job} 
              role="candidate" 
              onAction={handleApply} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
