import { MEMBERS_OFFER_HREF } from "@/app/lib/membersOffer";

// 全商品ページ共通。価格と購入ボタンの近くに小さく1行。コードは載せない。
export function MembersDiscountNote() {
  return (
    <p className="mt-3 text-xs leading-relaxed text-gray-500">
      <a
        href={MEMBERS_OFFER_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4 decoration-gray-300 hover:text-[#222]"
      >
        植欲マップのメンバーズは5%オフ（コードはアプリで確認）
      </a>
    </p>
  );
}
