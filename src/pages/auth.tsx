import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, CheckCircle } from "lucide-react";
import axios from 'axios';

const Auth = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8000/login', {
        email, password
      }, {
        withCredentials: true
      });
      console.log(response.data);
      localStorage.setItem("token", response.data.token);
      navigate('/');
    } catch (error) {
      setError("Login failed. Please check your credentials.");
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError('');
    try {
      const response = await axios.post('http://localhost:8000/signup', {
        name, password, email
      }, {
        withCredentials: true
      });
      console.log(response.data);
      localStorage.setItem("token", response.data.token);
      navigate('/');
    } catch (error) {
      setError("Signup failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-hero py-20 px-4">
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

      <div className="relative z-10 max-w-md mx-auto">
    
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-bold text-transparent bg-gradient-primary bg-clip-text hover:scale-105 transition-transform duration-300 inline-block">
            Smart Attendance
          </Link>
          <p className="text-muted-foreground mt-2 text-lg">Welcome back to the community</p>
        </div>

      
        <Card className="bg-gradient-card backdrop-blur-sm border-border/50 shadow-card">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-2xl font-bold text-foreground">
              Welcome <span className="text-transparent bg-gradient-primary bg-clip-text"></span>
            </CardTitle>
            <CardDescription className="text-muted-foreground text-base max-w-sm mx-auto">
              Sign in to your account or create a new one to get started
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-card/50 backdrop-blur-sm">
                <TabsTrigger value="login" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
                  Sign In
                </TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
                  Sign Up
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-6">
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="login-email" className="text-foreground font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4 text-primary" />
                      Email Address
                    </Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary/50 focus:bg-card/70 transition-all duration-300"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-foreground font-medium flex items-center gap-2">
                      <Lock className="w-4 h-4 text-primary" />
                      Password
                    </Label>
                    <Input
                      id="login-password"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary/50 focus:bg-card/70 transition-all duration-300"
                      required
                    />
                  </div>

                  <div className="flex items-center justify-center">
                    <div className="text-sm">
                      <a href="#" className="text-primary hover:text-primary/80 transition-colors">
                        Forgot password?
                      </a>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    variant="hero"
                    className="w-full group"
                  >
                    <CheckCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    Sign In
                  </Button>
                </form>

                {error && (
                  <div className="text-destructive text-sm font-medium text-center bg-destructive/10 p-3 rounded-lg border border-destructive/20">
                    {error}
                  </div>
                )}
              </TabsContent>

              
              <TabsContent value="signup" className="space-y-6">
                <form onSubmit={handleSignup} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="signup-name" className="text-foreground font-medium flex items-center gap-2">
                      <User className="w-4 h-4 text-primary" />
                      Full Name
                    </Label>
                    <Input
                      id="signup-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary/50 focus:bg-card/70 transition-all duration-300"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-email" className="text-foreground font-medium flex items-center gap-2">
                      <Mail className="w-4 h-4 text-primary" />
                      Email Address
                    </Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary/50 focus:bg-card/70 transition-all duration-300"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-password" className="text-foreground font-medium flex items-center gap-2">
                      <Lock className="w-4 h-4 text-primary" />
                      Password
                    </Label>
                    <Input
                      id="signup-password"
                      type="password"
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary/50 focus:bg-card/70 transition-all duration-300"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-confirm" className="text-foreground font-medium flex items-center gap-2">
                      <Lock className="w-4 h-4 text-primary" />
                      Confirm Password
                    </Label>
                    <Input
                      id="signup-confirm"
                      type="password"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="bg-card/50 border-border/50 backdrop-blur-sm focus:border-primary/50 focus:bg-card/70 transition-all duration-300"
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    variant="hero"
                    className="w-full group"

                  >
                    <CheckCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    Create Account
                  </Button>
                </form>

                {error && (
                  <div className="text-destructive text-sm font-medium text-center bg-destructive/10 p-3 rounded-lg border border-destructive/20">
                    {error}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

       
        <p className="text-center text-sm text-muted-foreground mt-6">
          By signing up, you agree to our{" "}
          <a href="#" className="text-primary hover:text-primary/80 transition-colors">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-primary hover:text-primary/80 transition-colors">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default Auth;