import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

export const getDownloadUrl = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => z.object({ templateId: z.string().min(1).max(64) }).parse(data))
  .handler(async ({ data, context }) => {
    const { supabase } = context;

    const { data: tpl, error: tplErr } = await supabase
      .from("templates")
      .select("file_path, title")
      .eq("id", data.templateId)
      .maybeSingle();

    if (tplErr || !tpl) {
      throw new Error("Template não encontrado");
    }

    const { data: signed, error: signErr } = await supabase.storage
      .from("templates")
      .createSignedUrl(tpl.file_path, 60, { download: tpl.file_path });

    if (signErr || !signed) {
      throw new Error("Não foi possível gerar o link de download");
    }

    return { url: signed.signedUrl, title: tpl.title };
  });
