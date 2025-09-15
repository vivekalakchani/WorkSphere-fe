import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, 
  Clock, 
  DollarSign, 
  Building, 
  Calendar,
  Users,
  Globe,
  Heart,
  Share2,
  ArrowLeft,
  ExternalLink,
  Send
} from "lucide-react";

const JobDetail = () => {
  const { id } = useParams();
  
  // Mock job data - in real app, fetch based on ID
  const job = {
    id: "1",
    title: "Senior React Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120,000 - $160,000",
    postedAt: "2 days ago",
    description: "Join our dynamic team building next-generation web applications with React, TypeScript, and modern tooling.",
    tags: ["React", "TypeScript", "Next.js", "GraphQL", "AWS"],
    requirements: [
      "5+ years of experience with React and modern JavaScript",
      "Strong understanding of TypeScript and type-safe development",
      "Experience with Next.js, React Query, and state management",
      "Proficiency with testing frameworks (Jest, React Testing Library)",
      "Knowledge of GraphQL and API integration",
      "Experience with AWS or other cloud platforms",
      "Strong communication and collaboration skills"
    ],
    responsibilities: [
      "Develop and maintain high-quality React applications",
      "Collaborate with design and backend teams to implement features",
      "Write clean, maintainable, and well-tested code",
      "Participate in code reviews and technical discussions",
      "Mentor junior developers and share knowledge",
      "Stay up-to-date with the latest React ecosystem developments"
    ],
    benefits: [
      "Competitive salary and equity package",
      "Comprehensive health, dental, and vision insurance",
      "Flexible work arrangements and remote options",
      "Professional development budget ($2,000/year)",
      "Unlimited PTO and flexible schedule",
      "Modern tech stack and latest tools",
      "Collaborative and inclusive team culture"
    ],
    companyInfo: {
      size: "100-500 employees",
      industry: "Software Technology",
      website: "https://techcorp.com",
      description: "TechCorp is a leading software company building innovative solutions for businesses worldwide. We're committed to creating products that make a real impact."
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link 
          to="/browse" 
          className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Jobs
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Job Header */}
            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary" />
              <CardHeader className="pb-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-primary">
                      <Building className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <h1 className="text-3xl md:text-4xl font-bold mb-3 leading-tight">{job.title}</h1>
                      <p className="text-xl text-muted-foreground font-medium">{job.company}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-base px-4 py-2 font-medium bg-accent/10 text-accent border-accent/30">
                    {job.type}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-center space-x-3 p-4 bg-secondary/30 rounded-xl">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-semibold text-foreground">{job.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-secondary/30 rounded-xl">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                      <DollarSign className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Salary Range</p>
                      <p className="font-semibold text-foreground">{job.salary}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-secondary/30 rounded-xl">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Posted</p>
                      <p className="font-semibold text-foreground">{job.postedAt}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-8 border-t border-border/50">
                  <div className="flex flex-wrap gap-3">
                    {job.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 transition-colors px-3 py-1 text-sm font-medium">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center space-x-3">
                    <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary transition-colors">
                      <Heart className="h-4 w-4 mr-2" />
                      Save Job
                    </Button>
                    <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary transition-colors">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Job Description */}
            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-gray max-w-none">
                <p className="text-muted-foreground leading-relaxed">
                  {job.description}
                </p>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {job.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Responsibilities */}
            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
              <CardHeader>
                <CardTitle>Responsibilities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {job.responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
              <CardHeader>
                <CardTitle>Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {job.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Job Application CTA Section */}
            <Card className="border-2 border-primary/20 shadow-primary hover:shadow-glow bg-gradient-to-br from-primary/5 to-secondary/5 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/40 sticky top-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-primary" />
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="font-bold text-2xl mb-2">Ready to Apply?</h3>
                  <p className="text-lg text-muted-foreground mb-4">Join our team and make an impact</p>
                  <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    Application deadline: March 15, 2024
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Link to={`/apply/${job.id}`}>
                    <Button className="w-full h-14 text-lg font-semibold gradient-primary hover-glow transition-all duration-300">
                      <Send className="h-4 w-4 mr-2" />
                      Apply Now
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full h-12 text-base hover:bg-primary/10 hover:text-primary transition-colors">
                    <Heart className="h-4 w-4 mr-2" />
                    Save for Later
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Company Info Section */}
            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <Building className="h-5 w-5 mr-2" />
                  About TechCorp Inc.
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  TechCorp is a leading software company building innovative solutions for businesses worldwide. We're committed to creating products that make a real impact.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-2 border-b border-border/30">
                    <span className="text-muted-foreground font-medium">Company Size</span>
                    <span className="flex items-center font-semibold">
                      <Users className="h-4 w-4 mr-2" />
                      100–500 employees
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border/30">
                    <span className="text-muted-foreground font-medium">Industry</span>
                    <span className="font-semibold">Software Technology</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-muted-foreground font-medium">Website</span>
                    <a 
                      href="#" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-primary hover:underline font-semibold"
                    >
                      Visit
                      <ExternalLink className="h-4 w-4 ml-1" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Similar Jobs Section */}
            <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
              <CardHeader>
                <CardTitle>Similar Jobs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[1, 2, 3].map((index) => (
                  <div key={index} className="p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer border border-border/20">
                    <h4 className="font-semibold text-sm mb-2">Frontend React Developer</h4>
                    <p className="text-xs text-muted-foreground mb-2">StartupXYZ • Remote</p>
                    <p className="text-xs font-medium">$90k - $130k</p>
                  </div>
                ))}
                <Link to="/browse">
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    View More Jobs
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;