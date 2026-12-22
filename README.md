# StayLine — Marketing Website

Public marketing site for **StayLine** (hotel WhatsApp guest-management platform) at
[stayline.net](https://stayline.net). Separate from the product/admin app.

- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
  Framer Motion · next-intl (TR/EN) · next-themes (light/dark)
- **Pages:** `/`, `/features`, `/contact`, `/faq`, `/privacy`, `/terms`, `/data-deletion`
- **Languages:** Turkish (default, unprefixed URLs) + English (`/en/...`)

## Develop

```bash
pnpm install
pnpm dev     # http://localhost:3002
pnpm build
pnpm lint
```

## Clean legal URLs (Meta WhatsApp review)

Legal pages resolve at the apex with **no locale prefix** for the default (TR) locale:

- `stayline.net/privacy` · `stayline.net/terms` · `stayline.net/data-deletion`

English equivalents live at `stayline.net/en/privacy`, etc. Both are stable and crawlable.
This is driven by next-intl `localePrefix: 'as-needed'` in `src/i18n/routing.ts` and the
rewrite layer in `src/proxy.ts` (Next 16's renamed middleware convention) — do not exclude
these paths from the proxy matcher.

## Logo

The real logo is not ready yet. A single swappable placeholder lives in
[`src/components/logo.tsx`](src/components/logo.tsx). Replace `PlaceholderMark` there and the
whole site updates.

## Yayın (Hostinger)

`main` dalına gönderilen her değişiklik Hostinger tarafından derlenip stayline.net'te yayınlanır.
Demo formu `src/lib/api-url.ts` içindeki sunucuya bağlanır; adres değişirse
`NEXT_PUBLIC_STAYLINE_API_URL` ile verilip yeniden derlenmelidir.

`/privacy`, `/terms` ve `/data-deletion` adresleri Meta incelemesinde kayıtlıdır, değiştirilmemeli.

## Yasal metinler

- Metinler: `src/messages/{tr,en}.json` → `legal`. Değişince `lastUpdated` tarihini de güncelleyin.
- İşletenin adresi, telefonu, KEP'i ve vergi numarası: `src/lib/site.ts` → `LEGAL_ENTITY`.
- Saklama süreleri sunucudaki `src/modules/privacy/retention.ts` ile aynı olmalı.
- Yeni bir çerez, analiz aracı ya da veri alan sağlayıcı eklenirse önce metinler güncellenir. İzleme
  aracı için bugünkü bilgilendirme yetmez; araç yüklenmeden önce kabul/ret sorulmalıdır.
