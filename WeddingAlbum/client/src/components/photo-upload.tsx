import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Dropzone } from "@/components/ui/dropzone";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Loader2, CheckCircle } from "lucide-react";

export default function PhotoUpload() {
  const [uploaderName, setUploaderName] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await apiRequest("POST", "/api/photos", formData);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "¡Fotos subidas exitosamente!",
        description: `${data.photos?.length || 0} foto(s) han sido añadidas a la galería.`,
      });
      setSelectedFiles([]);
      setUploaderName("");
      setUploadProgress(0);
      queryClient.invalidateQueries({ queryKey: ["/api/photos"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error al subir",
        description: error.message || "Por favor intenta de nuevo.",
        variant: "destructive",
      });
      setUploadProgress(0);
    },
  });

  const handleFileDrop = (files: File[]) => {
    setSelectedFiles(prev => [...prev, ...files]);
    
    // Auto-upload immediately (name is optional)
    const formData = new FormData();
    files.forEach(file => {
      formData.append("photos", file);
    });
    formData.append("uploaderName", uploaderName.trim() || "Anonymous Guest");
    
    setUploadProgress(0);
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);
    
    uploadMutation.mutate(formData);
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleUpload = () => {
    if (!uploaderName.trim()) {
      toast({
        title: "Name required",
        description: "Please enter your name before uploading photos.",
        variant: "destructive",
      });
      return;
    }

    if (selectedFiles.length === 0) {
      toast({
        title: "No files selected",
        description: "Please select at least one photo to upload.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    selectedFiles.forEach(file => {
      formData.append("photos", file);
    });
    formData.append("uploaderName", uploaderName.trim());

    // Simulate upload progress
    setUploadProgress(0);
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    uploadMutation.mutate(formData);
  };

  return (
    <section className="mb-16" data-testid="section-photo-upload">
      <div className="text-center mb-8">
        <h3 className="font-serif text-3xl md:text-4xl font-bold text-pink-300 mb-4" data-testid="text-share-memories">
          Comparte Tus Recuerdos
        </h3>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-upload-description">
          Ayúdanos a capturar cada momento mágico subiendo tus fotos de nuestro día especial.
          ¡Solo arrastra tus fotos y se subirán automáticamente!
        </p>
      </div>
      
      <div className="bg-white rounded-lg shadow-lg p-8 upload-zone border border-border">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="uploader-name" data-testid="label-uploader-name">Tu Nombre (Opcional)</Label>
            <Input
              id="uploader-name"
              type="text"
              placeholder="Ingresa tu nombre (opcional)"
              value={uploaderName}
              onChange={(e) => setUploaderName(e.target.value)}
              disabled={uploadMutation.isPending}
              data-testid="input-uploader-name"
            />
          </div>

          <Dropzone
            onDrop={handleFileDrop}
            disabled={uploadMutation.isPending}
            className="upload-zone"
          />

          {selectedFiles.length > 0 && (
            <div className="space-y-2" data-testid="div-selected-files">
              <h4 className="font-medium">Archivos Seleccionados ({selectedFiles.length})</h4>
              <div className="grid gap-2">
                {selectedFiles.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-secondary rounded" data-testid={`div-file-${index}`}>
                    <span className="text-sm truncate flex-1" data-testid={`text-filename-${index}`}>{file.name}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(index)}
                      disabled={uploadMutation.isPending}
                      data-testid={`button-remove-file-${index}`}
                    >
                      Quitar
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {uploadMutation.isPending && (
            <div className="space-y-2" data-testid="div-upload-progress">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Subiendo fotos...</span>
                <span className="text-sm text-muted-foreground">{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="w-full" />
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
