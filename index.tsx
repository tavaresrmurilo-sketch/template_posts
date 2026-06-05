import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import t1 from "@/assets/template-1.jpg";
import t2 from "@/assets/template-2.jpg";
import t3 from "@/assets/template-3.jpg";
import t4 from "@/assets/template-4.jpg";
import t5 from "@/assets/template-5.jpg";
import t6 from "@/assets/template-6.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

type Platform = "Todos" | "Instagram" | "TikTok" | "Empresas";

type Template = {
  id: string;
  title: string;
  platform: Exclude<Platform, "Todos">;
  category: string;
  price: number;
  img: string;
  ratio: "1/1" | "9/16";
};

const TEMPLATES: Template[] = [
  { id: "001", title: "Fashion Statement", platform: "Instagram", category: "Lifestyle", price: 19, img: t1, ratio: "1/1" },
  { id: "002", title: "Silent Story", platform: "TikTok", category: "Storytelling", price: 24, img: t2, ratio: "9/16" },
  { id: "003", title: "Quiet Quote", platform: "Instagram", category: "Citações", price: 15, img: t3, ratio: "1/1" },
  { id: "004", title: "Sale 50", platform: "Empresas", category: "Promoção", price: 29, img: t4, ratio: "1/1" },
  { id: "005", title: "Reel Cover", platform: "TikTok", category: "Capas", price: 22, img: t5, ratio: "9/16" },
  { id: "006", title: "Brush Brand", platform: "Empresas", category: "Branding", price: 27, img: t6, ratio: "1/1" },
  { id: "007", title: "Editorial Drop", platform: "Instagram", category: "Carrossel", price: 32, img: t1, ratio: "1/1" },
  { id: "008", title: "Vertical Manifesto", platform: "TikTok", category: "Manifesto", price: 18, img: t2, ratio: "9/16" },
  { id: "009", title: "Press Release", platform: "Empresas", category: "Comunicado", price: 25, img: t6, ratio: "1/1" },
];

function Index() {
  const [filter, setFilter] = useState<Platform>("Todos");
  const items = filter === "Todos" ? TEMPLATES : TEMPLATES.filter((t) => t.platform === filter);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Marquee />
      <section id="catalogo" className="border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-24">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">02 — Catálogo</p>
              <h2 className="mt-3 font-display text-5xl md:text-7xl">
                Templates<br />que falam alto.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["Todos", "Instagram", "TikTok", "Empresas"] as Platform[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setFilter(p)}
                  className={`rounded-full border px-5 py-2 text-sm font-medium uppercase tracking-wider transition ${
                    filter === p
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-transparent text-foreground hover:border-foreground"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((t) => (
              <TemplateCard key={t.id} t={t} />
            ))}
          </div>
        </div>
      </section>
      <Pricing />
      <Footer />
    </div>
  );
}

function Header() {
  const [authed, setAuthed] = useState(false);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setAuthed(!!data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setAuthed(!!s));
    return () => sub.subscription.unsubscribe();
  }, []);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-2xl tracking-tight">TIPO/</Link>
        <nav className="hidden gap-8 text-sm uppercase tracking-wider md:flex">
          <a href="#catalogo" className="hover:opacity-60">Catálogo</a>
          <a href="#planos" className="hover:opacity-60">Planos</a>
          {authed && <Link to="/biblioteca" className="hover:opacity-60">Biblioteca</Link>}
        </nav>
        <Link
          to={authed ? "/biblioteca" : "/auth"}
          className="rounded-full bg-foreground px-5 py-2 text-sm font-medium uppercase tracking-wider text-background hover:opacity-90"
        >
          {authed ? "Baixar" : "Entrar"}
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 pb-20 pt-16 md:pb-32 md:pt-24">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">01 — Banco de Templates</p>
        <h1 className="mt-6 font-display text-[clamp(3rem,11vw,11rem)] leading-[0.85] tracking-tight">
          POSTS<br />
          QUE NÃO<br />
          <span className="italic font-normal" style={{ fontFamily: "'Hind', sans-serif", fontWeight: 300 }}>passam</span> BATIDO.
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-[1.5fr_1fr] md:gap-16">
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Um banco curado de templates editoriais para Instagram, TikTok e empresas.
            Baixe avulso ou assine para acesso ilimitado a todos os arquivos.
          </p>
          <div className="flex flex-col gap-3 self-end">
            <a href="#catalogo" className="inline-flex items-center justify-center rounded-full bg-foreground px-8 py-4 text-sm font-medium uppercase tracking-wider text-background hover:opacity-90">
              Ver catálogo →
            </a>
            <a href="#planos" className="inline-flex items-center justify-center rounded-full border border-foreground px-8 py-4 text-sm font-medium uppercase tracking-wider hover:bg-foreground hover:text-background">
              Planos & preços
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Instagram", "•", "TikTok", "•", "Reels", "•", "Carrosséis", "•", "Stories", "•", "Empresas", "•", "Branding", "•"];
  const line = [...words, ...words, ...words, ...words];
  return (
    <div className="overflow-hidden border-y border-border bg-foreground py-6 text-background">
      <div className="ticker-track flex w-max gap-10 whitespace-nowrap font-display text-3xl md:text-5xl">
        {line.map((w, i) => (
          <span key={i} className="shrink-0">{w}</span>
        ))}
      </div>
    </div>
  );
}

function TemplateCard({ t }: { t: Template }) {
  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-secondary" style={{ aspectRatio: t.ratio.replace("/", " / ") }}>
        <img
          src={t.img}
          alt={t.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[10px] font-medium uppercase tracking-wider">
          {t.platform}
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">N°{t.id} — {t.category}</p>
          <h3 className="mt-1 font-display text-2xl">{t.title}</h3>
        </div>
        <div className="text-right shrink-0">
          <p className="font-display text-xl">R${t.price}</p>
          <Link to="/auth" className="mt-1 inline-block text-[10px] uppercase tracking-wider underline underline-offset-4 hover:no-underline">
            Baixar
          </Link>
        </div>
      </div>
    </article>
  );
}

function Pricing() {
  return (
    <section id="planos" className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-32">
        <p className="text-xs uppercase tracking-[0.3em] opacity-60">03 — Planos</p>
        <h2 className="mt-3 font-display text-5xl md:text-8xl">
          Escolha como<br />comprar.
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <PlanCard
            tag="Avulso"
            price="R$15+"
            sub="por template"
            features={["Compra individual", "Download imediato", "Licença para 1 marca", "Atualizações grátis"]}
            cta="Ver catálogo"
            href="#catalogo"
          />
          <PlanCard
            highlight
            tag="Mensal"
            price="R$49"
            sub="por mês"
            features={["Acesso a todos os templates", "Novos drops semanais", "Suporte por e-mail", "Cancele quando quiser"]}
            cta="Assinar mensal"
            href="#"
          />
          <PlanCard
            tag="Anual"
            price="R$399"
            sub="por ano · 2 meses grátis"
            features={["Tudo do mensal", "Acesso antecipado", "Pedidos sob demanda", "Licença comercial estendida"]}
            cta="Assinar anual"
            href="#"
          />
        </div>
      </div>
    </section>
  );
}

function PlanCard({
  tag, price, sub, features, cta, href, highlight,
}: {
  tag: string; price: string; sub: string; features: string[]; cta: string; href: string; highlight?: boolean;
}) {
  return (
    <div
      className={`flex flex-col justify-between rounded-lg border p-8 ${
        highlight ? "border-background bg-background text-foreground" : "border-background/20"
      }`}
    >
      <div>
        <p className="text-xs uppercase tracking-[0.25em] opacity-70">{tag}</p>
        <p className="mt-6 font-display text-6xl">{price}</p>
        <p className="mt-1 text-sm opacity-70">{sub}</p>
        <ul className="mt-8 space-y-3 text-sm">
          {features.map((f) => (
            <li key={f} className="flex gap-3">
              <span>→</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
      <a
        href={href}
        className={`mt-10 inline-flex items-center justify-center rounded-full px-6 py-4 text-sm font-medium uppercase tracking-wider ${
          highlight
            ? "bg-foreground text-background hover:opacity-90"
            : "border border-background hover:bg-background hover:text-foreground"
        }`}
      >
        {cta} →
      </a>
    </div>
  );
}

function Footer() {
  return (
    <footer id="sobre" className="border-t border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl md:text-5xl">Templates que poupam horas — e parecem feitos à mão.</p>
          </div>
          <div className="text-sm">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">Navegar</p>
            <ul className="space-y-2">
              <li><a href="#catalogo" className="hover:underline">Catálogo</a></li>
              <li><a href="#planos" className="hover:underline">Planos</a></li>
              <li><a href="#" className="hover:underline">Drops</a></li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">Contato</p>
            <ul className="space-y-2">
              <li>ola@tipo.studio</li>
              <li>@tipo.studio</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Tipo Studio. Todos os direitos reservados.</p>
          <p>Feito com cuidado tipográfico.</p>
        </div>
      </div>
    </footer>
  );
}
