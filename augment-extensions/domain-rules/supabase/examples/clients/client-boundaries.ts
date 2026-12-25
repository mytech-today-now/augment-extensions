// Static example only. No SDK is imported and no network request is made.

type PublicClientConfig = {
  projectUrl: string;
  publishableKey: string;
};

type ServerOnlyConfig = {
  projectUrl: string;
  secretKey: string;
};

function createPublicClient(config: PublicClientConfig) {
  // Replace with the chosen SDK's browser client in the consuming project.
  // Values bundled here are public. RLS and grants still define allowed data.
  return { projectUrl: config.projectUrl, publishableKey: config.publishableKey };
}

function createPrivilegedClient(config: ServerOnlyConfig) {
  // Keep this function in a trusted server runtime.
  // Never pass its result, config, or secret key to browser or mobile code.
  return { projectUrl: config.projectUrl, secretKey: config.secretKey };
}

void createPublicClient;
void createPrivilegedClient;

// Supply values through the consuming project's configuration system:
// PUBLIC_SUPABASE_URL=https://PROJECT_URL_PLACEHOLDER.invalid
// PUBLIC_SUPABASE_PUBLISHABLE_KEY=PUBLIC_KEY_PLACEHOLDER
// SUPABASE_SECRET_KEY=SERVER_SECRET_PLACEHOLDER
//
// The public prefix is framework-specific. Confirm which variables are exposed
// to client bundles. Never mark the secret variable as public.
