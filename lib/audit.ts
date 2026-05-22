import { createClient } from "@/lib/supabase/server";

export async function writeAuditLog(input: {
  actorType: string;
  actorId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  beforeData?: any;
  afterData?: any;
  metadata?: any;
}) {
  const supabase = await createClient();

  await supabase.from("audit_logs").insert({
    actor_type: input.actorType,
    actor_id: input.actorId ?? null,
    action: input.action,
    entity_type: input.entityType,
    entity_id: input.entityId ?? null,
    before_data: input.beforeData ?? null,
    after_data: input.afterData ?? null,
    metadata: input.metadata ?? null
  });
}
