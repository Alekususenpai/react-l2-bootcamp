import { useState, useEffect } from "react";

type UseTextFileResult = {
  data: string | null;
  error: string | null;
  loading: boolean;
};

type UseTextFileOptions = {
  errorMessage?: string;
};

export function useTextFile(
  filePath: string,
  options: UseTextFileOptions = {}
): UseTextFileResult {
  const { errorMessage = "Failed to load file" } = options;

  const [data, setData] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!filePath) return;

    const loadFile = async () => {
      setError(null);
      setData(null);
      setLoading(true);

      try {
        const response = await fetch(filePath);

        if (!response.ok) {
          throw new Error(`Failed to load file: ${response.statusText}`);
        }

        const text = await response.text();

        // Check if we got HTML instead of markdown (common with dev servers)
        if (text.includes("<!DOCTYPE html>") || text.includes("<html")) {
          throw new Error(`File not found: ${filePath}`);
        }
        // Check if the response is empty
        if (!text.trim()) {
          throw new Error(`File is empty: ${filePath}`);
        }

        setData(text);
      } catch (err) {
        setError(err instanceof Error ? err.message : errorMessage);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    loadFile();
  }, [filePath]);

  return { data, error, loading };
}
