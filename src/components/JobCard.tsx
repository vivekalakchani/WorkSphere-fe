import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, DollarSign, Building } from "lucide-react";

interface JobCardProps {
  job: {
    id: string;
    title: string;
    company: string;
    location: string;
    type: string;
    salary: string;
    postedAt: string;
    description: string;
    tags: string[];
    logo?: string;
  };
}

const JobCard = ({ job }: JobCardProps) => {
  const isFeatured = Math.random() > 0.7; // Simulate featured jobs
  
  return (
    <Card className={`group transition-all duration-300 hover:scale-[1.02] ${
      isFeatured 
        ? 'border border-primary/30 shadow-highlight gradient-card ring-1 ring-primary/20 hover:shadow-elegant hover:border-primary/50' 
        : 'border border-border/60 shadow-card bg-card/50 backdrop-blur-sm hover:shadow-elegant hover:border-primary/30 hover:bg-card/80'
    }`}>
      {isFeatured && (
        <div className="absolute -top-2 -right-2 bg-gradient-primary text-white text-xs font-medium px-2 py-1 rounded-full">
          Featured
        </div>
      )}
      
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-secondary/50 border border-border/50 flex items-center justify-center group-hover:scale-105 transition-transform">
              {job.logo ? (
                <img src={job.logo} alt={job.company} className="w-8 h-8 rounded-lg" />
              ) : (
                <Building className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                <Link to={`/job/${job.id}`}>
                  {job.title}
                </Link>
              </h3>
              <p className="text-muted-foreground text-sm font-medium">{job.company}</p>
            </div>
          </div>
          <Badge 
            variant="secondary" 
            className={`text-xs font-medium ${
              isFeatured ? 'bg-primary/10 text-primary border-primary/20' : ''
            }`}
          >
            {job.type}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
          {job.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {job.tags.slice(0, 3).map((tag, index) => (
            <Badge 
              key={tag} 
              variant="outline" 
              className={`text-xs font-medium border-border/50 hover:border-primary/50 transition-colors ${
                index === 0 && isFeatured ? 'bg-accent/10 text-accent border-accent/30' : ''
              }`}
            >
              {tag}
            </Badge>
          ))}
          {job.tags.length > 3 && (
            <Badge variant="outline" className="text-xs border-border/50">
              +{job.tags.length - 3} more
            </Badge>
          )}
        </div>

        <div className="flex items-center text-sm text-muted-foreground space-x-4">
          <div className="flex items-center space-x-1">
            <MapPin className="h-4 w-4" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <DollarSign className="h-4 w-4" />
            <span>{job.salary}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>{job.postedAt}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Link to={`/job/${job.id}`} className="w-full">
          <Button 
            className={`w-full font-medium transition-all ${
              isFeatured 
                ? 'gradient-primary text-white hover-glow' 
                : 'bg-secondary hover:bg-secondary/80 text-secondary-foreground hover:text-primary border-border/50'
            }`} 
            variant={isFeatured ? "default" : "outline"}
          >
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default JobCard;