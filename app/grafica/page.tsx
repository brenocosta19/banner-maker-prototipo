"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useBanner } from "@/hooks/useBanner";
import { useAuth } from "@/hooks/useAuth";
import type { BannerData, Profile } from "@/types/banner";

export default function GraficaPage() {
  const router = useRouter();
  const { logout, getProfile } = useAuth();
  const { listAvailableBanners } = useBanner();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [banners, setBanners] = useState<BannerData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      const prof = await getProfile();
      if (!prof || prof.role !== "grafica") {
        router.push("/login");
        return;
      }
      setProfile(prof);

      const data = await listAvailableBanners();
      setBanners(data);
      setLoading(false);
    }
    init();
  }, [getProfile, listAvailableBanners, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#111] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#00d084] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-[#666] text-sm">Carregando banners...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111] text-[#eee] p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-[#00d084] uppercase tracking-widest">
              Painel da Gráfica
            </h1>
            <p className="text-[#666] text-sm mt-1">
              Banners enviados para impressão
            </p>
          </div>
          <button
            onClick={logout}
            className="text-[#666] hover:text-[#eee] text-sm transition"
          >
            Sair
          </button>
        </div>

        {banners.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-[#333] rounded-lg">
            <p className="text-[#555] text-lg">Nenhum banner enviado ainda.</p>
            <p className="text-[#444] text-sm mt-2">
              Os grupos ainda estão trabalhando nos banners.
            </p>
          </div>
        ) : (
          <div className="grid gap-3">
            {banners.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between bg-[#1a1a1a] border border-[#333] rounded-lg px-5 py-4"
              >
                <div>
                  <p className="font-bold text-[#eee]">{b.titulo || "Sem título"}</p>
                  <p className="text-[12px] text-[#666] mt-0.5">
                    <span className="text-[#00d084] font-semibold mr-3">
                      {b.grupo_nome}
                    </span>
                    {b.autores}
                  </p>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <p className="text-[11px] text-[#555]">
                    {b.updated_at
                      ? new Date(b.updated_at).toLocaleDateString("pt-BR")
                      : "—"}
                  </p>
                  <button
                    onClick={() => window.print()}
                    className="text-[#00d084] text-[11px] mt-1 hover:underline"
                  >
                    Imprimir →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}