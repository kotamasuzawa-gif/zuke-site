"use client";

// 2026-12-13: 全ページ共通。BASE ショップ（shop.zukeplants.com / zukeplants.base.shop）と
// 自社の /go/base/<itemId> 中継への <a> クリックを base_click として送る。
// preventDefault は呼ばない。gtag が無い・例外でもリンク遷移はそのまま進む。

import { useEffect } from "react";
import { BASE_CLICK_EVENT, baseClickParams, baseClickPayload, isPrimaryClick } from "@/app/lib/baseClick";

function sendBaseClick(payload: Record<string, string>) {
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", BASE_CLICK_EVENT, payload);
}

export default function BaseClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      try {
        if (!isPrimaryClick(event.type, event.button)) return;
        if (event.defaultPrevented) return;
        const node = event.target;
        const el = node instanceof Element ? node : node instanceof Node ? node.parentElement : null;
        const anchor = el?.closest("a");
        if (!anchor || !anchor.hasAttribute("href")) return;
        const params = baseClickParams({
          href: anchor.getAttribute("href") ?? "",
          linkText: anchor.textContent,
          ariaLabel: anchor.getAttribute("aria-label"),
          pagePath: window.location.pathname,
          pageSearch: window.location.search,
          base: window.location.href,
        });
        if (!params) return;
        sendBaseClick(baseClickPayload(params));
      } catch {
        // 計測の失敗で他のクリック処理や遷移を止めない
      }
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, []);

  return null;
}
