"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useBanner } from "@/hooks/useBanner";
import type { BannerData } from "@/types/banner";

export default function BannersListPage() {
  const { listMyBanners } = useBanner();
  const [banners, setBanners] = useState<BannerData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listMyBanners()
      .then(setBanners)
      .finally(() => setLoading(false));
  }, [listMyBanners]);

  return (
    <div className="min-h-screen bg-[#f5f5f0] p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-[#006633] uppercase tracking-widest">
              Meus Banners
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Semana de Tecnologia 2026
            </p>
          </div>
          <Link
            href="/banner"
            className="px-6 py-3 bg-[#006633] hover:bg-[#005528] text-white font-bold rounded-xl uppercase tracking-widest text-sm transition-colors"
          >
            + Novo Banner
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-2 border-[#006633] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-gray-400 text-sm">Carregando...</p>
          </div>
        ) : banners.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-gray-200 rounded-xl">
            <p className="text-gray-400 text-lg">Nenhum banner criado ainda.</p>
            <Link
              href="/banner"
              className="mt-4 inline-block text-[#006633] hover:underline text-sm font-semibold"
            >
              Criar o primeiro banner →
            </Link>
          </div>
        ) : (
          <div className="grid gap-3">
            {banners.map((b) => (
              <Link
                key={b.id}
                href={`/banner?id=${b.id}`}
                className="flex items-center justify-between bg-white border border-gray-200 hover:border-[#00c97a] rounded-xl px-5 py-4 transition-colors group shadow-sm"
              >
                <div>
                  <p className="font-bold text-gray-800 group-hover:text-[#006633] transition-colors">
                    {b.titulo || "Sem título"}
                  </p>
                  <p className="text-[12px] text-gray-400 mt-0.5">
                    {b.grupo_nome && (
                      <span className="mr-3 text-[#006633] font-semibold">
                        {b.grupo_nome}
                      </span>
                    )}
                    {b.autores}
                  </p>
                </div>
                <div className="text-right shrink-0 ml-4">
                  <p className="text-[11px] text-gray-300">
                    {b.updated_at
                      ? new Date(b.updated_at).toLocaleDateString("pt-BR")
                      : "—"}
                  </p>
                  <p className="text-[#00c97a] text-[11px] mt-1 group-hover:translate-x-1 transition-transform">
                    Editar →
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}