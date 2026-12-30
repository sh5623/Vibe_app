// Stillflow 0.12.3, build 31. Fictional sessions from web/e2e/support/fixtures.mjs.
// All times are relative to the instant this tab opened.
export function samples(language, checked) {
  const ko = language === "ko";
  const t = (a, b) => (ko ? a : b);
  function row(provider, client, state, title, project, mins) {
    return {
      id: provider + ":example-012" + mins,
      sources: [provider],
      client,
      title,
      project,
      state,
      sessionStarted: checked - (mins <= 7 ? 65 - 5 * mins : mins + 25) * 60000,
      started: checked - (mins <= 7 ? 20 - 1.5 * mins : mins + 8) * 60000,
      updated: checked - mins * 60000,
    };
  }
  const rows = [
    {
      ...row(
        "codex",
        "codex-app",
        "reply",
        t("모바일 결제 화면 수정", "Mobile checkout layout"),
        "storefront",
        1,
      ),
      questions: [
        {
          title: t(
            "모바일에서 결제 버튼을 어디에 둘까요?",
            "Where should the checkout button go on mobile?",
          ),
          options: [
            t("화면 하단에 고정", "Pin it to the bottom"),
            t("주문 요약 바로 아래", "Below the order summary"),
          ],
          recommended: [0],
        },
      ],
      canOpen: true,
    },
    row(
      "claude",
      "terminal",
      "running",
      t("검색 필터 접근성 개선", "Improve keyboard navigation"),
      "catalog",
      2,
    ),
    row(
      "gemini",
      "terminal",
      "running",
      t("장바구니 수량 변경 테스트", "Test cart quantity updates"),
      "storefront",
      3,
    ),
    row(
      "grok",
      "terminal",
      "done",
      t("다크 모드 색상 정리", "Update dark mode colors"),
      "design-system",
      7,
    ),
  ];
  const history = [
    row(
      "claude",
      "terminal",
      "done",
      t("배송지 입력 폼 검증", "Validate delivery addresses"),
      "storefront",
      24,
    ),
    row(
      "codex",
      "codex-app",
      "done",
      t("상품 목록 정렬 수정", "Fix product sorting"),
      "catalog",
      43,
    ),
    row(
      "gemini",
      "terminal",
      "past",
      t("결제 단계 간격 점검", "Review checkout spacing"),
      "design-system",
      76,
    ),
    row(
      "grok",
      "terminal",
      "done",
      t("상품 카드 여백 통일", "Align product card spacing"),
      "catalog",
      115,
    ),
  ];
  return { rows, history };
}
