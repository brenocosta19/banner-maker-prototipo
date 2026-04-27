"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { createClient } from "@/libs/supabase/client";
import type { BannerData } from "@/types/banner";

export function useBanner() {
  const supabase = createClient();

  const [banner, setBanner] = useState<BannerData | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);

  // Cleanup
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  // ================= RETRY =================
  async function retryOperation<T>(
    operation: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error: any) {
        if (
          error?.message?.includes("Lock broken") ||
          error?.name === "AbortError"
        ) {
          console.log(`Tentativa ${attempt}/${maxRetries} após erro de lock...`);
          if (attempt === maxRetries) throw error;
          await new Promise((resolve) => setTimeout(resolve, delay * attempt));
        } else {
          throw error;
        }
      }
    }
    throw new Error("Todas as tentativas falharam");
  }

  // ================= PERSIST =================
  const persistBanner = useCallback(async (data: BannerData): Promise<string | null> => {
    if (!mountedRef.current) return null;

    setSaving(true);
    setError(null);

    try {
      const result = await retryOperation(async () => {
        if (data.id) {
          const { data: updated, error: err } = await supabase
            .from("banners")
            .update({
              ...data,
              updated_at: new Date().toISOString(),
            })
            .eq("id", data.id)
            .select("*")
            .single();

          if (err) throw err;
          return updated;
        } else {
          const { data: inserted, error: err } = await supabase
            .from("banners")
            .upsert(data, {
              onConflict: "grupo_id",
              ignoreDuplicates: false,
            })
            .select("*")
            .single();

          if (err) throw err;
          return inserted;
        }
      });

      if (mountedRef.current) {
        setLastSaved(new Date());
      }
      return result?.id ?? null;
    } catch (e: unknown) {
      const errorMsg = e instanceof Error ? e.message : "Erro ao salvar";
      console.error("Erro no persistBanner:", errorMsg);
      if (mountedRef.current) {
        setError(errorMsg);
      }
      return null;
    } finally {
      if (mountedRef.current) {
        setSaving(false);
      }
    }
  }, [supabase]);

  // ================= DEBOUNCE =================
  const saveDebounced = useCallback(
    (data: BannerData) => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }

      saveTimerRef.current = setTimeout(() => {
        persistBanner(data);
      }, 1200);
    },
    [persistBanner]
  );

  // ================= MARK AVAILABLE =================
  const markAvailable = useCallback(async (id: string, value: boolean): Promise<boolean> => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 100));

      const result = await retryOperation(async () => {
        const { error: err } = await supabase
          .from("banners")
          .update({ available: value })
          .eq("id", id);

        if (err) throw err;
        return true;
      });

      if (result && mountedRef.current) {
        setBanner((prev) => (prev ? { ...prev, available: value } : prev));
      }
      return true;
    } catch (e: unknown) {
      const errorMsg = e instanceof Error ? e.message : "Erro ao atualizar disponibilidade";
      console.error("Erro no markAvailable:", errorMsg);
      if (mountedRef.current) {
        setError(errorMsg);
      }
      return false;
    }
  }, [supabase]);

  // ================= LIST =================
  const listMyBanners = useCallback(async (): Promise<BannerData[]> => {
    try {
      const { data, error } = await supabase
        .from("banners")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Erro ao listar banners:", error.message);
        return [];
      }

      return data || [];
    } catch (e: unknown) {
      console.error("Erro ao listar banners:", e);
      return [];
    }
  }, [supabase]);

  const listAvailableBanners = useCallback(async (): Promise<BannerData[]> => {
    try {
      const { data, error } = await supabase
        .from("banners")
        .select("*")
        .eq("available", true)
        .order("updated_at", { ascending: false });

      if (error) {
        console.error("Erro ao listar banners disponíveis:", error.message);
        return [];
      }

      return (data ?? []) as BannerData[];
    } catch (e: unknown) {
      console.error("Erro ao listar banners disponíveis:", e);
      return [];
    }
  }, [supabase]);

  const deleteBanner = useCallback(async (id: string): Promise<boolean> => {
    try {
      const { error: err } = await supabase
        .from("banners")
        .delete()
        .eq("id", id);

      if (err) {
        console.error("Erro ao deletar banner:", err.message);
        if (mountedRef.current) {
          setError(err.message);
        }
        return false;
      }

      return true;
    } catch (e: unknown) {
      console.error("Erro ao deletar banner:", e);
      return false;
    }
  }, [supabase]);

  return {
    banner,
    setBanner,
    saving,
    error,
    lastSaved,
    saveDebounced,
    persistBanner,
    markAvailable,
    listMyBanners,
    listAvailableBanners,
    deleteBanner,
  };
}