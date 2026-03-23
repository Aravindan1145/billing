import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppStore } from '@/lib/store';
import { toast } from 'sonner';
import { Building2, Lock, Mail, ArrowRight } from 'lucide-react';

interface LoginFormProps {
  role: 'admin' | 'user';
}

export function LoginForm({ role }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAppStore((state) => state.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const success = login(email, password, role);

    if (success) {
      toast.success('Login successful!');
      navigate(role === 'admin' ? '/admin' : '/dashboard');
    } else {
      toast.error('Invalid credentials. Try demo@example.com / demo123');
    }

    setIsLoading(false);
  };

  const demoCredentials = role === 'admin' 
    ? { email: 'admin@billwise.com', password: 'demo123' }
    : { email: 'demo@example.com', password: 'demo123' };

  const fillDemo = () => {
    setEmail(demoCredentials.email);
    setPassword(demoCredentials.password);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-primary-foreground rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-12 text-primary-foreground">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-primary-foreground/20 rounded-xl flex items-center justify-center">
              <Building2 className="w-7 h-7" />
            </div>
            <span className="text-2xl font-bold">BillWise</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">
            {role === 'admin' ? 'Admin Portal' : 'Business Portal'}
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-md">
            Streamline your billing, invoicing, and analytics with our comprehensive 
            GST-compliant solution for small-scale industries.
          </p>
          <div className="mt-12 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center text-sm font-semibold">✓</div>
              <span>Automated GST Calculations</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center text-sm font-semibold">✓</div>
              <span>Professional Invoice Generation</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center text-sm font-semibold">✓</div>
              <span>Real-time Analytics Dashboard</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md animate-fade-in">
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">BillWise</span>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {role === 'admin' ? 'Admin Login' : 'Welcome Back'}
            </h2>
            <p className="text-muted-foreground">
              {role === 'admin' 
                ? 'Access the admin dashboard to manage users and analytics'
                : 'Sign in to manage your invoices and business'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-12"
                  required
                />
              </div>
            </div>

            <Button type="submit" variant="hero" size="xl" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Sign In
                  <ArrowRight className="w-5 h-5" />
                </span>
              )}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-muted/50 rounded-xl border border-border">
            <p className="text-sm text-muted-foreground mb-2">Demo credentials:</p>
            <p className="text-sm font-mono text-foreground">{demoCredentials.email}</p>
            <p className="text-sm font-mono text-foreground">Password: demo123</p>
            <Button 
              variant="ghost" 
              size="sm" 
              className="mt-2 text-primary"
              onClick={fillDemo}
            >
              Fill demo credentials
            </Button>
          </div>

          <div className="mt-6 text-center space-y-2">
            {role === 'user' && (
              <p className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <a href="/register" className="text-primary font-medium hover:underline">Create Account</a>
              </p>
            )}
            <p className="text-sm text-muted-foreground">
              {role === 'admin' ? (
                <a href="/login" className="text-primary hover:underline">User Login →</a>
              ) : (
                <a href="/admin/login" className="text-primary hover:underline">Admin Login →</a>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
