import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [{ title: "Entrar — Tipo Studio" }],
  }),
  component: AuthPage,
});

function AuthPage() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) nav({ to: "/biblioteca" });
    });
  }, [nav]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/biblioteca` },
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
      nav({ to: "/biblioteca" });
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Erro");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setErr(null);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: `${window.location.origin}/biblioteca`,
    });
    if (result.error) {
      setErr(result.error.message ?? "Erro no Google");
      return;
    }
    if (result.redirected) return;
    nav({ to: "/biblioteca" });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
          <Link to="/" className="font-display text-2xl tracking-tight">TIPO/</Link>
          <Link to="/" className="text-sm uppercase tracking-wider hover:opacity-60">← Voltar</Link>
        </div>
      </header>

      <main className="mx-auto grid min-h-[calc(100vh-65px)] max-w-[1400px] grid-cols-1 px-6 md:grid-cols-2">
        <div className="flex flex-col justify-center py-16 md:pr-16">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Acesso à biblioteca</p>
          <h1 className="mt-4 font-display text-6xl md:text-8xl leading-[0.9]">
            {mode === "signin" ? "Entre." : "Crie sua conta."}
          </h1>
          <p className="mt-6 max-w-md text-muted-foreground">
            Faça login para baixar os arquivos. Sua conta dá acesso aos templates
            comprados e à biblioteca da sua assinatura.
          </p>
        </div>

        <div className="flex flex-col justify-center border-l border-border py-16 md:pl-16">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">E-mail</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-border bg-card px-4 py-3 outline-none focus:border-foreground"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Senha</span>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border border-border bg-card px-4 py-3 outline-none focus:border-foreground"
              />
            </label>
            {err && <p className="text-sm text-destructive">{err}</p>}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 rounded-full bg-foreground px-6 py-4 text-sm font-medium uppercase tracking-wider text-background hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "..." : mode === "signin" ? "Entrar" : "Criar conta"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-wider text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> ou <span className="h-px flex-1 bg-border" />
          </div>

          <button
            onClick={handleGoogle}
            className="rounded-full border border-foreground px-6 py-4 text-sm font-medium uppercase tracking-wider hover:bg-foreground hover:text-background"
          >
            Continuar com Google
          </button>

          <button
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="mt-8 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            {mode === "signin" ? "Não tem conta? Criar uma" : "Já tem conta? Entrar"}
          </button>
        </div>
      </main>
    </div>
  );
}
