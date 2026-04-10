import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Mail, Lock, Eye, EyeOff, Sun, Moon, Layers } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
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
    return (<div className="min-h-screen bg-app relative flex items-center justify-center p-4">
      {/* Ambient glow blobs behind the card */}
      <div className="absolute w-96 h-96 rounded-full bg-primary/20 blur-3xl -top-20 -left-20 pointer-events-none" />
      <div className="absolute w-80 h-80 rounded-full bg-teal-400/15 blur-3xl -bottom-10 -right-10 pointer-events-none" />

      <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme" className="glass-button rounded-xl absolute top-4 right-4">
        <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      </Button>

      {/* Login card */}
      <div className={cn("glass-popover glass-specular glass-entrance", "w-full max-w-sm rounded-3xl p-8", "shadow-[0_32px_80px_rgb(0,0,0,0.16),0_8px_24px_rgb(0,0,0,0.08)]", "animate-in fade-in-0 zoom-in-95 duration-300")}>
        {/* Logo */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-teal-400 flex items-center justify-center mb-6 shadow-[0_8px_24px_hsl(205,80%,70%,0.35)] ring-1 ring-white/25">
          <Layers className="w-8 h-8 text-white glass-float" />
        </div>

        <h1 className="text-2xl font-bold tracking-tight mb-1">Welcome back</h1>
        <p className="text-sm text-muted-foreground mb-6">Sign in to VDT India CRM</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-foreground/80">
              Email Address
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input id="email" type="email" placeholder="Email (optional)" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 pl-11" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium text-foreground/80">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="Password (optional)" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 pl-11 pr-11" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox id="remember" checked={rememberMe} onCheckedChange={(checked) => setRememberMe(checked)} />
              <Label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
                Remember Me
              </Label>
            </div>
            <button type="button" className="text-sm text-teal-600 hover:text-teal-700 font-medium">
              Forgot Password?
            </button>
          </div>

          <Button type="submit" disabled={isLoading} className="w-full h-10 mt-2" size="lg">
            {isLoading ? 'Signing In...' : 'Sign In'}
          </Button>
        </form>
      </div>
    </div>);
}
