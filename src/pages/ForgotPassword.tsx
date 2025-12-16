import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const ForgotPassword = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Enter a valid email address");
      return;
    }
    setError(undefined);
    toast({ title: "Reset link sent", description: "Check your inbox for instructions." });
  };

  return (
    <div className="min-h-[calc(100vh-56px)] bg-gradient-to-br from-secondary to-muted flex items-center justify-center px-4">
      <Card className="w-full max-w-md border-primary/40 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Forgot Password</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center mb-6">
            Enter your email address and we'll send you a reset link.
          </p>
          <form className="space-y-5" onSubmit={onSubmit} noValidate>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="border-primary/40 focus-visible:ring-primary"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!error}
                aria-describedby="forgot-email-error"
              />
              {error && (
                <p id="forgot-email-error" className="text-sm text-destructive">{error}</p>
              )}
            </div>
            <Button type="submit" className="w-full border border-primary/60">Send reset link</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ForgotPassword;


