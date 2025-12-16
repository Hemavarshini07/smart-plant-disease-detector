import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

// Recommended model and dataset metadata (for docs / UI reference)
export const MODEL_INFO = {
  name: "MobileNetV2 (transfer learning)",
  description:
    "Lightweight CNN suitable for mobile/edge. Input 224x224, fine-tune last blocks, use softmax for multi-class classification.",
  recommendedExports: ["TFLite", "ONNX", "TorchScript"],
  notes: "Use class weights or focal loss if dataset is imbalanced; prefer EfficientNet-Lite if higher accuracy/efficiency is needed.",
};

export const DATASET_INFO = {
  primarySource: "Your collected leaf images (folder-per-class)",
  publicDatasets: ["PlantVillage (recommended) — supplement with your domain images"],
  structure: "Folder-per-class for classification. Use COCO/VOC for detection tasks.",
  splits: "Recommended split 70% train / 15% val / 15% test",
  preprocessing: "Resize to 224x224, normalize per ImageNet stats, augment (flip, rotate, color jitter)",
};

const Login = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const nextErrors: { email?: string; password?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      nextErrors.email = "Enter a valid email address";
    }
    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    toast({ title: "Signed in", description: "Welcome back!" });
  };

  return (
    <div className="min-h-[calc(100vh-56px)] bg-gradient-to-br from-secondary to-muted flex items-center justify-center px-4">
      <Card className="w-full max-w-md border-primary/40 shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl text-center">Login</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center mb-6">
            Sign in to access your dashboard.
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
                aria-invalid={!!errors.email}
                aria-describedby="email-error"
              />
              {errors.email && (
                <p id="email-error" className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link to="/forgot-password" className="text-sm underline underline-offset-4">Forgot password?</Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                className="border-primary/40 focus-visible:ring-primary"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!errors.password}
                aria-describedby="password-error"
              />
              {errors.password && (
                <p id="password-error" className="text-sm text-destructive">{errors.password}</p>
              )}
            </div>
            <Button type="submit" className="w-full border border-primary/60">
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;


