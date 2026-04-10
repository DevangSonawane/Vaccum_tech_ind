import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { Cog, Mail, Lock, Eye, EyeOff, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { theme, setTheme } = useTheme();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const effectiveEmail = email.trim() || 'rajesh@vdtindia.com';
            const effectivePassword = password || 'password';
            const success = await login(effectiveEmail, effectivePassword);
            if (success) {
                toast.success('Welcome back!');
                navigate('/dashboard');
            }
            else {
                toast.error('Invalid email or password');
            }
        }
        catch (error) {
            toast.error('An error occurred. Please try again.');
        }
        finally {
            setIsLoading(false);
        }
    };
    return (<div className="min-h-screen bg-app flex">
      {/* Left Side - Brand Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-navy-500 via-navy-600 to-navy-700 items-center justify-center relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl"/>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl"/>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-teal-400/20 rounded-full"/>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-teal-400/10 rounded-full"/>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-12">
          <div className="w-24 h-24 bg-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <Cog className="w-14 h-14 text-white"/>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            VDT India
          </h1>
          <p className="text-xl text-teal-100 mb-6">
            Vacuum Drying Technology
          </p>
          <p className="text-navy-200 max-w-md mx-auto leading-relaxed">
            Professional service management system for field technicians, 
            client management, and work order tracking.
          </p>
          
          {/* Feature List */}
          <div className="mt-12 grid grid-cols-2 gap-4 text-left max-w-md mx-auto">
            <div className="flex items-center gap-3 text-white/90">
              <div className="w-2 h-2 bg-teal-400 rounded-full"/>
              <span className="text-sm">Job Management</span>
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <div className="w-2 h-2 bg-teal-400 rounded-full"/>
              <span className="text-sm">Technician Tracking</span>
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <div className="w-2 h-2 bg-teal-400 rounded-full"/>
              <span className="text-sm">Service Reports</span>
            </div>
            <div className="flex items-center gap-3 text-white/90">
              <div className="w-2 h-2 bg-teal-400 rounded-full"/>
              <span className="text-sm">AMC Contracts</span>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-navy-300 text-sm">
            Built by Asynk for Vacuum Drying Technology India LLP
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="relative w-full lg:w-1/2 flex items-center justify-center bg-background/60 supports-[backdrop-filter]:bg-background/40 backdrop-blur p-6">
        <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme" className="absolute top-4 right-4 relative">
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"/>
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"/>
        </Button>
        <Card className="w-full max-w-md shadow-xl border-border/60 bg-card/70 supports-[backdrop-filter]:bg-card/60 backdrop-blur">
          <CardContent className="p-8">
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4 lg:hidden">
                <Cog className="w-9 h-9 text-white"/>
              </div>
              <h2 className="text-2xl font-bold text-foreground">Welcome Back</h2>
              <p className="text-muted-foreground mt-1">Internal Service Portal</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-foreground/80">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"/>
                  <Input id="email" type="email" placeholder="Email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-11 h-12 bg-background/80 border-border focus:bg-background focus:border-teal-500 focus:ring-teal-500"/>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-foreground/80">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"/>
                  <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="Password (optional)" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-11 pr-11 h-12 bg-background/80 border-border focus:bg-background focus:border-teal-500 focus:ring-teal-500"/>
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPassword ? <EyeOff className="w-5 h-5"/> : <Eye className="w-5 h-5"/>}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" checked={rememberMe} onCheckedChange={(checked) => setRememberMe(checked)}/>
                  <Label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
                    Remember Me
                  </Label>
                </div>
                <button type="button" className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                  Forgot Password?
                </button>
              </div>

              <Button type="submit" disabled={isLoading} className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl transition-colors">
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>);
}
