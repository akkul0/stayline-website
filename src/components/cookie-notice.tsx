"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

const KEY = "sl-cookie-notice";
const EVENT = "sl-cookie-notice";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}
let closedNow = false; // depolama kapalıysa bile bu ziyarette yeniden çıkmasın
function isClosed() {
  try {
    return closedNow || localStorage.getItem(KEY) === "1";
  } catch {
    return closedNow;
  }
}

/**
 * Yalnızca zorunlu ve işlevsel çerez kullandığımız için onay istemez, bilgi
 * verir. İzleme ya da analiz aracı eklenirse bunun yerine, araç yüklenmeden
 * önce kabul/ret soran bir pencere gerekir.
 */
export function CookieNotice() {
  const t = useTranslations("cookieNotice");
  const closed = useSyncExternalStore(subscribe, isClosed, () => true);
  if (closed) return null;

  return (
    <aside
      aria-label={t("label")}
      className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-xl flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-border-strong bg-surface-1 px-5 py-4 shadow-[var(--elev-lg)] sm:left-6 sm:right-auto sm:bottom-6 sm:flex-nowrap"
    >
      <p className="text-sm leading-relaxed text-text-body">
        {t("text")}{" "}
        <Link href="/cookies" className="text-brand underline underline-offset-2">{t("link")}</Link>
      </p>
      <Button
        size="sm"
        variant="secondary"
        className="shrink-0"
        onClick={() => {
          closedNow = true;
          try {
            localStorage.setItem(KEY, "1");
          } catch {
            /* depolama kapalı */
          }
          window.dispatchEvent(new Event(EVENT));
        }}
      >
        {t("close")}
      </Button>
    </aside>
  );
}
