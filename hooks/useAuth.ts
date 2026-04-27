"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/libs/supabase/client";
import type { Profile } from "@/types/banner";

function toEmail(grupoNome: string): string {
  const slug = grupoNome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "")
    .trim();
  return `${slug}@email.com`;
}

export function useAuth() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function register(grupoNome: string, senha: string) {
    setLoading(true);
    setError(null);
    const email = toEmail(grupoNome);

    const { data, error: err } = await supabase.auth.signUp({
      email,
      password: senha,
      options: {
        data: { grupo_nome: grupoNome, role: "grupo" },
      },
    });

    if (err) {
      setLoading(false);
      setError(traduzirErro(err.message));
      return false;
    }

    if (data.session) {
      setLoading(false);
      router.push("/banner");
      return true;
    }

    if (data.user) {
      const { error: loginErr } = await supabase.auth.signInWithPassword({
        email,
        password: senha,
      });

      setLoading(false);
      if (loginErr) {
        setError("Conta criada! Faça login para continuar.");
        router.push("/login");
        return false;
      }
      router.push("/banner");
      return true;
    }

    setLoading(false);
    return false;
  }

  async function login(grupoNome: string, senha: string) {
    setLoading(true);
    setError(null);

    const isEmail = grupoNome.includes("@");
    const email = isEmail ? grupoNome : toEmail(grupoNome);

    const { error: err } = await supabase.auth.signInWithPassword({
      email,
      password: senha,
    });

    if (err) {
      setLoading(false);
      setError(traduzirErro(err.message));
      return false;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", (await supabase.auth.getUser()).data.user?.id ?? "")
      .single();

    setLoading(false);
    if (profile?.role === "grafica") {
      router.push("/grafica");
    } else {
      router.push("/banner");
    }
    return true;
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  async function getProfile(): Promise<Profile | null> {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();
    return data as Profile | null;
  }

  return { register, login, logout, getProfile, loading, error };
}

function traduzirErro(msg: string): string {
  if (msg.includes("already registered")) return "Nome de grupo já cadastrado.";
  if (msg.includes("Invalid login")) return "Nome de grupo ou senha incorretos.";
  if (msg.includes("Password should")) return "A senha deve ter pelo menos 6 caracteres.";
  if (msg.includes("Email not confirmed")) return "Conta não confirmada. Contate o administrador.";
  return msg;
}