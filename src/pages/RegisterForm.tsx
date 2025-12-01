import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import {  User, Building2, Mail, FileText, CheckCircle,Upload,X } from "lucide-react";
import { useState } from "react";
import axios from 'axios'
import Navbar from "@/components/Navbar";
const AttendanceForm = () => {

const [selectedFile, setSelectedFile] = useState<File | null>(null);
const[res,setRes]=useState('')
const [formState, setFormState] = useState({
  Rollno: "",
  fullName: "",
  email: "",
  department: "",
  timeIn: "",
  timeOut: "",
  status: "",
  notes: "",
});

const handleInputChange = (field: string, value: string) => {
  setFormState(prev => ({ ...prev, [field]: value }));
};

const removeFile = () => {
  setSelectedFile(null);
  const fileInput = document.getElementById('file-upload') as HTMLInputElement;
  if (fileInput) {
    fileInput.value = '';
  }
};

 const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!formState.fullName || !formState.Rollno || !selectedFile) {
    setRes("Please fill in all required fields and select a photo.");
    return;
  }

  const form = new FormData();
  form.append("name", formState.fullName);
  form.append("roll_no", formState.Rollno);
  form.append("photo", selectedFile);
  form.append('email',formState.email)
  form.append('department',formState.department)
    
    try {
    const response = await axios.post("http://127.0.0.1:8000/register", form, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    setRes(response.data.message); 
  } catch (error) {
    if (axios.isAxiosError(error)) {
      setRes(error.response?.data?.detail || "Error occurred.");
    } else {
      setRes("Unknown error occurred.");
    }
  }
};

  return (
    <div className="min-h-screen bg-gradient-hero py-20 px-4">
        <Navbar/>
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-transparent" />
        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <Card className="bg-gradient-card backdrop-blur-sm border-border/50 shadow-card">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-3xl font-bold text-foreground">
              Attendance <span className="text-transparent bg-gradient-primary bg-clip-text">Registration</span>
            </CardTitle>
            <CardDescription className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Submit your attendance information with our smart tracking system
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Employee Information Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  User Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="Rollno" className="text-foreground font-medium">
                      User ID
                    </Label>
                    <Input
                      id="Rollno"
                      placeholder="Enter employee ID"
                      value={formState.Rollno}
                      onChange={(e) => handleInputChange("Rollno", e.target.value)}
                      className="bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary/50 focus:bg-card/70 transition-all duration-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-foreground font-medium">
                      Full Name
                    </Label>
                    <Input
                      id="fullName"
                      placeholder="Enter full name"
                      value={formState.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      className="bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary/50 focus:bg-card/70 transition-all duration-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter email address"
                      value={formState.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary/50 focus:bg-card/70 transition-all duration-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department" className="text-foreground font-medium flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      Department
                    </Label>
                    <Select value={formState.department} onValueChange={(value) => handleInputChange("department", value)}>
                      <SelectTrigger className="bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary/50 focus:bg-card/70 transition-all duration-300">
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent className="bg-card/95 backdrop-blur-sm border-border/50">
                        <SelectItem value="engineering">Engineering</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="sales">Sales</SelectItem>
                        <SelectItem value="hr">Human Resources</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="operations">Operations</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              

              <div className="space-y-3">
                <Label htmlFor="file-upload" className="text-foreground font-medium flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Image
                </Label>
                
                {!selectedFile ? (
                  <div className="relative">
                    <input
                      id="file-upload"
                      type="file"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="bg-card/50 border border-dashed border-border/50 backdrop-blur-sm rounded-lg p-4 text-center hover:border-primary/50 hover:bg-card/70 transition-all duration-300 cursor-pointer">
                      <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                      <p className="text-foreground text-sm font-medium mb-1">Click to upload</p>
                      <p className="text-muted-foreground text-xs">PDF, DOC, JPG, PNG (Max 10MB)</p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-card/50 border border-border/50 backdrop-blur-sm rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-foreground text-sm font-medium">{selectedFile.name}</p>
                        <p className="text-muted-foreground text-xs">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={removeFile}
                      className="text-muted-foreground hover:text-destructive h-6 w-6 p-0"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                )}
              </div>


              {/* Submit Button */}
             {/* Submit Button */}
<div className="flex flex-col items-center pt-6">
  <Button 
    type="submit" 
    variant="hero" 
    size="xl" 
    className="min-w-[200px] group"
  >
    <CheckCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
    Register
  </Button>

  {/* Response Message */}
  {res && (
    <div
      className={`mt-4 text-sm font-medium ${
        res.toLowerCase().includes("success") ? "text-green-600" : "text-red-600"
      }`}
    >
      {res}
    </div>
  )}
</div>

            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AttendanceForm;