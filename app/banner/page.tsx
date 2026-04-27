"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/libs/supabase/client";
import FecapPoster from "@/components/FecapPoster";
import EditorPanel from "@/components/EditorPanel";
import { useBanner } from "@/hooks/useBanner";
import { useAuth } from "@/hooks/useAuth";
import { defaultBannerData } from "@/types/banner";
import type { BannerData, Profile } from "@/types/banner";

export default function BannerPage() {
  const router = useRouter();
  const supabase = createClient();
  const { logout } = useAuth();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [data, setData] = useState<BannerData | null>(null);
  const [initialized, setInitialized] = useState(false);

  // 🔥 controla conflitos realtime vs local
  const isLocalChangeRef = useRef(false);

  const {
    saving,
    error,
    lastSaved,
    saveDebounced,
    persistBanner,
    markAvailable,
    listMyBanners,
  } = useBanner();

  // ================= INIT =================
  useEffect(() => {
    async function init() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data: prof } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle(); // 🔥 evita crash

      if (!prof) {
        router.push("/login");
        return;
      }

      setProfile(prof as Profile);

      const banners = await listMyBanners();

      if (banners.length > 0) {
        setData(banners[0] as BannerData);
      } else {
        const newBanner = {
          grupo_id: user.id,
          grupo_nome: prof.grupo_nome ?? "Grupo",
          available: false,
          ...defaultBannerData,
        };

        const { data: inserted, error } = await supabase
          .from("banners")
          .upsert(newBanner, { onConflict: "grupo_id" })
          .select("*")
          .single();

        if (error) {
          console.error("Erro ao criar banner:", error);
          return;
        }

        setData(inserted as BannerData);
      }

      setInitialized(true);
    }

    init();
  }, [supabase, router, listMyBanners]);

  // ================= REALTIME =================
  useEffect(() => {
    if (!data?.id) return;

    const channel = supabase
      .channel(`banner-live:${data.id}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "banners",
          filter: `id=eq.${data.id}`,
        },
        (payload) => {
          if (isLocalChangeRef.current) return;

          setData((prev) => {
            if (!prev) return prev;

            // 🔥 evita render inútil
            if (payload.new.updated_at === prev.updated_at) {
              return prev;
            }

            return { ...prev, ...(payload.new as BannerData) };
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [data?.id, supabase]);

  // ================= HANDLE CHANGE =================
  const handleChange = useCallback(
    (field: keyof BannerData, value: string) => {
      isLocalChangeRef.current = true;

      setData((prev) => {
        if (!prev) return prev;
        return { ...prev, [field]: value };
      });

      // 🔥 salva fora do setState
      saveDebounced({
        ...(data as BannerData),
        [field]: value,
      });

      // 🔥 libera realtime depois
      setTimeout(() => {
        isLocalChangeRef.current = false;
      }, 1200);
    },
    [data, saveDebounced]
  );

  // ================= CONFIRM =================
  const handleConfirm = useCallback(async () => {
    if (!data?.id) return;
    
    // Primeiro salva o banner atual
    await persistBanner(data);
    
    // Pequeno delay para garantir que o salvamento terminou
    await new Promise((resolve) => setTimeout(resolve, 200));
    
    // Depois marca como disponível
    const success = await markAvailable(data.id, true);
    
    if (success) {
      setData((prev) => (prev ? { ...prev, available: true } : prev));
    }
  }, [data, persistBanner, markAvailable]);

  // ================= LOADING =================
  if (!initialized || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Carregando seu banner...</p>
      </div>
    );
  }

  return (
      <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
        {/* Painel lateral de edição (fixo) */}
        <aside className="w-[400px] h-full shadow-2xl z-20 bg-white">
          <EditorPanel
            data={data}
            saving={saving}
            lastSaved={lastSaved}
            error={error}
            onChange={handleChange}
            onConfirm={handleConfirm}
            onLogout={logout}
            isAvailable={data.available ?? false}
          />
        </aside>
  
        {/* Área de Visualização - Centralizada e sem espaços brancos mortos */}
        <main className="flex-1 h-full overflow-auto bg-slate-200/50 flex items-center justify-center p-10">
          <div className="w-full flex justify-center">
            <div className="shadow-[0_20px_50px_rgba(0,0,0,0.2)] bg-white transition-all duration-500 ease-in-out transform hover:scale-[1.02]">
               {/* Removido o max-w limitante para o componente preencher o espaço interno */}
               <FecapPoster data={data} />
            </div>
          </div>
        </main>
      </div>
    );
}
