import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { 
  Building, 
  MapPin, 
  DollarSign, 
  Clock, 
  Tag,
  Plus,
  X,
  Eye,
  Send,
  Heart
} from "lucide-react";

const PostJob = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    type: "",
    experience: "",
    salaryMin: "",
    salaryMax: "",
    description: "",
    requirements: "",
    benefits: "",
    applyEmail: "",
    companyWebsite: "",
  });
  
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");
  const [isRemote, setIsRemote] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills(prev => [...prev, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(prev => prev.filter(skill => skill !== skillToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement job posting functionality
    console.log("Posting job:", { ...formData, skills, isRemote });
  };

  const suggestedSkills = [
    "React", "TypeScript", "JavaScript", "Next.js", "Node.js", 
    "GraphQL", "Redux", "HTML", "CSS", "Tailwind CSS",
    "Jest", "React Testing Library", "Git", "AWS", "Docker"
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Post a Job
            </h1>
            <p className="text-lg text-muted-foreground">
              Reach thousands of qualified developers
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building className="h-5 w-5 mr-2" />
                    Job Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Job Title *</Label>
                        <Input
                          id="title"
                          placeholder="e.g. Senior React Developer"
                          value={formData.title}
                          onChange={(e) => handleInputChange("title", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name *</Label>
                        <Input
                          id="company"
                          placeholder="Your company name"
                          value={formData.company}
                          onChange={(e) => handleInputChange("company", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    {/* Location & Type */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="location"
                            placeholder="e.g. San Francisco, CA"
                            value={formData.location}
                            onChange={(e) => handleInputChange("location", e.target.value)}
                            className="pl-10"
                            disabled={isRemote}
                          />
                        </div>
                        <div className="flex items-center space-x-2 mt-2">
                          <Checkbox 
                            id="remote" 
                            checked={isRemote}
                            onCheckedChange={(checked) => {
                              setIsRemote(checked as boolean);
                              if (checked) handleInputChange("location", "Remote");
                            }}
                          />
                          <Label htmlFor="remote" className="text-sm">Remote position</Label>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="type">Job Type *</Label>
                        <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="full-time">Full-time</SelectItem>
                            <SelectItem value="part-time">Part-time</SelectItem>
                            <SelectItem value="contract">Contract</SelectItem>
                            <SelectItem value="internship">Internship</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="experience">Experience Level</Label>
                        <Select value={formData.experience} onValueChange={(value) => handleInputChange("experience", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
                            <SelectItem value="mid">Mid Level (2-5 years)</SelectItem>
                            <SelectItem value="senior">Senior Level (5+ years)</SelectItem>
                            <SelectItem value="lead">Lead/Principal</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Salary */}
                    <div className="space-y-2">
                      <Label>Salary Range</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Min (e.g. 80000)"
                            value={formData.salaryMin}
                            onChange={(e) => handleInputChange("salaryMin", e.target.value)}
                            className="pl-10"
                          />
                        </div>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            placeholder="Max (e.g. 120000)"
                            value={formData.salaryMax}
                            onChange={(e) => handleInputChange("salaryMax", e.target.value)}
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="space-y-2">
                      <Label>Required Skills</Label>
                      <div className="flex gap-2 mb-2">
                        <Input
                          placeholder="Add a skill (e.g. React)"
                          value={newSkill}
                          onChange={(e) => setNewSkill(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                        />
                        <Button type="button" onClick={addSkill} size="icon" variant="outline">
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {skills.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {skills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="pr-1">
                              {skill}
                              <button
                                onClick={() => removeSkill(skill)}
                                className="ml-1 hover:text-destructive"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </Badge>
                          ))}
                        </div>
                      )}
                      
                      <div className="text-sm text-muted-foreground">
                        Suggested: 
                        <div className="flex flex-wrap gap-1 mt-1">
                          {suggestedSkills.filter(skill => !skills.includes(skill)).slice(0, 8).map((skill) => (
                            <button
                              key={skill}
                              onClick={() => {
                                setSkills(prev => [...prev, skill]);
                              }}
                              className="text-xs bg-secondary/50 hover:bg-secondary px-2 py-1 rounded transition-colors"
                            >
                              + {skill}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <Label htmlFor="description">Job Description *</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe the role, responsibilities, and what makes this opportunity exciting..."
                        value={formData.description}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                        rows={6}
                        required
                      />
                    </div>

                    {/* Requirements */}
                    <div className="space-y-2">
                      <Label htmlFor="requirements">Requirements</Label>
                      <Textarea
                        id="requirements"
                        placeholder="List the key requirements and qualifications..."
                        value={formData.requirements}
                        onChange={(e) => handleInputChange("requirements", e.target.value)}
                        rows={4}
                      />
                    </div>

                    {/* Benefits */}
                    <div className="space-y-2">
                      <Label htmlFor="benefits">Benefits & Perks</Label>
                      <Textarea
                        id="benefits"
                        placeholder="Describe the benefits, perks, and company culture..."
                        value={formData.benefits}
                        onChange={(e) => handleInputChange("benefits", e.target.value)}
                        rows={4}
                      />
                    </div>

                    {/* Contact Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="applyEmail">Application Email *</Label>
                        <Input
                          id="applyEmail"
                          type="email"
                          placeholder="careers@company.com"
                          value={formData.applyEmail}
                          onChange={(e) => handleInputChange("applyEmail", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="companyWebsite">Company Website</Label>
                        <Input
                          id="companyWebsite"
                          type="url"
                          placeholder="https://company.com"
                          value={formData.companyWebsite}
                          onChange={(e) => handleInputChange("companyWebsite", e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-6">
                      <Button 
                        type="button" 
                        variant="outline"
                        onClick={() => {
                          navigate('/preview', { 
                            state: { 
                              jobData: { ...formData, skills, isRemote } 
                            } 
                          });
                        }}
                        className="flex-1"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Preview Job
                      </Button>
                      <Button 
                        type="submit" 
                        className="flex-1 gradient-primary hover-glow"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Post Job
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Free Service Notice */}
              <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-gradient-card backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:shadow-primary">
                <CardHeader>
                  <CardTitle className="flex items-center text-primary">
                    <Heart className="h-5 w-5 mr-2" />
                    Free Job Posting
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <div className="text-3xl font-bold text-primary">Free</div>
                    <div className="text-sm text-muted-foreground">unlimited job postings</div>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-2" />
                      Unlimited job posts
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-2" />
                      Full job management
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-2" />
                      Application tracking
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-2" />
                      Company branding
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Tips */}
              <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
                <CardHeader>
                  <CardTitle className="flex items-center text-base">
                    <Tag className="h-4 w-4 mr-2" />
                    Tips for Success
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-medium mb-1">Be Specific</h4>
                    <p className="text-muted-foreground">Clearly define the role and required skills</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Show Benefits</h4>
                    <p className="text-muted-foreground">Highlight what makes your company great</p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-1">Fair Compensation</h4>
                    <p className="text-muted-foreground">Include salary range to attract quality candidates</p>
                  </div>
                </CardContent>
              </Card>

              {/* Stats */}
              <Card className="border border-border/60 shadow-card hover:shadow-elegant bg-card/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary/30 hover:bg-card/80">
                <CardHeader>
                  <CardTitle className="flex items-center text-base">
                    <Clock className="h-4 w-4 mr-2" />
                    Platform Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-center text-sm">
                  <div>
                    <div className="font-semibold text-lg">15,000+</div>
                    <div className="text-muted-foreground">Active developers</div>
                  </div>
                  <div>
                    <div className="font-semibold text-lg">2,500+</div>
                    <div className="text-muted-foreground">Jobs posted monthly</div>
                  </div>
                  <div>
                    <div className="font-semibold text-lg">85%</div>
                    <div className="text-muted-foreground">Jobs filled within 30 days</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostJob;