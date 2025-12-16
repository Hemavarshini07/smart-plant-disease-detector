import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Camera, X, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { DetectionResult } from "@/types/detection";
import { analyzePlantImage, analyzePlantImageFallback } from "@/services/plantAnalysis";

interface ImageUploadProps {
  onImageAnalyzed: (result: DetectionResult) => void;
  onBack: () => void;
}

export const ImageUpload = ({ onImageAnalyzed, onBack }: ImageUploadProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isLoadingCamera, setIsLoadingCamera] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  const startCamera = async () => {
    setIsLoadingCamera(true);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Camera not supported on this device/browser");
      }
      
      // Request camera access with simpler constraints
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });
      
      console.log("Camera stream obtained:", stream);
      mediaStreamRef.current = stream;
      
      if (videoRef.current) {
        console.log("Setting video source...");
        videoRef.current.srcObject = stream;
        
        // Add event listeners to debug
        videoRef.current.onloadedmetadata = () => {
          console.log("Video metadata loaded");
          videoRef.current?.play().catch(console.error);
        };
        
        videoRef.current.oncanplay = () => {
          console.log("Video can play");
          setIsCameraActive(true);
          setIsLoadingCamera(false);
        };
        
        videoRef.current.onerror = (e) => {
          console.error("Video error:", e);
          setIsLoadingCamera(false);
        };
      }
      
    } catch (err) {
      console.error("Camera error:", err);
      setIsLoadingCamera(false);
      toast({
        title: "Unable to access camera",
        description:
          "Please grant camera permission or try a different device/browser.",
        variant: "destructive",
      });
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    if (!video) return;
    const width = video.videoWidth;
    const height = video.videoHeight;
    if (!width || !height) return;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, width, height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    setSelectedImage(dataUrl);
    stopCamera();
  };

  useEffect(() => {
    return () => {
      // cleanup on unmount
      stopCamera();
    };
  }, []);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);

    try {
      // Show loading toast
      toast({
        title: "Analyzing plant image...",
        description: "AI is examining your plant for diseases",
      });

      // Check if OpenAI API key is available
      const hasApiKey = import.meta.env.VITE_OPENAI_API_KEY && 
                       import.meta.env.VITE_OPENAI_API_KEY !== 'your_openai_api_key_here';

      let result: DetectionResult;

      if (hasApiKey) {
        // Use OpenAI API for analysis
        console.log("Using OpenAI API for plant analysis");
        result = await analyzePlantImage(selectedImage);
      } else {
        // Fallback to basic analysis
        console.log("OpenAI API key not configured, using fallback analysis");
        toast({
          title: "Using basic analysis",
          description: "Configure OpenAI API key for advanced AI diagnosis",
          variant: "default",
        });
        result = await analyzePlantImageFallback(selectedImage);
      }

      onImageAnalyzed(result);

    } catch (error) {
      console.error("Analysis error:", error);
      
      // Fallback to basic analysis if API fails
      try {
        const fallbackResult = await analyzePlantImageFallback(selectedImage);
        onImageAnalyzed(fallbackResult);
        
        toast({
          title: "Analysis completed",
          description: "Used basic analysis due to API error",
          variant: "default",
        });
      } catch (fallbackError) {
        onImageAnalyzed({
          success: false,
          error: "Unable to analyze image. Please try a different photo.",
          type: "invalid_image",
        });
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary to-muted p-4">
      <div className="max-w-2xl mx-auto pt-8">
        <div className="mb-6">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            ← Back to Home
          </Button>
          <h1 className="text-3xl font-bold text-center mb-2">Upload Plant Image</h1>
          <p className="text-muted-foreground text-center">
            Take or upload a clear photo of a plant leaf for disease detection
          </p>
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-6">
            {!selectedImage ? (
              isCameraActive || isLoadingCamera ? (
                <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden bg-black">
                    <video
                      ref={videoRef}
                      className="w-full h-80 object-cover"
                      playsInline
                      muted
                      autoPlay
                      controls={false}
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-64 h-48 border-2 border-white border-dashed rounded-lg opacity-50"></div>
                    </div>
                    {isLoadingCamera && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                        <div className="text-white text-center">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
                          <p>Starting camera...</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-4 justify-center">
                    <Button 
                      variant="hero" 
                      onClick={capturePhoto}
                      disabled={isLoadingCamera}
                    >
                      <Camera className="mr-2 h-4 w-4" />
                      Capture
                    </Button>
                    <Button variant="destructive" onClick={stopCamera}>
                      <X className="mr-2 h-4 w-4" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div 
                    className="border-2 border-dashed border-primary/30 rounded-lg p-12 mb-4 hover:border-primary/50 transition-colors cursor-pointer"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="h-16 w-16 text-primary/60 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Upload Leaf Image</h3>
                    <p className="text-muted-foreground mb-4">
                      Click to browse or drag and drop your image here
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Supports JPG, PNG, WEBP up to 10MB
                    </p>
                  </div>
                  
                  <div className="flex gap-4 justify-center">
                    <Button variant="upload" onClick={() => fileInputRef.current?.click()}>
                      <Upload className="mr-2 h-4 w-4" />
                      Browse Files
                    </Button>
                    <Button variant="outline" onClick={startCamera}>
                      <Camera className="mr-2 h-4 w-4" />
                      Take Photo
                    </Button>
                  </div>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    capture
                    onChange={handleImageSelect}
                    className="hidden"
                  />
                </div>
              )
            ) : (
              <div className="space-y-4">
                <div className="relative">
                  <img 
                    src={selectedImage} 
                    alt="Selected plant leaf" 
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={clearImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="text-center space-y-4">
                  <div className="flex items-center justify-center gap-2 text-success">
                    <CheckCircle className="h-5 w-5" />
                    <span>Image uploaded successfully</span>
                  </div>
                  
                  <Button 
                    variant="hero" 
                    size="lg" 
                    onClick={analyzeImage}
                    disabled={isAnalyzing}
                    className="w-full"
                  >
                    {isAnalyzing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Analyzing Plant...
                      </>
                    ) : (
                      <>
                        <Camera className="mr-2 h-4 w-4" />
                        Analyze for Diseases
                      </>
                    )}
                  </Button>
                  
                  <p className="text-sm text-muted-foreground">
                    Our AI will analyze your plant image and provide detailed results
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tips Section */}
        <Card className="mt-6 bg-muted/50">
          <CardContent className="p-4">
            <h4 className="font-semibold mb-2 flex items-center">
              <AlertCircle className="h-4 w-4 mr-2 text-warning" />
              Tips for Best Results
            </h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Use clear, well-lit photos of plant leaves</li>
              <li>• Ensure the leaf fills most of the frame</li>
              <li>• Avoid blurry or dark images</li>
              <li>• Human photos will be rejected automatically</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};