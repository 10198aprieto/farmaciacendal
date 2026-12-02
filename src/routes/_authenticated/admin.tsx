import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { LogOut, Plus, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { serviceIcons } from "@/components/site/ServiceIcon";
import type { Contact, Hours } from "@/lib/content";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [{ title: "Panel | Farmacia Cendal" }, { name: "robots", content: "noindex" }],
  }),
  component: AdminPage,
});

const inp =
  "w-full rounded-xl border border-input bg-card px-3 py-2 text-sm outline-hidden focus:border-primary";
const btn =
  "inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60";
const ghost =
  "inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm text-destructive hover:bg-destructive/10";

function useRefresh() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: ["admin"] });
    qc.invalidateQueries({ queryKey: ["site-content"] });
    qc.invalidateQueries({ queryKey: ["article"] });
  };
}
function done(err: unknown, ok = "Cambios guardados") {
  if (err) toast.error("No se pudo guardar");
  else toast.success(ok);
}
function Card({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-border bg-card p-5">{children}</div>;
}

function AdminPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const role = useQuery({
    queryKey: ["admin", "role"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return { admin: false, email: "" };
      const { data } = await supabase.rpc("has_role", { _user_id: u.user.id, _role: "admin" });
      return { admin: !!data, email: u.user.email ?? "" };
    },
  });
  const signOut = async () => {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };
  if (role.isPending) return <p className="p-20 text-center text-muted-foreground">Cargando…</p>;
  return (
    <section className="mx-auto max-w-5xl px-5 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl">Panel de la farmacia</h1>
          <p className="text-sm text-muted-foreground">{role.data?.email}</p>
        </div>
        <button
          onClick={signOut}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm"
        >
          <LogOut className="h-4 w-4" /> Cerrar sesión
        </button>
      </div>
      {!role.data?.admin ? (
        <p className="mt-10 rounded-2xl bg-muted p-6">
          Esta cuenta no tiene acceso al panel. Entra con la cuenta de la farmacia.
        </p>
      ) : (
        <Tabs defaultValue="info" className="mt-8">
          <TabsList className="flex h-auto flex-wrap">
            <TabsTrigger value="info">Contacto y horario</TabsTrigger>
            <TabsTrigger value="services">Servicios</TabsTrigger>
            <TabsTrigger value="articles">Artículos</TabsTrigger>
            <TabsTrigger value="photos">Fotografías</TabsTrigger>
            <TabsTrigger value="notices">Avisos</TabsTrigger>
            <TabsTrigger value="messages">Mensajes</TabsTrigger>
          </TabsList>
          <TabsContent value="info">
            <InfoTab />
          </TabsContent>
          <TabsContent value="services">
            <ServicesTab />
          </TabsContent>
          <TabsContent value="articles">
            <ArticlesTab />
          </TabsContent>
          <TabsContent value="photos">
            <PhotosTab />
          </TabsContent>
          <TabsContent value="notices">
            <NoticesTab />
          </TabsContent>
          <TabsContent value="messages">
            <MessagesTab />
          </TabsContent>
        </Tabs>
      )}
    </section>
  );
}

function InfoTab() {
  const refresh = useRefresh();
  const q = useQuery({
    queryKey: ["admin", "settings"],
    queryFn: async () => (await supabase.from("site_settings").select("key,value")).data ?? [],
  });
  if (!q.data) return null;
  const contact = (q.data.find((r) => r.key === "contact")?.value ?? {}) as Contact;
  const hours = (q.data.find((r) => r.key === "hours")?.value ?? []) as Hours;
  return <InfoForm key={q.dataUpdatedAt} contact={contact} hours={hours} onSaved={refresh} />;
}
function InfoForm({
  contact: c0,
  hours: h0,
  onSaved,
}: {
  contact: Contact;
  hours: Hours;
  onSaved: () => void;
}) {
  const [c, setC] = useState(c0);
  const [h, setH] = useState(h0);
  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("site_settings").upsert([
        { key: "contact", value: c },
        { key: "hours", value: h },
      ]);
      if (error) throw error;
    },
    onSettled: (_d, e) => {
      done(e);
      onSaved();
    },
  });
  return (
    <div className="mt-6 space-y-5">
      <Card>
        <h2 className="text-xl">Contacto</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <input
            className={inp}
            value={c.address}
            onChange={(e) => setC({ ...c, address: e.target.value })}
            aria-label="Dirección"
          />
          <input
            className={inp}
            value={c.city}
            onChange={(e) => setC({ ...c, city: e.target.value })}
            aria-label="Localidad"
          />
          <input
            className={inp}
            value={c.phone}
            onChange={(e) => setC({ ...c, phone: e.target.value })}
            aria-label="Teléfono"
          />
        </div>
      </Card>
      <Card>
        <h2 className="text-xl">Horario</h2>
        <div className="mt-4 space-y-2">
          {h.map((r, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2">
              <input
                className={inp}
                value={r.day}
                onChange={(e) =>
                  setH(h.map((x, j) => (j === i ? { ...x, day: e.target.value } : x)))
                }
                aria-label="Días"
              />
              <input
                className={inp}
                value={r.time}
                onChange={(e) =>
                  setH(h.map((x, j) => (j === i ? { ...x, time: e.target.value } : x)))
                }
                aria-label="Horas"
              />
              <button
                className={ghost}
                onClick={() => setH(h.filter((_, j) => j !== i))}
                aria-label="Quitar fila"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button
            className="text-sm text-primary"
            onClick={() => setH([...h, { day: "", time: "" }])}
          >
            + Añadir fila
          </button>
        </div>
      </Card>
      <button className={btn} disabled={save.isPending} onClick={() => save.mutate()}>
        Guardar
      </button>
    </div>
  );
}

function ServicesTab() {
  const refresh = useRefresh();
  const q = useQuery({
    queryKey: ["admin", "services"],
    queryFn: async () => (await supabase.from("services").select("*").order("position")).data ?? [],
  });
  const add = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from("services")
        .insert({ title: "Nuevo servicio", position: (q.data?.length ?? 0) + 1 });
      if (error) throw error;
    },
    onSettled: (_d, e) => {
      done(e, "Servicio añadido");
      refresh();
    },
  });
  return (
    <div className="mt-6 space-y-4">
      {q.data?.map((s) => (
        <ServiceRow key={s.id + s.title} s={s} onChange={refresh} />
      ))}
      <button className={btn} onClick={() => add.mutate()}>
        <Plus className="h-4 w-4" /> Añadir servicio
      </button>
    </div>
  );
}
function ServiceRow({
  s,
  onChange,
}: {
  s: { id: string; icon: string; title: string; description: string; position: number };
  onChange: () => void;
}) {
  const [v, setV] = useState(s);
  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from("services")
        .update({ icon: v.icon, title: v.title, description: v.description, position: v.position })
        .eq("id", s.id);
      if (error) throw error;
    },
    onSettled: (_d, e) => {
      done(e);
      onChange();
    },
  });
  const del = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("services").delete().eq("id", s.id);
      if (error) throw error;
    },
    onSettled: (_d, e) => {
      done(e, "Servicio eliminado");
      onChange();
    },
  });
  return (
    <Card>
      <div className="grid gap-3 sm:grid-cols-[140px_1fr_90px]">
        <select
          className={inp}
          value={v.icon}
          onChange={(e) => setV({ ...v, icon: e.target.value })}
          aria-label="Icono"
        >
          {Object.keys(serviceIcons).map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
        <input
          className={inp}
          value={v.title}
          onChange={(e) => setV({ ...v, title: e.target.value })}
          aria-label="Título"
        />
        <input
          className={inp}
          type="number"
          value={v.position}
          onChange={(e) => setV({ ...v, position: Number(e.target.value) })}
          aria-label="Orden"
        />
      </div>
      <textarea
        className={`${inp} mt-3`}
        rows={2}
        value={v.description}
        onChange={(e) => setV({ ...v, description: e.target.value })}
        aria-label="Descripción"
      />
      <div className="mt-3 flex gap-2">
        <button className={btn} onClick={() => save.mutate()} disabled={save.isPending}>
          Guardar
        </button>
        <button
          className={ghost}
          onClick={() => confirm("¿Eliminar este servicio?") && del.mutate()}
        >
          <Trash2 className="h-4 w-4" /> Eliminar
        </button>
      </div>
    </Card>
  );
}

type Art = {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  body: string;
  image_url: string | null;
  published: boolean;
};
function ArticlesTab() {
  const refresh = useRefresh();
  const q = useQuery({
    queryKey: ["admin", "articles"],
    queryFn: async () =>
      (await supabase.from("articles").select("*").order("created_at", { ascending: false }))
        .data ?? [],
  });
  const add = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from("articles")
        .insert({ title: "Nuevo artículo", slug: `articulo-${Date.now()}`, published: false });
      if (error) throw error;
    },
    onSettled: (_d, e) => {
      done(e, "Borrador creado");
      refresh();
    },
  });
  return (
    <div className="mt-6 space-y-4">
      <button className={btn} onClick={() => add.mutate()}>
        <Plus className="h-4 w-4" /> Nuevo artículo
      </button>
      {q.data?.map((a) => (
        <ArticleRow key={a.id + a.title} a={a} onChange={refresh} />
      ))}
    </div>
  );
}
function ArticleRow({ a, onChange }: { a: Art; onChange: () => void }) {
  const [v, setV] = useState(a);
  const [open, setOpen] = useState(false);
  const save = useMutation({
    mutationFn: async () => {
      const slug = v.slug
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const { error } = await supabase
        .from("articles")
        .update({
          slug,
          category: v.category,
          title: v.title,
          excerpt: v.excerpt,
          body: v.body,
          image_url: v.image_url || null,
          published: v.published,
        })
        .eq("id", a.id);
      if (error) throw error;
    },
    onSettled: (_d, e) => {
      done(e);
      onChange();
    },
  });
  const del = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("articles").delete().eq("id", a.id);
      if (error) throw error;
    },
    onSettled: (_d, e) => {
      done(e, "Artículo eliminado");
      onChange();
    },
  });
  return (
    <Card>
      <button
        className="flex w-full items-center justify-between text-left"
        onClick={() => setOpen(!open)}
      >
        <span className="font-semibold">{a.title}</span>
        <span className="text-xs text-muted-foreground">
          {a.published ? "Publicado" : "Borrador"}
        </span>
      </button>
      {open && (
        <div className="mt-4 space-y-3">
          <input
            className={inp}
            value={v.title}
            onChange={(e) => setV({ ...v, title: e.target.value })}
            placeholder="Título"
            aria-label="Título"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              className={inp}
              value={v.category}
              onChange={(e) => setV({ ...v, category: e.target.value })}
              placeholder="Categoría"
              aria-label="Categoría"
            />
            <input
              className={inp}
              value={v.slug}
              onChange={(e) => setV({ ...v, slug: e.target.value })}
              placeholder="direccion-del-articulo"
              aria-label="Dirección web"
            />
          </div>
          <input
            className={inp}
            value={v.excerpt}
            onChange={(e) => setV({ ...v, excerpt: e.target.value })}
            placeholder="Resumen"
            aria-label="Resumen"
          />
          <input
            className={inp}
            value={v.image_url ?? ""}
            onChange={(e) => setV({ ...v, image_url: e.target.value })}
            placeholder="Enlace de imagen (opcional; puedes copiarlo de Fotografías)"
            aria-label="Imagen"
          />
          <textarea
            className={inp}
            rows={8}
            value={v.body}
            onChange={(e) => setV({ ...v, body: e.target.value })}
            placeholder="Texto (separa párrafos con una línea en blanco)"
            aria-label="Texto"
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={v.published}
              onChange={(e) => setV({ ...v, published: e.target.checked })}
            />{" "}
            Publicado
          </label>
          <div className="flex gap-2">
            <button className={btn} onClick={() => save.mutate()} disabled={save.isPending}>
              Guardar
            </button>
            <button
              className={ghost}
              onClick={() => confirm("¿Eliminar este artículo?") && del.mutate()}
            >
              <Trash2 className="h-4 w-4" /> Eliminar
            </button>
          </div>
        </div>
      )}
    </Card>
  );
}

function PhotosTab() {
  const refresh = useRefresh();
  const [busy, setBusy] = useState(false);
  const q = useQuery({
    queryKey: ["admin", "photos"],
    queryFn: async () => (await supabase.from("photos").select("*").order("position")).data ?? [],
  });
  const upload = async (file: File, caption: string) => {
    setBusy(true);
    const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, "_")}`;
    const up = await supabase.storage.from("site-photos").upload(path, file);
    if (up.error) {
      setBusy(false);
      toast.error("No se pudo subir la foto");
      return;
    }
    const signed = await supabase.storage
      .from("site-photos")
      .createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
    const { error } = await supabase.from("photos").insert({
      url: signed.data?.signedUrl ?? "",
      path,
      caption,
      position: (q.data?.length ?? 0) + 1,
    });
    setBusy(false);
    done(error, "Foto añadida");
    refresh();
  };
  const del = async (id: string, path: string | null) => {
    if (!confirm("¿Eliminar esta foto?")) return;
    if (path) await supabase.storage.from("site-photos").remove([path]);
    const { error } = await supabase.from("photos").delete().eq("id", id);
    done(error, "Foto eliminada");
    refresh();
  };
  return (
    <div className="mt-6 space-y-5">
      <Card>
        <form
          className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const file = f.get("file");
            if (file instanceof File && file.size > 0) {
              upload(file, String(f.get("caption") ?? ""));
              e.currentTarget.reset();
            }
          }}
        >
          <input
            name="file"
            type="file"
            accept="image/*"
            className="text-sm"
            aria-label="Foto"
            required
          />
          <input
            name="caption"
            className={inp}
            placeholder="Descripción (p. ej. Fachada)"
            aria-label="Descripción"
          />
          <button className={btn} disabled={busy}>
            {busy ? "Subiendo…" : "Subir foto"}
          </button>
        </form>
        <p className="mt-2 text-xs text-muted-foreground">Las fotos aparecen en «La farmacia».</p>
      </Card>
      <div className="grid gap-4 sm:grid-cols-3">
        {q.data?.map((p) => (
          <div key={p.id} className="overflow-hidden rounded-2xl border border-border bg-card">
            <img src={p.url} alt={p.caption} className="aspect-[4/3] w-full object-cover" />
            <div className="flex items-center justify-between gap-2 p-3 text-sm">
              <span className="truncate">{p.caption || "Sin descripción"}</span>
              <button
                className={ghost}
                onClick={() => del(p.id, p.path)}
                aria-label="Eliminar foto"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <button
              className="w-full border-t border-border p-2 text-xs text-primary"
              onClick={() => {
                navigator.clipboard.writeText(p.url);
                toast.success("Enlace copiado");
              }}
            >
              Copiar enlace
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function NoticesTab() {
  const refresh = useRefresh();
  const [t, setT] = useState("");
  const [b, setB] = useState("");
  const q = useQuery({
    queryKey: ["admin", "notices"],
    queryFn: async () =>
      (await supabase.from("notices").select("*").order("created_at", { ascending: false })).data ??
      [],
  });
  const add = async () => {
    if (t.trim().length < 2) {
      toast.error("Escribe un título");
      return;
    }
    const { error } = await supabase.from("notices").insert({ title: t.trim(), body: b.trim() });
    done(error, "Aviso publicado");
    setT("");
    setB("");
    refresh();
  };
  const toggle = async (id: string, active: boolean) => {
    const { error } = await supabase.from("notices").update({ active }).eq("id", id);
    done(error);
    refresh();
  };
  const del = async (id: string) => {
    const { error } = await supabase.from("notices").delete().eq("id", id);
    done(error, "Aviso eliminado");
    refresh();
  };
  return (
    <div className="mt-6 space-y-4">
      <Card>
        <p className="text-sm text-muted-foreground">
          El aviso activo más reciente se muestra en una franja en lo alto de la web.
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_2fr_auto]">
          <input
            className={inp}
            value={t}
            onChange={(e) => setT(e.target.value)}
            placeholder="Título (p. ej. Horario de Navidad)"
            aria-label="Título del aviso"
          />
          <input
            className={inp}
            value={b}
            onChange={(e) => setB(e.target.value)}
            placeholder="Detalle"
            aria-label="Detalle del aviso"
          />
          <button className={btn} onClick={add}>
            Publicar
          </button>
        </div>
      </Card>
      {q.data?.map((n) => (
        <Card key={n.id}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold">{n.title}</p>
              <p className="text-sm text-muted-foreground">{n.body}</p>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={n.active}
                  onChange={(e) => toggle(n.id, e.target.checked)}
                />{" "}
                Activo
              </label>
              <button className={ghost} onClick={() => del(n.id)} aria-label="Eliminar aviso">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

function MessagesTab() {
  const refresh = useRefresh();
  const q = useQuery({
    queryKey: ["admin", "messages"],
    queryFn: async () =>
      (
        await supabase
          .from("contact_messages")
          .select("*")
          .order("created_at", { ascending: false })
      ).data ?? [],
  });
  const del = async (id: string) => {
    if (!confirm("¿Eliminar este mensaje?")) return;
    const { error } = await supabase.from("contact_messages").delete().eq("id", id);
    done(error, "Mensaje eliminado");
    refresh();
  };
  if (q.data?.length === 0)
    return <p className="mt-6 text-muted-foreground">Aún no hay mensajes.</p>;
  return (
    <div className="mt-6 space-y-4">
      {q.data?.map((m) => (
        <Card key={m.id}>
          <div className="flex justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold">{m.subject}</p>
              <p className="text-sm text-muted-foreground">
                {m.name} ·{" "}
                <a className="text-primary" href={`mailto:${m.email}`}>
                  {m.email}
                </a>{" "}
                · {new Date(m.created_at).toLocaleString("es-ES")}
              </p>
            </div>
            <button className={ghost} onClick={() => del(m.id)} aria-label="Eliminar mensaje">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm">{m.message}</p>
        </Card>
      ))}
    </div>
  );
}
