import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Briefcase, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log("Searching for:", searchQuery, "in", location, "type:", jobType);
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-primary/10" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 animate-fade-in">
            <Briefcase className="h-4 w-4 mr-2" />
            The #1 Job Board for Tech Professionals
          </div>

          {/* Headline */}
          <h1 className="hero-text mb-6 animate-slide-up">
            Discover Your Next
            <br />
            <span className="gradient-primary bg-clip-text text-transparent">
              Tech Career
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in">
            Connect with innovative companies and explore exciting opportunities across the tech industry. 
            Remote, hybrid, and on-site positions available worldwide.
          </p>

          {/* Enhanced Search Form */}
          <form onSubmit={handleSearch} className="max-w-5xl mx-auto mb-12 animate-slide-up">
            <div className="gradient-card backdrop-blur-sm rounded-2xl shadow-highlight p-6 border border-border/50">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Job title, skills, or company..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-14 text-lg border-0 bg-muted/50 focus:bg-background transition-colors rounded-xl"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="City, state, or remote"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="pl-12 h-14 text-lg border-0 bg-muted/50 focus:bg-background transition-colors rounded-xl"
                  />
                </div>
                <div className="relative">
                  <Select value={jobType} onValueChange={setJobType}>
                    <SelectTrigger className="h-14 w-full lg:w-48 border-0 bg-muted/50 focus:bg-background transition-colors rounded-xl">
                      <SelectValue placeholder="Job Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="full-time">Full-time</SelectItem>
                      <SelectItem value="part-time">Part-time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="remote">Remote</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Link to="/browse">
                  <Button type="submit" size="lg" className="h-14 px-8 gradient-primary hover-glow font-semibold rounded-xl">
                    <Search className="mr-2 h-5 w-5" />
                    Find Jobs
                  </Button>
                </Link>
              </div>
              
              {/* Quick Filters */}
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border/30">
                <span className="text-sm text-muted-foreground">Popular:</span>
                {["Frontend Developer", "Full Stack Engineer", "DevOps", "Product Manager", "Data Scientist"].map((tag) => (
                  <Button
                    key={tag}
                    variant="outline"
                    size="sm"
                    className="h-8 px-3 text-xs border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-colors"
                  >
                    {tag}
                  </Button>
                ))}
              </div>
            </div>
          </form>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-2">5,000+</div>
              <div className="text-muted-foreground">Active Jobs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-2">1,200+</div>
              <div className="text-muted-foreground">Companies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground mb-2">25,000+</div>
              <div className="text-muted-foreground">Professionals Hired</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;