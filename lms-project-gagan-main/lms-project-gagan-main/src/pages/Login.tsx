import { useState } from "react";
import { BookOpen, ShieldCheck, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export type UserRole = "admin" | "student";

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

const credentials: Record<UserRole, { username: string; password: string }> = {
  admin: { username: "admin", password: "admin123" },
  student: { username: "student", password: "student123" },
};

const Login = ({ onLogin }: LoginProps) => {
  const [role, setRole] = useState<UserRole | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) return;
    const cred = credentials[role];
    if (username.trim() === cred.username && password === cred.password) {
      localStorage.setItem("library_logged_in", "true");
      localStorage.setItem("library_role", role);
      onLogin(role);
    } else {
      toast({
        title: "Login Failed",
        description: `Invalid credentials. Try ${cred.username} / ${cred.password}`,
        variant: "destructive",
      });
    }
  };

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <Card className="w-full max-w-md shadow-xl border-border">
          <CardHeader className="text-center space-y-3 pb-2">
            <div className="mx-auto w-14 h-14 rounded-xl bg-primary flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">Library Management</CardTitle>
            <CardDescription className="text-muted-foreground">Select your role to continue</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full h-16 text-left justify-start gap-4 border-border hover:bg-secondary"
              onClick={() => setRole("admin")}
            >
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Admin Login</p>
                <p className="text-xs text-muted-foreground">Full access to manage library</p>
              </div>
            </Button>
            <Button
              variant="outline"
              className="w-full h-16 text-left justify-start gap-4 border-border hover:bg-secondary"
              onClick={() => setRole("student")}
            >
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Student Login</p>
                <p className="text-xs text-muted-foreground">View books and check status</p>
              </div>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isAdmin = role === "admin";

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md shadow-xl border-border">
        <CardHeader className="text-center space-y-3 pb-2">
          <div className={`mx-auto w-14 h-14 rounded-xl flex items-center justify-center ${isAdmin ? "bg-primary" : "bg-accent"}`}>
            {isAdmin ? <ShieldCheck className="w-7 h-7 text-primary-foreground" /> : <GraduationCap className="w-7 h-7 text-primary-foreground" />}
          </div>
          <CardTitle className="text-2xl font-bold text-foreground">
            {isAdmin ? "Admin Login" : "Student Login"}
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            {isAdmin ? "Sign in to manage library" : "Sign in to view books"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input id="username" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit" className="w-full">Sign In</Button>
            <p className="text-xs text-center text-muted-foreground">
              Demo: {credentials[role].username} / {credentials[role].password}
            </p>
            <Button type="button" variant="ghost" className="w-full text-sm" onClick={() => { setRole(null); setUsername(""); setPassword(""); }}>
              ← Back to role selection
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
