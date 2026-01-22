import Image from "next/image";
import { useState } from "react";
import Dropzone from "react-dropzone";

export const PhotoDropzone = ({
  photoUrl,
  onDrop,
}: {
  photoUrl: string;
  onDrop: (photo: File) => void;
}) => {
  const [preview, setPreview] = useState<string>(photoUrl);

  return (
    <Dropzone
      accept={{
        "image/*": [],
      }}
      maxFiles={1}
      onDrop={(acceptedFiles: File[]) => {
        const file = acceptedFiles[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        setPreview(url);
        onDrop(file);
      }}
    >
      {({ getRootProps, getInputProps, isDragActive }) => (
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg w-50 h-50 cursor-pointer overflow-hidden flex items-center justify-center
              ${isDragActive ? "border-primary bg-muted" : "border-border"}
            `}
        >
          <input {...getInputProps()} />
          {preview ? (
            <Image
              src={preview}
              alt="Profile"
              width={200}
              height={200}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="text-center text-sm px-2 text-muted-foreground">
              <Image
                src="/profile.png"
                alt="Placeholder"
                width={100}
                height={100}
                className="mx-auto mb-2 opacity-70"
              />
              {isDragActive
                ? "Drop image here"
                : "Drag & drop or click to upload"}
            </div>
          )}
        </div>
      )}
    </Dropzone>
  );
};
