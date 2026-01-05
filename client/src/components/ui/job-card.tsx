import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Job } from "@/lib/api";
import { Briefcase, Building2, MapPin, DollarSign, Sparkles } from "lucide-react";

interface JobCardProps {
  job: Job;
  role: "candidate" | "recruiter";
  onAction: (id: string) => void;
}

export function JobCard({ job, role, onAction }: JobCardProps) {
  return (
    <Card className="hover:border-primary/50 transition-all hover:shadow-lg group relative overflow-hidden">
      {role === "candidate" && job.matchScore && job.matchScore > 90 && (
        <div className="absolute top-0 right-0 bg-gradient-to-bl from-primary to-accent text-white text-xs font-bold px-3 py-1 rounded-bl-xl z-10">
          {job.matchScore}% Match
        </div>
      )}
      
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <CardTitle className="text-xl font-display group-hover:text-primary transition-colors">{job.title}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Building2 className="h-4 w-4" />
              <span>{job.company}</span>
            </div>
          </div>
          <div className="h-10 w-10 bg-muted rounded flex items-center justify-center font-bold text-muted-foreground">
            {job.company.charAt(0)}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <Badge variant="secondary" className="font-normal flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {job.location}
          </Badge>
          <Badge variant="secondary" className="font-normal flex items-center gap-1">
            <Briefcase className="h-3 w-3" /> {job.type}
          </Badge>
          <Badge variant="outline" className="font-normal flex items-center gap-1">
            <DollarSign className="h-3 w-3" /> {job.salary}
          </Badge>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2">
          {job.description}
        </p>

        {role === "candidate" && job.matchScore && (
          <div className="w-full bg-secondary/50 rounded-full h-2 mt-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-primary to-accent h-full rounded-full" 
              style={{ width: `${job.matchScore}%` }}
            />
          </div>
        )}
      </CardContent>
      
      <CardFooter>
        <Button 
          className="w-full group-hover:bg-primary group-hover:text-white transition-colors"
          variant={role === "candidate" && job.matchScore && job.matchScore > 90 ? "default" : "outline"}
          onClick={() => onAction(job.id)}
        >
          {role === "candidate" ? (
             <>Apply Now <Sparkles className="ml-2 h-4 w-4" /></>
          ) : (
            "View Applicants"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
