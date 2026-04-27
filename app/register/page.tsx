"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function RegisterPage() {
  const { register, loading, error } = useAuth();
  const [grupoNome, setGrupoNome] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLocalError(null);

    if (senha !== confirmarSenha) {
      setLocalError("As senhas não conferem.");
      return;
    }

    if (senha.length < 6) {
      setLocalError("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    await register(grupoNome, senha);
  }

  const displayError = localError || error;

  return (
    <div className="min-h-screen bg-[#f5f5f0] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-[#006633] rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-white text-xl font-black">F</span>
          </div>
          <h1 className="text-2xl font-black text-gray-800">FECAP Banner</h1>
          <p className="text-sm text-gray-400 mt-1">Criar novo grupo</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Criar Grupo</h2>

          {displayError && (
            <div className="mb-4 px-3 py-2 bg-red-50 border border-red-100 rounded-lg text-[12px] text-red-500">
              {displayError}
            </div>
          )}

          <div className="mb-3">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Nome do Grupo
            </label>
            <input
              type="text"
              value={grupoNome}
              onChange={(e) => setGrupoNome(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00c97a] focus:border-transparent transition"
              placeholder="Ex: Engenharia Civil 2024"
              required
            />
            <p className="text-[10px] text-gray-300 mt-1">
              Este nome será usado para login de todos os membros do grupo
            </p>
          </div>

          <div className="mb-3">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Senha
            </label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00c97a] focus:border-transparent transition"
              placeholder="Mínimo 6 caracteres"
              required
              minLength={6}
            />
          </div>

          <div className="mb-4">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Confirmar Senha
            </label>
            <input
              type="password"
              value={confirmarSenha}
              onChange={(e) => setConfirmarSenha(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00c97a] focus:border-transparent transition"
              placeholder="Repita a senha"
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#00c97a] hover:bg-[#00b872] text-white font-bold rounded-xl text-sm tracking-wide transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Criando..." : "Criar Grupo"}
          </button>

          <p className="mt-4 text-center text-[12px] text-gray-400">
            Já tem um grupo?{" "}
            <Link href="/login" className="text-[#006633] font-semibold hover:underline">
              Fazer login
            </Link>
          </p>
        </form>

        <div className="mt-6 p-4 bg-[#e8f5e9] border border-[#009955] rounded-lg">
          <h3 className="text-xs font-bold text-[#006633] uppercase tracking-wider mb-2">
            Como funciona?
          </h3>
          <ol className="text-[11px] text-gray-600 space-y-1 list-decimal list-inside">
            <li>Crie um grupo com nome e senha</li>
            <li>Compartilhe os dados com seus colegas</li>
            <li>Todos acessam e editam o banner juntos</li>
            <li>Quando pronto, enviem para a gráfica</li>
          </ol>
        </div>
      </div>
    </div>
  );
}