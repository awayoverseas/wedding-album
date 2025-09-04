import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { X, Trash2, Loader2 } from "lucide-react";
import type { Photo } from "@shared/schema";

interface PhotoModalProps {
  photo: Photo;
  onClose: () => void;
}

export default function PhotoModal({ photo, onClose }: PhotoModalProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest("DELETE", `/api/photos/${id}`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Foto eliminada",
        description: "La foto ha sido eliminada de la galería.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/photos"] });
      onClose();
    },
    onError: (error: any) => {
      toast({
        title: "Error al eliminar",
        description: error.message || "Por favor intenta de nuevo.",
        variant: "destructive",
      });
    },
  });

  const handleDelete = () => {
    deleteMutation.mutate(photo.id);
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto" data-testid="dialog-photo-modal">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle data-testid="text-modal-title">Detalles de la Foto</DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDeleteConfirm(!showDeleteConfirm)}
              disabled={deleteMutation.isPending}
              data-testid="button-delete-photo"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="space-y-4">
          <img 
            src={`/api/uploads/${photo.filename}`} 
            alt={photo.originalName}
            className="w-full h-auto rounded-lg"
            data-testid="img-modal-photo"
          />
          
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground" data-testid="text-modal-uploader">
              <strong>Subido por:</strong> {photo.uploaderName}
            </p>
            <p className="text-sm text-muted-foreground" data-testid="text-modal-filename">
              <strong>Nombre original:</strong> {photo.originalName}
            </p>
            <p className="text-sm text-muted-foreground" data-testid="text-modal-date">
              <strong>Fecha de subida:</strong> {new Date(photo.uploadedAt).toLocaleString()}
            </p>
          </div>

          {showDeleteConfirm && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg" data-testid="div-delete-confirm">
              <p className="text-sm text-red-700 mb-3">
                ¿Estás seguro de que quieres eliminar esta foto? Esta acción no se puede deshacer.
              </p>
              <div className="flex space-x-2">
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleDelete}
                  disabled={deleteMutation.isPending}
                  data-testid="button-confirm-delete"
                >
                  {deleteMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Eliminando...
                    </>
                  ) : (
                    "Sí, Eliminar"
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={deleteMutation.isPending}
                  data-testid="button-cancel-delete"
                >
                  Cancelar
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
