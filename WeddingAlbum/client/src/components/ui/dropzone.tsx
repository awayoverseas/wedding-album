import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload } from "lucide-react";
import { cn } from "@/lib/utils";

interface DropzoneProps {
  onDrop: (acceptedFiles: File[]) => void;
  accept?: Record<string, string[]>;
  maxSize?: number;
  maxFiles?: number;
  disabled?: boolean;
  className?: string;
}

export function Dropzone({
  onDrop,
  accept = {
    'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
  },
  maxSize = 10 * 1024 * 1024, // 10MB
  maxFiles = 10,
  disabled = false,
  className,
  ...props
}: DropzoneProps) {
  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      onDrop(acceptedFiles);
    },
    [onDrop]
  );

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    isDragReject,
    fileRejections,
  } = useDropzone({
    onDrop: handleDrop,
    accept,
    maxSize,
    maxFiles,
    disabled,
    ...props,
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative cursor-pointer rounded-lg border-2 border-dashed p-8 text-center transition-colors duration-300",
        isDragActive && !isDragReject
          ? "border-primary bg-primary/5"
          : "border-border hover:border-primary",
        isDragReject && "border-red-500 bg-red-50",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
      data-testid="dropzone-container"
    >
      <input {...getInputProps()} data-testid="input-file-upload" />
      
      <div className="flex flex-col items-center space-y-4">
        <Upload 
          className={cn(
            "h-12 w-12",
            isDragActive && !isDragReject ? "text-primary" : "text-muted-foreground"
          )}
          data-testid="icon-upload"
        />
        
        <div className="space-y-2">
          <p className="text-lg font-medium" data-testid="text-upload-instruction">
            {isDragActive
              ? isDragReject
                ? "Invalid file type"
                : "Drop the files here"
              : "Drag and drop your photos here, or click to browse"}
          </p>
          
          <p className="text-sm text-muted-foreground" data-testid="text-file-restrictions">
            Supported formats: JPG, PNG, GIF, WebP (Max {Math.round(maxSize / 1024 / 1024)}MB each)
          </p>
        </div>
      </div>

      {fileRejections.length > 0 && (
        <div className="mt-4 space-y-1" data-testid="div-file-errors">
          {fileRejections.map(({ file, errors }) => (
            <p key={file.name} className="text-sm text-red-500">
              {file.name}: {errors.map(e => e.message).join(', ')}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
