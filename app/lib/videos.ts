// カテゴリページの動画（ホームのトップでもランダムに1本出す: 2026-10-18 増澤さん）
// 2026-12-30: hanging / tool-tools を新ロゴ・6色版へ差し替え。ファイル名はキャッシュ回避のため -v2。
// 廃番商品が映る climb（上り棒組み立て）動画は掲載しない。
export const CATEGORY_VIDEOS: Record<string, { src: string; poster: string; label: string; caption?: string }> = {
  hanging: { src: "/video/hanging-v2.mp4", poster: "/video/hanging-poster-v2.jpg", label: "六角形ハンギング鉢にシールドを差し込み、S字フックで吊るす映像" },
  tool: { src: "/video/tool-tools-v2.mp4", poster: "/video/tool-tools-poster-v2.jpg", label: "ミニ土入れスコップとソイルスティックが回転して形と色を見せる映像" },
};
