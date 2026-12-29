"use client"

import { ImagePlus } from "lucide-react"
import { useEffect, useState } from "react"
import { useDropzone } from "react-dropzone"

// Preview only: nothing is uploaded yet
export function ImageDropzone() {
  const [file, setFile] = useState<File>()
  const [preview, setPreview] = useState<string>()
  const { getRootProps, getInputProps } = useDropzone({
    accept: { "image/*": [] },
    multiple: false,
    onDrop: ([accepted]) => accepted && setFile(accepted),
  })

  useEffect(() => {
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    // TODO: upload `file` to cloud storage and set the form's `image` URL
    return () => URL.revokeObjectURL(url)
  }, [file])

  return (
    <div
      {...getRootProps()}
      className="flex h-28 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg border border-dashed text-sm text-muted-foreground"
    >
      <input {...getInputProps()} />
      {preview ? (
        <img
          src={preview}
          alt="Selected preview"
          className="h-full w-full object-cover"
        />
      ) : (
        <>
          <ImagePlus className="size-5" /> Drop or choose a photo
        </>
      )}
    </div>
  )
}
