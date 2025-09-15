import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import JobCard from "@/components/JobCard";
import {
  Search,
  Filter,
  MapPin,
  Briefcase,
  SlidersHorizontal,
} from "lucide-react";

const BrowseJobs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("");
  const [experience, setExperience] = useState("");
  const [salary, setSalary] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Mock job data
  const jobs = [
    {
      id: "1",
      title: "Senior Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$120k - $160k",
      postedAt: "2 days ago",
      description:
        "Join our dynamic team building next-generation web applications with React, TypeScript, and modern tooling. We're looking for a passionate developer to help shape our frontend architecture.",
      tags: ["React", "TypeScript", "Next.js", "GraphQL", "AWS"],
    },
    {
      id: "2",
      title: "Frontend Engineer - React",
      company: "StartupXYZ",
      location: "Remote",
      type: "Full-time",
      salary: "$90k - $130k",
      postedAt: "1 week ago",
      description:
        "Build beautiful, responsive user interfaces for our SaaS platform. Work with a small, agile team in a fast-paced startup environment with lots of growth opportunities.",
      tags: ["React", "JavaScript", "CSS", "Node.js", "MongoDB"],
    },
    {
      id: "3",
      title: "React Native Developer",
      company: "MobileFirst",
      location: "New York, NY",
      type: "Contract",
      salary: "$80 - $120/hr",
      postedAt: "3 days ago",
      description:
        "Develop cross-platform mobile applications using React Native. Experience with iOS and Android development processes required.",
      tags: ["React Native", "JavaScript", "iOS", "Android", "Redux"],
    },
    {
      id: "4",
      title: "Full Stack Developer",
      company: "InnovateLabs",
      location: "Austin, TX",
      type: "Full-time",
      salary: "$100k - $140k",
      postedAt: "5 days ago",
      description:
        "Work on both frontend and backend systems. Build scalable web applications using React, Node.js, and cloud technologies.",
      tags: ["React", "Node.js", "PostgreSQL", "Docker", "Kubernetes"],
    },
    {
      id: "5",
      title: "Lead Frontend Developer",
      company: "DataVisualize",
      location: "Seattle, WA",
      type: "Full-time",
      salary: "$140k - $180k",
      postedAt: "1 day ago",
      description:
        "Lead a team of frontend developers building complex data visualization tools. Mentor junior developers and architect scalable frontend solutions.",
      tags: ["React", "D3.js", "TypeScript", "WebGL", "Leadership"],
    },
    {
      id: "6",
      title: "React Developer - Remote",
      company: "GlobalTech",
      location: "Remote",
      type: "Full-time",
      salary: "$85k - $115k",
      postedAt: "1 week ago",
      description:
        "Join our distributed team building e-commerce solutions. Flexible work hours and comprehensive benefits package included.",
      tags: ["React", "Redux", "Styled Components", "Jest", "Cypress"],
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log("Searching:", {
      searchQuery,
      location,
      jobType,
      experience,
      salary,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Browse Jobs</h1>
          <p className="text-lg text-muted-foreground">
            Discover {jobs.length} developer opportunities from top companies
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8 border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-card/80">
          <CardContent className="p-6">
            <form onSubmit={handleSearch} className="space-y-4">
              {/* Main Search */}
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search jobs, companies, skills..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
                <div className="lg:w-64 relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="h-12 px-8 gradient-primary hover-glow"
                >
                  Search
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="h-12 px-4"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="h-5 w-5" />
                </Button>
              </div>

              {/* Advanced Filters */}
              {showFilters && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                  <Select value={jobType} onValueChange={setJobType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Job Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full-time</SelectItem>
                      <SelectItem value="part-time">Part-time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={experience} onValueChange={setExperience}>
                    <SelectTrigger>
                      <SelectValue placeholder="Experience Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entry Level</SelectItem>
                      <SelectItem value="mid">Mid Level</SelectItem>
                      <SelectItem value="senior">Senior Level</SelectItem>
                      <SelectItem value="lead">Lead/Principal</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={salary} onValueChange={setSalary}>
                    <SelectTrigger>
                      <SelectValue placeholder="Salary Range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-80k">$0 - $80k</SelectItem>
                      <SelectItem value="80k-120k">$80k - $120k</SelectItem>
                      <SelectItem value="120k-160k">$120k - $160k</SelectItem>
                      <SelectItem value="160k+">$160k+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-80">
            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80 mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  Popular Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "TypeScript",
                    "Next.js",
                    "Node.js",
                    "GraphQL",
                    "AWS",
                    "Redux",
                    "JavaScript",
                  ].map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Briefcase className="h-5 w-5 mr-2" />
                  Job Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Get notified when new jobs match your criteria.
                </p>
                <Button className="w-full gradient-primary">
                  Create Job Alert
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Job Listings */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">
                Showing {jobs.length} results
              </p>
              <Select defaultValue="newest">
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="salary-high">
                    Salary: High to Low
                  </SelectItem>
                  <SelectItem value="salary-low">
                    Salary: Low to High
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-6">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="px-8">
                Load More Jobs
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseJobs;
