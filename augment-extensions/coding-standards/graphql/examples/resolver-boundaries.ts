export interface Project {
  id: string;
  tenantId: string;
  name: string;
  billingEmail: string | null;
}

export interface Principal {
  subjectId: string;
  tenantId: string;
}

export interface BatchLoader<Key, Value> {
  load(key: Key, signal: AbortSignal): Promise<Value>;
}

export interface RequestContext {
  principal: Principal | null;
  signal: AbortSignal;
  projectById: BatchLoader<{ id: string; tenantId: string }, Project | null>;
  canReadBillingEmail(principal: Principal, project: Project): boolean;
}

function requirePrincipal(principal: Principal | null): Principal {
  if (!principal) {
    throw new Error("Authentication required");
  }
  return principal;
}

export async function resolveProject(
  _parent: unknown,
  args: { id: string },
  context: RequestContext
): Promise<Project | null> {
  const principal = requirePrincipal(context.principal);
  if (context.signal.aborted) {
    throw new Error("Request cancelled");
  }

  return context.projectById.load(
    { id: args.id, tenantId: principal.tenantId },
    context.signal
  );
}

export function resolveBillingEmail(
  project: Project,
  _args: Record<string, never>,
  context: RequestContext
): string | null {
  const principal = requirePrincipal(context.principal);
  if (project.tenantId !== principal.tenantId) {
    return null;
  }
  if (!context.canReadBillingEmail(principal, project)) {
    return null;
  }
  return project.billingEmail;
}
