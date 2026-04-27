"use client";

import React, { forwardRef } from "react";
import type { BannerData } from "@/types/banner";

interface FecapPosterProps {
  data: BannerData;
  scale?: number; // Controle de escala para aumentar o componente na tela
}

// Componente interno para renderizar o gráfico de barras
function BarChart({ valores, rotulos }: { valores: string; rotulos: string }) {
  const vals = valores.split(",").map((v) => parseFloat(v.trim()) || 0);
  const labs = rotulos.split(",").map((l) => l.trim());
  const max = Math.max(...vals, 1);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 6,
        height: 80,
        padding: "4px 8px",
        justifyContent: "center",
      }}
    >
      {vals.map((v, i) => {
        const h = Math.max(Math.round((v / max) * 70), 4);
        return (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <span style={{ fontSize: 7, color: "#006633", fontWeight: "bold" }}>{v}</span>
            <div
              style={{
                width: 22,
                height: h,
                background: "#006633",
                borderRadius: "2px 2px 0 0",
              }}
            />
            <span style={{ fontSize: 7, color: "#333", textAlign: "center" }}>{labs[i] ?? ""}</span>
          </div>
        );
      })}
    </div>
  );
}

// Estilização Centralizada
const POSTER_STYLES = `
  .fp-wrapper {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    width: 100%;
    padding: 40px 0;
  }
  .fp {
    width: 794px;
    min-width: 794px;
    background: #2ec97c;
    font-family: Arial, Helvetica, sans-serif;
    color: #000;
    border: 4px solid #1a9955;
    transform-origin: top center;
    box-shadow: 0 10px 30px rgba(0,0,0,0.18);
  }

  /* ── HEADER ── */
  .fp-header {
    background: #2ec97c;
    padding: 14px 18px 12px;
    text-align: center;
    position: relative;
  }
  .fp-logos {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }
  /* Escudo circular bege/dourado à esquerda */
  .fp-escudo {
    width: 52px;
    height: 52px;
    background: #c8b97a;
    border-radius: 50%;
    border: 2px solid #a89550;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #5a4200;
    font-size: 7.5px;
    font-weight: bold;
    text-align: center;
    line-height: 1.3;
    flex-shrink: 0;
  }
  /* Caixa FECAP branca à direita */
  .fp-logo-box {
    background: #fff;
    border: 2.5px solid #1a9955;
    border-radius: 6px;
    padding: 5px 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .fp-logo {
    color: #006633;
    font-size: 26px;
    font-weight: 900;
    font-style: italic;
    letter-spacing: 3px;
    line-height: 1;
  }
  .fp-h1 {
    font-size: 30px;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: #000;
    line-height: 1.1;
    margin-bottom: 6px;
    margin-top: 2px;
  }
  .fp-autores {
    font-size: 11px;
    font-weight: bold;
    margin-bottom: 3px;
    color: #000;
  }
  .fp-orientadores {
    font-size: 11px;
    font-weight: bold;
    color: #000;
  }

  /* ── GRID ── */
  /* Faixa verde entre header e grid */
  .fp-grid-wrapper {
    background: #2ec97c;
    padding: 6px 6px 0;
  }
  .fp-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }
  .fp-col-l {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .fp-col-r {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  /* ── SEÇÕES ── */
  .fp-section {
    background: #fff;
    border: 2px solid #1a9955;
    border-radius: 3px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .fp-section-inner {
    padding: 8px 10px 10px;
    flex: 1;
  }
  .fp-sh {
    background: #006633;
    color: #fff;
    font-size: 11.5px;
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 1px;
    padding: 4px 10px;
    text-align: center;
  }
  .fp-p {
    font-size: 9.5px;
    line-height: 1.5;
    color: #111;
    margin-bottom: 6px;
    text-align: justify;
  }
  .fp-p:last-child { margin-bottom: 0; }
  .fp-ul {
    font-size: 9.5px;
    line-height: 1.8;
    padding-left: 16px;
    margin-bottom: 6px;
    color: #111;
  }

  /* ── GRÁFICO ── */
  .fp-chart {
    border: 1px solid #1a9955;
    margin: 6px 0 4px;
    background: #fff;
    padding: 4px 6px 2px;
    text-align: center;
  }
  .fp-chart-title {
    font-size: 9px;
    color: #333;
    margin-bottom: 2px;
    text-align: left;
  }
  .fp-chart-src {
    font-size: 8.5px;
    color: #555;
    font-style: italic;
    margin-top: 2px;
    text-align: left;
  }

  /* ── REFERÊNCIAS ── */
  .fp-ref {
    font-size: 9px;
    line-height: 1.45;
    margin-bottom: 7px;
    color: #111;
    text-align: justify;
  }
  .fp-ref:last-child { margin-bottom: 0; }

  /* ── FAIXA VERDE INFERIOR (entre grid e linha de baixo) ── */
  .fp-mid-strip {
    background: #2ec97c;
    padding: 0 6px;
  }

  /* ── LINHA INFERIOR: Tecnologias + Referências ── */
  .fp-bottom-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    background: #2ec97c;
    padding: 6px 6px 6px;
  }

  /* ── RODAPÉ ── */
  .fp-footer {
    background: #006633;
    padding: 10px 20px 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .fp-footer-spacer { width: 50px; flex-shrink: 0; }
  .fp-footer-txt {
    text-align: center;
    flex: 1;
  }
  .fp-footer-txt p {
    color: #fff;
    font-weight: 900;
    line-height: 1.4;
    text-transform: uppercase;
  }
  .fp-footer-txt p:first-child { font-size: 13px; letter-spacing: 1px; }
  .fp-footer-txt p:last-child  { font-size: 10px; letter-spacing: 0.3px; font-weight: 700; }
  .fp-robot {
    width: 50px;
    height: 50px;
    background: #fff;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    flex-shrink: 0;
  }
`;

const FecapPoster = forwardRef<HTMLDivElement, FecapPosterProps>(({ data, scale = 1.1 }, ref) => {
  const tecList = data.tec_lista?.split("\n").map((l) => l.trim()).filter(Boolean) || [];
  const refList = data.referencias?.split("\n\n").map((r) => r.trim()).filter(Boolean) || [];

  return (
    <>
      <style>{POSTER_STYLES}</style>
      <div className="fp-wrapper">
        <div
          ref={ref}
          className="fp"
          style={{ transform: `scale(${scale})` }}
        >
          {/* ── CABEÇALHO ── */}
          <div className="fp-header">
            <div className="fp-logos">
              <div className="fp-escudo">FUND.<br />1902</div>
              <div className="fp-logo-box">
                <span className="fp-logo">FECAP</span>
              </div>
            </div>
            <h1 className="fp-h1">{data.titulo || "PROJETO ROBÔ CIRURGIÃO"}</h1>
            <p className="fp-autores">{data.autores || "Alan Turing, Ada Lovelace"}</p>
            <p className="fp-orientadores">
              <strong>Orientadores:</strong> {data.orientadores || "Albert Einstein"}
            </p>
          </div>

          {/* ── GRID PRINCIPAL (Problema+Proposta | Resultados) ── */}
          <div className="fp-grid-wrapper">
            <div className="fp-grid">
              {/* COLUNA ESQUERDA */}
              <div className="fp-col-l">
                {/* O PROBLEMA */}
                <div className="fp-section">
                  <div className="fp-sh">O PROBLEMA</div>
                  <div className="fp-section-inner">
                    {[data.problema_p1, data.problema_p2, data.problema_p3].filter(Boolean).map((t, i) => (
                      <p key={i} className="fp-p">{t}</p>
                    ))}
                  </div>
                </div>
                {/* A PROPOSTA */}
                <div className="fp-section">
                  <div className="fp-sh">A PROPOSTA</div>
                  <div className="fp-section-inner">
                    {[data.proposta_p1, data.proposta_p2, data.proposta_p3].filter(Boolean).map((t, i) => (
                      <p key={i} className="fp-p">{t}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* COLUNA DIREITA */}
              <div className="fp-col-r">
                {/* RESULTADOS */}
                <div className="fp-section">
                  <div className="fp-sh">RESULTADOS</div>
                  <div className="fp-section-inner">
                    {data.resultados_p1 && <p className="fp-p">{data.resultados_p1}</p>}
                    {data.resultados_p2 && <p className="fp-p">{data.resultados_p2}</p>}
                    <div className="fp-chart">
                      <p className="fp-chart-title">{data.grafico_titulo || "Gráfico 01: Exemplo de Gráfico"}</p>
                      <BarChart
                        valores={data.grafico_valores || "45, 30, 20, 10"}
                        rotulos={data.grafico_rotulos || "A, B, C, D"}
                      />
                      <p className="fp-chart-src">{data.grafico_fonte || "Fonte: Autoria Própria (2025)"}</p>
                    </div>
                    {data.resultados_p3 && <p className="fp-p">{data.resultados_p3}</p>}
                    {data.resultados_p4 && <p className="fp-p">{data.resultados_p4}</p>}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── LINHA INFERIOR: Tecnologias + Referências ── */}
          <div className="fp-bottom-grid">
            {/* TECNOLOGIAS */}
            <div className="fp-section">
              <div className="fp-sh">TECNOLOGIAS UTILIZADAS</div>
              <div className="fp-section-inner">
                {data.tec_intro && <p className="fp-p">{data.tec_intro}</p>}
                {tecList.length > 0 && (
                  <ul className="fp-ul">
                    {tecList.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                )}
                {data.tec_final && <p className="fp-p">{data.tec_final}</p>}
              </div>
            </div>

            {/* REFERÊNCIAS */}
            <div className="fp-section">
              <div className="fp-sh">REFERÊNCIAS</div>
              <div className="fp-section-inner">
                {refList.map((ref, i) => (
                  <p key={i} className="fp-ref">{ref}</p>
                ))}
              </div>
            </div>
          </div>

          {/* ── RODAPÉ ── */}
          <div className="fp-footer">
            <div className="fp-footer-spacer" />
            <div className="fp-footer-txt">
              <p>{data.evento || "SEMANA DE TECNOLOGIA - 2026"}</p>
              <p>{data.instituicao || "Fundação Escola de Comércio Álvares Penteado - FECAP"}</p>
            </div>
            <div className="fp-robot">🤖</div>
          </div>
        </div>
      </div>
    </>
  );
});

FecapPoster.displayName = "FecapPoster";
export default FecapPoster;