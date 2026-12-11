export function readEnv(name: string): string | undefined {
  const fromVite = (import.meta.env as Record<string, string | undefined>)[name];
  const fromProcess = typeof process !== 'undefined' ? process.env?.[name] : undefined;
  return fromVite || fromProcess || undefined;
}
