import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { api, Job } from "@/lib/api";
import { JobCard } from "@/components/ui/job-card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Users } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function RecruiterDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const [isPostOpen, setIsPostOpen] = useState(false);

  useEffect(() => {
    const loadJobs = async () => {
      const data = await api.getJobs();
      setJobs(data);
      setIsLoading(false);
    };
    loadJobs();
  }, []);

  const handleViewApplicants = (id: string) => {
    toast({
      title: "View Applicants",
      description: "This feature is coming soon in the demo!",
    });
  };

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPostOpen(false);
    toast({
      title: "Job Posted",
      description: "Your job listing is now live.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Recruiting Dashboard</h1>
          <p className="text-muted-foreground">Manage your job postings and applicants.</p>
        </div>
        
        <Dialog open={isPostOpen} onOpenChange={setIsPostOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <PlusCircle className="mr-2 h-4 w-4" /> Post New Job
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Post a Job</DialogTitle>
              <DialogDescription>
                Create a new job listing. AI will automatically match candidates.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handlePostJob} className="space-y-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Job Title</Label>
                <Input id="title" placeholder="e.g. Senior React Developer" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="e.g. Remote" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="salary">Salary Range</Label>
                <Input id="salary" placeholder="e.g. $120k - $150k" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Job details..." required />
              </div>
              <div className="flex justify-end pt-4">
                <Button type="submit">Publish Job</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-card border rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-sm text-muted-foreground">Active Jobs</h3>
            <BriefcaseIcon className="h-4 w-4 text-primary" />
          </div>
          <p className="text-3xl font-bold">12</p>
        </div>
        <div className="bg-card border rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-sm text-muted-foreground">Total Applicants</h3>
            <Users className="h-4 w-4 text-accent" />
          </div>
          <p className="text-3xl font-bold">1,284</p>
        </div>
        <div className="bg-card border rounded-xl p-6 shadow-sm">
           <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-sm text-muted-foreground">AI Screened</h3>
            <SparklesIcon className="h-4 w-4 text-green-500" />
          </div>
          <p className="text-3xl font-bold">98%</p>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4">Your Recent Postings</h2>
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
              role="recruiter" 
              onAction={handleViewApplicants} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

function BriefcaseIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </svg>
  )
}

function SparklesIcon(props: any) {
  return (
     <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M9 3v4" />
      <path d="M3 5h4" />
      <path d="M3 9h4" />
    </svg>
  )
}
