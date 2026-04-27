"use client";

import React, { useRef, useCallback } from "react";
import type { BannerData } from "@/types/banner";

interface EditorPanelProps {
  data: BannerData;
  saving: boolean;
  lastSaved: Date | null;
  error: string | null;
  onChange: (field: keyof BannerData, value: string) => void;
  onConfirm: () => void;
  onLogout: () => void;
  isAvailable: boolean;
}

function Field({
  label,
  name,
  value,
  rows,
  placeholder,
  hint,
  onChange,
}: {
  label: string;
  name: keyof BannerData;
  value: string;
  rows?: number;
  placeholder?: string;
  hint?: string;
  onChange: (field: keyof BannerData, value: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  const base =
    "w-full px-3 py-2 text-[12px] border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00c97a] focus:border-transparent resize-y transition bg-white text-gray-800 placeholder-gray-300";

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      onChange(name, e.target.value);
    },
    [name, onChange]
  );

  return (
    <div className="mb-3">
      <label className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
        {label}
      </label>
      {hint && <p className="text-[10px] text-gray-300 mb-1">{hint}</p>}
      {rows ? (
        <textarea
          ref={inputRef as React.Ref<HTMLTextAreaElement>}
          className={base}
          rows={rows}
          defaultValue={value}
          placeholder={placeholder}
          onChange={handleChange}
        />
      ) : (
        <input
          ref={inputRef as React.Ref<HTMLInputElement>}
          className={base}
          defaultValue={value}
          placeholder={placeholder}
          onChange={handleChange}
        />
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-1">
      <div className="flex items-center gap-2 mb-3 mt-5">
        <div className="h-px flex-1 bg-gray-100" />
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">
          {title}
        </span>
        <div className="h-px flex-1 bg-gray-100" />
      </div>
      {children}
    </div>
  );
}

export default function EditorPanel({
  data,
  saving,
  lastSaved,
  error,
  onChange,
  onConfirm,
  onLogout,
  isAvailable,
}: EditorPanelProps) {
  const savedStr = lastSaved
    ? lastSaved.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : null;

  const handleLogout = () => {
    if (confirm("Tem certeza que deseja sair? As alterações não salvas serão perdidas.")) {
      onLogout();
    }
  };

  return (
    <aside className="w-[280px] min-w-[280px] bg-[#fafafa] border-r border-gray-100 flex flex-col h-screen">
      {/* Cabeçalho com botão de logout */}
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#006633] rounded-full flex items-center justify-center">
            <span className="text-white text-[9px] font-black">F</span>
          </div>
          <span className="text-[13px] font-bold text-gray-800">Banner Editor</span>
        </div>
        <button
          onClick={handleLogout}
          className="text-[11px] text-gray-400 hover:text-red-500 transition flex items-center gap-1"
          title="Sair do editor"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Sair
        </button>
      </div>

      {/* Status de salvamento */}
      <div className="px-5 py-2 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div
            className={`w-1.5 h-1.5 rounded-full ${
              saving ? "bg-amber-400 animate-pulse" : "bg-emerald-400"
            }`}
          />
          <span className="text-[11px] text-gray-400">
            {saving ? "Salvando..." : savedStr ? `Salvo às ${savedStr}` : "Sem alterações"}
          </span>
        </div>
        {isAvailable && (
          <span className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">
            Enviado
          </span>
        )}
      </div>

      {/* Mensagem de erro */}
      {error && (
        <div className="mx-5 mt-3 px-3 py-2 bg-red-50 border border-red-100 rounded-lg text-[11px] text-red-500">
          {error}
        </div>
      )}

      {/* Campos do banner */}
      <div className="flex-1 overflow-y-auto px-5 py-2">
        <Section title="Cabeçalho">
          <Field label="Título do projeto" name="titulo" value={data.titulo} onChange={onChange} />
          <Field
            label="Autores"
            name="autores"
            value={data.autores}
            onChange={onChange}
            rows={2}
            placeholder="Nome 1, Nome 2, ..."
          />
          <Field
            label="Orientadores"
            name="orientadores"
            value={data.orientadores}
            onChange={onChange}
            rows={2}
          />
        </Section>

        <Section title="O Problema">
          <Field label="Parágrafo 1" name="problema_p1" value={data.problema_p1} onChange={onChange} rows={3} />
          <Field label="Parágrafo 2" name="problema_p2" value={data.problema_p2} onChange={onChange} rows={3} />
          <Field label="Parágrafo 3" name="problema_p3" value={data.problema_p3} onChange={onChange} rows={3} />
        </Section>

        <Section title="A Proposta">
          <Field label="Parágrafo 1" name="proposta_p1" value={data.proposta_p1} onChange={onChange} rows={3} />
          <Field label="Parágrafo 2" name="proposta_p2" value={data.proposta_p2} onChange={onChange} rows={3} />
          <Field label="Parágrafo 3" name="proposta_p3" value={data.proposta_p3} onChange={onChange} rows={3} />
        </Section>

        <Section title="Tecnologias">
          <Field label="Introdução" name="tec_intro" value={data.tec_intro} onChange={onChange} rows={2} />
          <Field
            label="Lista"
            name="tec_lista"
            value={data.tec_lista}
            onChange={onChange}
            rows={4}
            hint="Uma tecnologia por linha"
            placeholder={"React\nSupabase\nNext.js"}
          />
          <Field label="Texto final" name="tec_final" value={data.tec_final} onChange={onChange} rows={2} />
        </Section>

        <Section title="Resultados">
          <Field label="Parágrafo 1" name="resultados_p1" value={data.resultados_p1} onChange={onChange} rows={3} />
          <Field label="Parágrafo 2" name="resultados_p2" value={data.resultados_p2} onChange={onChange} rows={3} />
          <Field label="Parágrafo 3" name="resultados_p3" value={data.resultados_p3} onChange={onChange} rows={3} />
          <Field label="Parágrafo 4" name="resultados_p4" value={data.resultados_p4} onChange={onChange} rows={2} />
        </Section>

        <Section title="Gráfico">
          <Field label="Título" name="grafico_titulo" value={data.grafico_titulo} onChange={onChange} />
          <Field
            label="Valores"
            name="grafico_valores"
            value={data.grafico_valores}
            onChange={onChange}
            hint="Separados por vírgula"
            placeholder="45,30,35,20"
          />
          <Field
            label="Rótulos"
            name="grafico_rotulos"
            value={data.grafico_rotulos}
            onChange={onChange}
            hint="Separados por vírgula"
            placeholder="Jan,Fev,Mar,Abr"
          />
          <Field label="Fonte" name="grafico_fonte" value={data.grafico_fonte} onChange={onChange} />
        </Section>

        <Section title="Referências">
          <Field
            label="Referências"
            name="referencias"
            value={data.referencias}
            onChange={onChange}
            rows={6}
            hint="Separe cada referência com uma linha em branco"
          />
        </Section>

        <Section title="Rodapé">
          <Field label="Evento" name="evento" value={data.evento} onChange={onChange} />
          <Field label="Instituição" name="instituicao" value={data.instituicao} onChange={onChange} />
        </Section>

        <div className="h-6" />
      </div>

      {/* Botão de confirmar/envio */}
      <div className="px-5 py-4 border-t border-gray-100 bg-white">
        {isAvailable ? (
          <div className="text-center">
            <p className="text-[12px] text-emerald-600 font-semibold mb-1">✓ Banner enviado</p>
            <p className="text-[11px] text-gray-400">Você ainda pode editar e reenviar</p>
            <button
              onClick={onConfirm}
              className="mt-2 w-full py-2.5 border border-[#006633] text-[#006633] font-bold rounded-xl text-[12px] hover:bg-emerald-50 transition"
            >
              Reenviar para gráfica
            </button>
          </div>
        ) : (
          <div>
            <button
              onClick={onConfirm}
              className="w-full py-3 bg-[#006633] hover:bg-[#005528] text-white font-bold rounded-xl text-[13px] tracking-wide transition-colors"
            >
              ✓ Confirmar e enviar para gráfica
            </button>
            <p className="mt-2 text-center text-[10px] text-gray-400">
              O banner ficará disponível para download na gráfica
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}