import { MEMBERS_OFFER_HREF } from "@/app/lib/membersOffer";

// トップの商品一覧のすぐ下。卸売案内と同じ枠線ボタン・字間で、今の LP に合わせる。
export function MembersDiscountBand() {
  return (
    <section
      aria-labelledby="members-offer-heading"
      className="px-6 py-14 border-t border-gray-100 bg-[#fafaf8]"
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2
          id="members-offer-heading"
          className="text-[15px] font-bold tracking-[0.1em] leading-relaxed text-[#222]"
        >
          植欲マップのメンバーズなら、ZUKEの商品が5%オフ
        </h2>
        <p className="mt-5 text-[13px] leading-loose text-gray-600">
          アプリのメンバーズ画面に毎月のクーポンコードがあります。BASEのお会計で入力してください。
        </p>
        <a
          href={MEMBERS_OFFER_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center justify-center px-8 py-3 border border-[#222] text-[13px] tracking-[0.15em] text-[#222] hover:bg-[#222] hover:text-white transition-colors"
        >
          植欲マップのメンバーズを見る
        </a>
      </div>
    </section>
  );
}
