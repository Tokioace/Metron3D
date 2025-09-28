export function getEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing env var: ${name}`);
  }
  return value;
}

export const ENV = {
  SUPABASE_URL: getEnv('NEXT_PUBLIC_SUPABASE_URL'),
  SUPABASE_ANON_KEY: getEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY'),
  SUPABASE_SERVICE_ROLE_KEY: getEnv('SUPABASE_SERVICE_ROLE_KEY'),
  SUPABASE_PHOTOS_BUCKET: getEnv('SUPABASE_PHOTOS_BUCKET', 'photos'),
  SUPABASE_DELIVERABLES_BUCKET: getEnv('SUPABASE_DELIVERABLES_BUCKET', 'deliverables'),
  STRIPE_PUBLISHABLE_KEY: getEnv('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY'),
  STRIPE_SECRET_KEY: getEnv('STRIPE_SECRET_KEY'),
  STRIPE_WEBHOOK_SECRET: getEnv('STRIPE_WEBHOOK_SECRET'),
  APP_URL: getEnv('NEXT_PUBLIC_APP_URL', 'http://localhost:3000'),
};

