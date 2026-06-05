import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getDownloadUrl } from "@/lib/downloads.functions";
import t1 from "@/assets/template-1.jpg";
import t2 from "@/assets/template-2.jpg";
import t3 from "@/assets/template-3.jpg";
import t4 from "@/assets/template-4.jpg";
import t5 from "@/assets/template-5.jpg";
import t6 from "@/assets/template-6.jpg";

export const Route = createFileRoute("/biblioteca")({
  head: () => ({
    meta: [{ title: "Biblioteca — Tipo Studio" }],
  }),
  component: Library,
});

type Template = {
  id: string;
  title: string;
  platform: string;
  category: string;
  price: number;
  ratio: string;
  file_path: string;
};

const THUMBS: Record<string, string> = {
  "001": t1, "002": t2, "003": t3, "004": t4, "005": t5, "006": t6,
  "007": t1, "008": t2, "009": t6,
};

function Library() {
  const nav = useNavigate();
  const downloadFn = useServerFn(getDownloadUrl);
  const [email, setEmail] = useState<string | null>(null);
  const [items, setItems] = useState<Template[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      if (!data.session) {
        nav({ to: "/auth" });
        return;
      }
      setEmail(data.session.user.email ?? null);
    });
    return () => { mounted = false; };
  }, [nav]);

  useEffect(() => {
    supabase
      .from("templates")
      .select("id,title,platform,category,price,ratio,file_path")
      .order("sort", { ascending: true })
      .then(({ data, error }) => {
        if (error) setErr(error.message);
        else setItems(data as Template[]);
      });
  }, []);

  async function handleDownload(id: string) {
    setBusy(id);
    setErr(null);
    try {
      const { url } = await downloadFn({ data: { templateId: id } });
      window.location.href = url;
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Falha no download");
    } finally {
      setBusy(null);
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
    nav({ to: "/" });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
          <Link to="/" className="font-display text-2xl">TIPO/</Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden text-muted-foreground md:inline">{email}</span>
            <button onClick={signOut} className="uppercase tracking-wider hover:opacity-60">
              Sair
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-[1400px] px-6 py-16 md:py-24">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Sua biblioteca</p>
        <h1 className="mt-3 font-display text-5xl md:text-7xl">
          Baixe seus<br />templates.
        </h1>
        <p className="mt-6 max-w-xl text-muted-foreground">
          Clique em <strong>Baixar</strong> para gerar um link seguro de download.
          Os links expiram em 60 segundos.
        </p>

        {err && (
          <p className="mt-6 rounded border border-destructive bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {err}
          </p>
        )}

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items === null && Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-square animate-pulse bg-secondary" />
          ))}
          {items?.map((t) => (
            <article key={t.id} className="flex flex-col">
              <div
                className="relative overflow-hidden bg-secondary"
                style={{ aspectRatio: t.ratio.replace("/", " / ") }}
              >
                <img src={THUMBS[t.id] ?? t1} alt={t.title} className="h-full w-full object-cover" loading="lazy" />
                <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[10px] font-medium uppercase tracking-wider">
                  {t.platform}
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">N°{t.id} — {t.category}</p>
                  <h3 className="mt-1 font-display text-2xl">{t.title}</h3>
                </div>
                <button
                  onClick={() => handleDownload(t.id)}
                  disabled={busy === t.id}
                  className="shrink-0 rounded-full bg-foreground px-4 py-2 text-xs font-medium uppercase tracking-wider text-background hover:opacity-90 disabled:opacity-50"
                >
                  {busy === t.id ? "..." : "Baixar"}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
