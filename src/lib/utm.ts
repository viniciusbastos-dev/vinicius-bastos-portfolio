import type { Locale } from "../i18n/ui";

/**
 * Marca um link externo com UTM, para o tráfego vindo do portfólio aparecer
 * no analytics de cada produto (ex.: utm_source=viniciusbastos.dev).
 *
 * - utm_source:   viniciusbastos.dev
 * - utm_medium:   referral
 * - utm_campaign: portfolio
 * - utm_content:  de qual página e idioma veio o clique (ex.: projeto-pt)
 */
export function withUtm(url: string, { locale, placement }: { locale: Locale; placement: string }) {
  const u = new URL(url);
  u.searchParams.set("utm_source", "viniciusbastos.dev");
  u.searchParams.set("utm_medium", "referral");
  u.searchParams.set("utm_campaign", "portfolio");
  u.searchParams.set("utm_content", `${placement}-${locale}`);
  return u.href;
}
