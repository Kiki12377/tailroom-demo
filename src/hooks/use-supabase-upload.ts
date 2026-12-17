// TailRoom 演示版：本地文件预览存根（不上传到任何服务器）
import { useCallback, useMemo, useState } from 'react';
import { type FileError, useDropzone } from 'react-dropzone';

interface FileWithPreview extends File { preview?: string; errors: readonly FileError[] }
type UseSupabaseUploadOptions = {
  bucketName?: string; path?: string; allowedMimeTypes?: string[];
  maxFileSize?: number; maxFiles?: number; cacheControl?: number; upsert?: boolean;
  supabase?: unknown;
};
type UseSupabaseUploadReturn = ReturnType<typeof useSupabaseUpload>;

const useSupabaseUpload = (options: UseSupabaseUploadOptions = {}) => {
  const { allowedMimeTypes = [], maxFileSize = Number.POSITIVE_INFINITY, maxFiles = 1 } = options;
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [errors, setErrors] = useState<{ name: string; message: string }[]>([]);
  const [successes, setSuccesses] = useState<string[]>([]);
  const onDrop = useCallback((accepted: File[]) => {
    const withPreview = accepted.map(f => Object.assign(f, { preview: URL.createObjectURL(f), errors: [] as readonly FileError[] }));
    setFiles(withPreview); setSuccesses(withPreview.map(f => f.name)); setErrors([]);
  }, []);
  const dropzone = useDropzone({
    onDrop, maxFiles, maxSize: maxFileSize,
    accept: allowedMimeTypes.length ? Object.fromEntries(allowedMimeTypes.map(t => [t, []])) : undefined,
  });
  const isSuccess = useMemo(() => files.length > 0 && successes.length === files.length, [files, successes]);
  return { files, setFiles, loading: false, errors, successes, isSuccess, ...dropzone };
};

export { useSupabaseUpload, type UseSupabaseUploadOptions, type UseSupabaseUploadReturn };
