/**
 * 스토리보드 0.9를 반영하며 마크업·스타일·문구가 바뀐 퍼블 화면과 새로 만든 화면에 들어오면 바뀐 곳을 팝업으로 알려 준다.
 * - 퍼블 목록(kbPubList.html)에서 파란 글씨로 표시한 화면과 같은 목록이다.
 * - 항목에 선택자가 있으면 누를 때 팝업을 닫고 그 부분을 잠깐 강조한다.
 * - [확인 완료]는 퍼블 목록의 체크박스와 같은 저장소(localStorage kbPubListChecked09)에 저장한다.
 * - 팝업을 닫은 뒤에는 오른쪽 아래 [바뀐 곳] 버튼으로 다시 연다.
 */
(function () {
  // [문구, 강조할 선택자(없으면 생략)]
  // 스토리보드 0.9(2026.11.25) 반영분만 표시한다. 0.7 반영분 표시는 지웠다 (2026-11-30 사용자 요청, 0.6 까지는 2026-10-28 에 지움).
  var NOTES = {
    'auth_security.html': [["KB국민인증서 관리 설명 앞에 '스타뱅킹에서' (0.9 224p)", '.item-desc']],
    'auto_charge_withdraw_setting.html': [
      [
        "자동 출금이 켜져 있으면 '현재 보유 한도 n원으로 이용 중이에요.' (천 단위 쉼표, 0.9 215p)",
        '.auto-setting-list',
      ],
    ],
    'bizHistoryDetail.html': [
      [
        "'환불하기' 터치 시 '환불 유형 선택' 바텀시트 (0.8 의 '고객 환불을 진행하시겠어요?' 팝업 대신, 0.9 260p 1번)",
        "button[data-href='bottomSheetRefundType.html']",
      ],
    ],
    'bizInfoManagement.html': [
      ["항목 이름 '상호'·'성명'·'개업연월일' → '상호명'·'이름'·'개업일' (0.9 228p)", '.form-label'],
    ],
    'bizWalletDetail.html': [
      ["상단 오른쪽 '내 지갑 설정'(더보기) 버튼 제거, 바텀시트 없음 (0.9 76p 3번·79p)", '.wallet-detail-account-info'],
      [
        "기능 버튼: 전환 입금 · 결제 · 송금 한 줄, 아래 '예금 전환' 밑줄 글자 버튼(피그마), 'QR로 결제하기' 버튼 제거 (0.9 76p 4~7번)",
        '연계계좌 번호: 피그마대로 Roboto 15px',
        '.wallet-detail-action-top',
      ],
      ['거래금액 아래 그 거래를 반영한 잔액, 피그마대로 숫자 14px · 원 13px (0.9 80p 4번·83p)', '.wallet-detail-history-balance'],
    ],
    'bizWalletDetailModifyToast.html': [
      ["상단 오른쪽 '내 지갑 설정'(더보기) 버튼 제거, 바텀시트 없음 (0.9 76p 3번·79p)", '.wallet-detail-account-info'],
      [
        "기능 버튼: 전환 입금 · 결제 · 송금 한 줄, 아래 '예금 전환' 밑줄 글자 버튼(피그마), 'QR로 결제하기' 버튼 제거 (0.9 76p 4~7번)",
        '연계계좌 번호: 피그마대로 Roboto 15px',
        '.wallet-detail-action-top',
      ],
      ['거래금액 아래 그 거래를 반영한 잔액, 피그마대로 숫자 14px · 원 13px (0.9 80p 4번·83p)', '.wallet-detail-history-balance'],
    ],
    'bottomSheetMyWalletQR.html': [["바텀시트 제목 '내 지갑 QR' → '내 지갑 주소 QR' (0.9 71p)", '.bottom-sheet-title']],
    'bottomSheetRefundBankSelect.html': [
      [
        '참여 은행만 스토리보드 순서로: 국민 · 하나 · 부산 · 기업 · 신한 · 우리 · 경남 · 아이엠뱅크 · 농협 (수협·전북·케이뱅크·금융결제원 제외, 0.9 143p)',
        '.bank-list-grid',
      ],
    ],
    'bottomSheetRefundType.html': [
      ['새 화면: 환불 유형 선택 바텀시트 (QR로 환불하기 / 지갑 주소로 환불하기, 0.9 261p)', '.select-menu-list'],
      [
        "현금영수증을 발급한 거래면 '현금영수증을 발급했을 경우 자동 취소됩니다.' (0.9 261p 5번)",
        '.refund-type-notice',
      ],
    ],
    'bottomSheetTransferBankSelect.html': [
      [
        '참여 은행만 스토리보드 순서로: 국민 · 하나 · 부산 · 기업 · 신한 · 우리 · 경남 · 아이엠뱅크 · 농협 (수협·전북·케이뱅크·금융결제원 제외, 0.9 143p)',
        '.bank-list-grid',
      ],
    ],
    'cashReceiptIssueComplete.html': [
      [
        "'환불하기' 터치 시 '환불 유형 선택' 바텀시트 (0.8 의 '고객 환불을 진행하시겠어요?' 팝업 대신, 0.9 260p 1번)",
        "button[data-href='bottomSheetRefundType.html']",
      ],
    ],
    'linked_account_info.html': [
      [
        "알려드립니다 문구 안 '예금 토큰 전자지갑 삭제'를 지갑 삭제 텍스트 버튼으로 (밑줄, 따옴표 제거, 0.9 214p 2-1번). 밑줄 위치는 피그마대로",
        '.btn-wallet-delete-link',
      ],
      ["알려드립니다 문구 앞 점: 피그마대로 진한 3px 네모, 글자 12px 들여쓰기 (모든 안내 화면 공통)", '.bullet-main-item'],
    ],
    'main.html': [
      ["카드 버튼 '송금' → '전환 입금' (터치 시 전환 입금 화면, 0.9 67p 5번)", '.btn-main-wallet-transfer'],
      ["'내 지갑 QR 보기' → '내 지갑 주소 QR 보기' (0.9 67p 6번), 피그마대로 밑줄 글자·꺽쇠 없음", '.main-wallet-link-voucher'],
      ["'내 바우처 확인' 뒤 사용 가능 바우처 개수, 피그마대로 파란 '[n]'·20px 꺽쇠, 0개면 숫자 없음 (0.9 68p 4번)", '.main-voucher-title'],
      ["카드 오른쪽 알림 아이콘 제거, 지갑 설정(톱니바퀴)만 남김 (0.9 66p 3-2번 '제거')", '.main-wallet-right-wrapper'],
    ],
    'mainBiz.html': [
      ["카드 버튼 '송금' → '전환 입금' (터치 시 전환 입금 화면, 0.9 67p 5번)", '.btn-main-wallet-transfer'],
      ["'내 지갑 QR 보기' → '내 지갑 주소 QR 보기' (0.9 67p 6번), 피그마대로 밑줄 글자·꺽쇠 없음", '.main-wallet-link-voucher'],
      ["'내 바우처 확인' 뒤 사용 가능 바우처 개수, 피그마대로 파란 '[n]'·20px 꺽쇠, 0개면 숫자 없음 (0.9 68p 4번)", '.main-voucher-title'],
      ["카드 오른쪽 알림 아이콘 제거, 지갑 설정(톱니바퀴)만 남김 (0.9 66p 3-2번 '제거')", '.main-wallet-right-wrapper'],
    ],
    'mainCopyAccount.html': [
      ["카드 버튼 '송금' → '전환 입금' (터치 시 전환 입금 화면, 0.9 67p 5번)", '.btn-main-wallet-transfer'],
      ["'내 지갑 QR 보기' → '내 지갑 주소 QR 보기' (0.9 67p 6번), 피그마대로 밑줄 글자·꺽쇠 없음", '.main-wallet-link-voucher'],
      ["'내 바우처 확인' 뒤 사용 가능 바우처 개수, 피그마대로 파란 '[n]'·20px 꺽쇠, 0개면 숫자 없음 (0.9 68p 4번)", '.main-voucher-title'],
      ["카드 오른쪽 알림 아이콘 제거, 지갑 설정(톱니바퀴)만 남김 (0.9 66p 3-2번 '제거')", '.main-wallet-right-wrapper'],
    ],
    'mainEmpty.html': [
      ["카드 버튼 '송금' → '전환 입금' (터치 시 전환 입금 화면, 0.9 67p 5번)", '.btn-main-wallet-transfer'],
      ["'내 지갑 QR 보기' → '내 지갑 주소 QR 보기' (0.9 67p 6번), 피그마대로 밑줄 글자·꺽쇠 없음", '.main-wallet-link-voucher'],
      ["'내 바우처 확인' 뒤 사용 가능 바우처 개수, 피그마대로 파란 '[n]'·20px 꺽쇠, 0개면 숫자 없음 (0.9 68p 4번)", '.main-voucher-title'],
      ["카드 오른쪽 알림 아이콘 제거, 지갑 설정(톱니바퀴)만 남김 (0.9 66p 3-2번 '제거')", '.main-wallet-right-wrapper'],
    ],
    'mainTransactionRestricted.html': [
      ["카드 버튼 '송금' → '전환 입금' (터치 시 전환 입금 화면, 0.9 67p 5번)", '.btn-main-wallet-transfer'],
      ["'내 지갑 QR 보기' → '내 지갑 주소 QR 보기' (0.9 67p 6번), 피그마대로 밑줄 글자·꺽쇠 없음", '.main-wallet-link-voucher'],
      ["'내 바우처 확인' 뒤 사용 가능 바우처 개수, 피그마대로 파란 '[n]'·20px 꺽쇠, 0개면 숫자 없음 (0.9 68p 4번)", '.main-voucher-title'],
      ["카드 오른쪽 알림 아이콘 제거, 지갑 설정(톱니바퀴)만 남김 (0.9 66p 3-2번 '제거')", '.main-wallet-right-wrapper'],
    ],
    'paymentQRScanGuide.html': [
      [
        '이용안내 탭 6개: QR 스캔하기 · QR 보여주기 · 전환 입금 · 예금 전환 · 송금 · 한도 (0.9 229p)',
        '.common-tab-nav',
      ],
    ],
    'paymentQRShowGuide.html': [
      [
        '이용안내 탭 6개: QR 스캔하기 · QR 보여주기 · 전환 입금 · 예금 전환 · 송금 · 한도 (0.9 229p)',
        '.common-tab-nav',
      ],
    ],
    'popBizAccountModify.html': [["문구 '이미 이체한 건' → '이미 송금한 건' (0.9 228p)"]],
    'popDeleteWalletComplete.html': [
      [
        "문구 '예금 토큰 전자지갑을 삭제했습니다.' → '전자지갑을 삭제했습니다.' (0.9 214p 5번)",
        '.modal-dialog-description',
      ],
    ],
    'refundAddressBefore.html': [
      [
        "'알려드립니다' 추가: 지갑 주소 입력, QR송금, 송금 시 자동 충전 불가 안내 (0.9 142·143p)",
        '.common-notice-accordion',
      ],
    ],
    'refundAddressError.html': [
      [
        "'알려드립니다' 추가: 지갑 주소 입력, QR송금, 송금 시 자동 충전 불가 안내 (0.9 142·143p)",
        '.common-notice-accordion',
      ],
    ],
    'refundAddressInputting.html': [
      [
        "'알려드립니다' 추가: 지갑 주소 입력, QR송금, 송금 시 자동 충전 불가 안내 (0.9 142·143p)",
        '.common-notice-accordion',
      ],
      [
        '추천 은행 칩에서 참여 은행이 아닌 수협·전북·케이뱅크·금융결제원 제거 (0.9 143p)',
        '.quick-bank-scroll-container',
      ],
    ],
    'refundAmountBefore.html': [
      ["한도 안내 문구 금액 표기 '100만원·500만원' → '1,000,000원·5,000,000원' (0.9 265p)", '.remit-limit-notice'],
    ],
    'refundAmountComplete.html': [
      ["한도 안내 문구 금액 표기 '100만원·500만원' → '1,000,000원·5,000,000원' (0.9 265p)", '.remit-limit-notice'],
    ],
    'refundBalanceInsufficient.html': [
      ["한도 안내 문구 금액 표기 '100만원·500만원' → '1,000,000원·5,000,000원' (0.9 265p)", '.remit-limit-notice'],
    ],
    'refundDayLimitExceed.html': [
      ["한도 안내 문구 금액 표기 '100만원·500만원' → '1,000,000원·5,000,000원' (0.9 265p)", '.remit-limit-notice'],
    ],
    'refundLimitExceed.html': [
      ["한도 안내 문구 금액 표기 '100만원·500만원' → '1,000,000원·5,000,000원' (0.9 265p)", '.remit-limit-notice'],
    ],
    'setting_all.html': [
      [
        '사용자 정보: 이름 옆 꺽쇠(누르면 거래내역 조회), 오른쪽 알림 아이콘·새 알림 점 (0.9 208p 1·2번)',
        '.page-myinfo-container',
      ],
      ['위쪽 아이콘 버튼 3개(내 지갑 관리·인증/보안·공지사항) 제거 (0.9 208p)', '.page-myinfo-container'],
      [
        '설정: 연계계좌 확인 · 자동 충전/출금 설정 · 내 바우처 현황 · 알림 설정 · 인증/보안 · 사업자 계정으로 전환 (0.9 208p 3번)',
        '.page-list-container',
      ],
      [
        '고객 지원: 공지사항(새 공지 점) · 자주 하는 질문 · 1:1 문의, 약관·개인정보처리방침은 푸터로 (0.9 209p 5번)',
        '.page-list-container:last-of-type',
      ],
      [
        "푸터: 개인정보처리방침(밑줄·굵게) | 위치기반서비스 | 이용약관, 208p 그림의 '국민지갑' 줄은 209p 에 맞춰 뺌 (0.9 209p 6번)",
        '.footer-bottom-page',
      ],
    ],
    'signupAccountSelect.html': [
      [
        "알려드립니다 '연결할 수 있는 계좌만 노출됩니다.' 줄 제거 (연결 불가 계좌도 함께 노출, 0.9 48p 4번)",
        '.common-notice-accordion',
      ],
      ["연결 불가 계좌 안내에 '법인/개인 사업자계좌' 추가 (0.9 48p 4번)", '.notice-bullet-list'],
    ],
    'terms_pdf_popup.html': [
      [
        "팝업 제목 '약관 및 이용 동의' → '서비스 이용약관 및 설명서' (메뉴 이름은 '이용약관', 0.9 250p)",
        '.pdf-viewer-title',
      ],
    ],
    'transferAddressInput.html': [
      [
        "'알려드립니다' 추가: 지갑 주소 입력, QR송금, 송금 시 자동 충전 불가 안내 (0.9 142·143p)",
        '.common-notice-accordion',
      ],
      ["알려드립니다 첫 줄의 '단, …'을 아래 단계(대시) 줄로 (피그마)", '.bullet-sub-item'],
      ['복사한 지갑 주소로 송금 배너 제거 (해당 기능 적용 불가, 0.9 142p 5번)', '.remit-quick-actions'],
    ],
    'transferAddressInputting.html': [
      [
        "'알려드립니다' 추가: 지갑 주소 입력, QR송금, 송금 시 자동 충전 불가 안내 (0.9 142·143p)",
        '.common-notice-accordion',
      ],
      ["알려드립니다 첫 줄의 '단, …'을 아래 단계(대시) 줄로 (피그마)", '.bullet-sub-item'],
      [
        '추천 은행 칩에서 참여 은행이 아닌 수협·전북·케이뱅크·금융결제원 제거 (0.9 143p)',
        '.quick-bank-scroll-container',
      ],
    ],
    'transferBalanceInsufficient.html': [
      ["한도 안내 문구 금액 표기 '100만원·500만원' → '1,000,000원·5,000,000원' (0.9 144p)", '.remit-limit-notice'],
    ],
    'transferBankSelectError.html': [
      [
        "'알려드립니다' 추가: 지갑 주소 입력, QR송금, 송금 시 자동 충전 불가 안내 (0.9 142·143p)",
        '.common-notice-accordion',
      ],
    ],
    'transferDayLimitExceed.html': [
      ["한도 안내 문구 금액 표기 '100만원·500만원' → '1,000,000원·5,000,000원' (0.9 144p)", '.remit-limit-notice'],
    ],
    'transferEmptyInput.html': [
      ["한도 안내 문구 금액 표기 '100만원·500만원' → '1,000,000원·5,000,000원' (0.9 144p)", '.remit-limit-notice'],
    ],
    'transferInputting.html': [
      ["한도 안내 문구 금액 표기 '100만원·500만원' → '1,000,000원·5,000,000원' (0.9 144p)", '.remit-limit-notice'],
    ],
    'transferLimitExceed.html': [
      ["한도 안내 문구 금액 표기 '100만원·500만원' → '1,000,000원·5,000,000원' (0.9 144p)", '.remit-limit-notice'],
    ],
    'usageGuideConvertToDeposit.html': [
      ["새 화면: 이용안내 '예금 전환' 탭 (단계 그림은 디자인 전이라 글만, 0.9 232p)", '.qr-guide-main'],
      [
        '이용안내 탭 6개: QR 스캔하기 · QR 보여주기 · 전환 입금 · 예금 전환 · 송금 · 한도 (0.9 229p)',
        '.common-tab-nav',
      ],
    ],
    'usageGuideConvertToToken.html': [
      ["새 화면: 이용안내 '전환 입금' 탭 (단계 그림은 디자인 전이라 글만, 0.9 231p)", '.qr-guide-main'],
      [
        '이용안내 탭 6개: QR 스캔하기 · QR 보여주기 · 전환 입금 · 예금 전환 · 송금 · 한도 (0.9 229p)',
        '.common-tab-nav',
      ],
    ],
    'usageGuideLimit.html': [
      ["새 화면: 이용안내 '한도' 탭 (단계 그림은 디자인 전이라 글만, 0.9 235·236p)", '.qr-guide-main'],
      [
        '이용안내 탭 6개: QR 스캔하기 · QR 보여주기 · 전환 입금 · 예금 전환 · 송금 · 한도 (0.9 229p)',
        '.common-tab-nav',
      ],
    ],
    'usageGuideRemittance.html': [
      ["새 화면: 이용안내 '송금' 탭 (단계 그림은 디자인 전이라 글만, 0.9 233·234p)", '.qr-guide-main'],
      [
        '이용안내 탭 6개: QR 스캔하기 · QR 보여주기 · 전환 입금 · 예금 전환 · 송금 · 한도 (0.9 229p)',
        '.common-tab-nav',
      ],
    ],
    'voucher_status_list.html': [
      [
        "맨 위 '사용 가능 바우처 n개' (사용기간 안이면서 잔액이 0원보다 큰 바우처, 0.9 220p 1번)",
        '.voucher-available-count',
      ],
      ["카드 '보유 금액': 피그마대로 14px 진한 글자 (만료 바우처는 흐린 색)", '.voucher-card .balance-label'],
    ],
    'walletDetail.html': [
      ["상단 오른쪽 '내 지갑 설정'(더보기) 버튼 제거, 바텀시트 없음 (0.9 76p 3번·79p)", '.wallet-detail-account-info'],
      [
        "기능 버튼: 전환 입금 · 결제 · 송금 한 줄, 아래 '예금 전환' 밑줄 글자 버튼(피그마), 'QR로 결제하기' 버튼 제거 (0.9 76p 4~7번)",
        '연계계좌 번호: 피그마대로 Roboto 15px',
        '.wallet-detail-action-top',
      ],
      ['거래금액 아래 그 거래를 반영한 잔액, 피그마대로 숫자 14px · 원 13px (0.9 80p 4번·83p)', '.wallet-detail-history-balance'],
    ],
    'walletDetailBizDeleteToast.html': [
      ["상단 오른쪽 '내 지갑 설정'(더보기) 버튼 제거, 바텀시트 없음 (0.9 76p 3번·79p)", '.wallet-detail-account-info'],
      [
        "기능 버튼: 전환 입금 · 결제 · 송금 한 줄, 아래 '예금 전환' 밑줄 글자 버튼(피그마), 'QR로 결제하기' 버튼 제거 (0.9 76p 4~7번)",
        '연계계좌 번호: 피그마대로 Roboto 15px',
        '.wallet-detail-action-top',
      ],
      ['거래금액 아래 그 거래를 반영한 잔액, 피그마대로 숫자 14px · 원 13px (0.9 80p 4번·83p)', '.wallet-detail-history-balance'],
    ],
    'walletDetailEmpty.html': [
      ["상단 오른쪽 '내 지갑 설정'(더보기) 버튼 제거, 바텀시트 없음 (0.9 76p 3번·79p)", '.wallet-detail-account-info'],
      [
        "기능 버튼: 전환 입금 · 결제 · 송금 한 줄, 아래 '예금 전환' 밑줄 글자 버튼(피그마), 'QR로 결제하기' 버튼 제거 (0.9 76p 4~7번)",
        '연계계좌 번호: 피그마대로 Roboto 15px',
        '.wallet-detail-action-top',
      ],
    ],
    'walletDetailSearchEmpty.html': [
      ["상단 오른쪽 '내 지갑 설정'(더보기) 버튼 제거, 바텀시트 없음 (0.9 76p 3번·79p)", '.wallet-detail-account-info'],
      [
        "기능 버튼: 전환 입금 · 결제 · 송금 한 줄, 아래 '예금 전환' 밑줄 글자 버튼(피그마), 'QR로 결제하기' 버튼 제거 (0.9 76p 4~7번)",
        '연계계좌 번호: 피그마대로 Roboto 15px',
        '.wallet-detail-action-top',
      ],
    ],
    'walletTransactionRestricted.html': [
      ["상단 오른쪽 '내 지갑 설정'(더보기) 버튼 제거, 바텀시트 없음 (0.9 76p 3번·79p)", '.wallet-detail-account-info'],
      [
        "기능 버튼: 전환 입금 · 결제 · 송금 한 줄, 아래 '예금 전환' 밑줄 글자 버튼(피그마), 'QR로 결제하기' 버튼 제거 (0.9 76p 4~7번)",
        '연계계좌 번호: 피그마대로 Roboto 15px',
        '.wallet-detail-action-top',
      ],
      ['거래금액 아래 그 거래를 반영한 잔액, 피그마대로 숫자 14px · 원 13px (0.9 80p 4번·83p)', '.wallet-detail-history-balance'],
      ["거래제한 안내 문구 순서 '전환 입금/결제/송금/예금 전환 불가' (0.9 82p)", '.wallet-detail-token-status'],
    ],
  };

  var file = decodeURIComponent(location.pathname.split('/').pop() || '');
  var notes = NOTES[file];
  if (!notes) return;

  var STORE_KEY = 'kbPubListChecked09'; // 0.9 반영분부터 새로 체크한다 (퍼블 목록과 같은 키)
  var readChecked = function () {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {};
    } catch (e) {
      return {};
    }
  };
  var writeChecked = function (value) {
    var saved = readChecked();
    if (value) saved[file] = true;
    else delete saved[file];
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(saved));
    } catch (e) {}
  };

  var css =
    '.pcn-dim{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}' +
    '.pcn-box{width:100%;max-width:420px;max-height:80vh;display:flex;flex-direction:column;background:#fff;border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.2);font-family:inherit;color:#111;text-align:left}' +
    '.pcn-head{padding:20px 20px 8px}.pcn-title{margin:0;font-size:17px;font-weight:700;line-height:1.4}' +
    '.pcn-file{margin:4px 0 0;font-size:12px;color:#8e8e93;font-family:Consolas,"Courier New",monospace}' +
    '.pcn-list{margin:0;padding:4px 20px 8px;list-style:none;overflow-y:auto}' +
    '.pcn-item{position:relative;padding:9px 0 9px 14px;border-bottom:1px solid #f0f0f2;font-size:14px;line-height:1.5;word-break:keep-all}' +
    '.pcn-item:last-child{border-bottom:none}.pcn-item::before{content:"";position:absolute;left:2px;top:17px;width:5px;height:5px;border-radius:50%;background:#0068b7}' +
    '.pcn-item.pcn-link{cursor:pointer;color:#0068b7}.pcn-item.pcn-link::after{content:" 위치 보기 ›";font-size:12px;color:#8e8e93;white-space:nowrap}' +
    '.pcn-foot{display:flex;gap:8px;padding:12px 20px 20px}' +
    '.pcn-btn{flex:1;height:44px;display:flex;align-items:center;justify-content:center;margin:0;padding:0 8px;border:none;border-radius:10px;font-size:15px;font-weight:600;line-height:1.2;text-align:center;cursor:pointer}' +
    '.pcn-close{background:#f0f0f2;color:#3a3a3c}.pcn-done{background:#0068b7;color:#fff}.pcn-done.is-done{background:#e5f0f8;color:#0068b7}' +
    '.pcn-fab{position:fixed;right:12px;bottom:96px;z-index:2147483000;height:36px;display:flex;align-items:center;margin:0;padding:0 14px;line-height:1;border:none;border-radius:18px;background:#0068b7;color:#fff;font-size:13px;font-weight:600;box-shadow:0 4px 12px rgba(0,0,0,.2);cursor:pointer}' +
    '.pcn-highlight{outline:3px dashed #f23f3f !important;outline-offset:2px !important;animation:pcn-blink .5s ease-in-out 6 alternate}' +
    '@keyframes pcn-blink{from{outline-color:#f23f3f}to{outline-color:transparent}}';

  var el = function (tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  var dim;
  var fab;

  var highlight = function (selector) {
    var targets = document.querySelectorAll(selector);
    if (!targets.length) return;
    targets[0].scrollIntoView({ block: 'center', behavior: 'smooth' });
    targets.forEach(function (node) {
      node.classList.remove('pcn-highlight');
      void node.offsetWidth;
      node.classList.add('pcn-highlight');
    });
    setTimeout(function () {
      targets.forEach(function (node) {
        node.classList.remove('pcn-highlight');
      });
    }, 3200);
  };

  var close = function () {
    if (dim) dim.remove();
    dim = null;
    fab.style.display = '';
  };

  var open = function () {
    fab.style.display = 'none';
    dim = el('div', 'pcn-dim');
    var box = el('div', 'pcn-box');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    var head = el('div', 'pcn-head');
    head.appendChild(el('h3', 'pcn-title', '스토리보드 반영으로 바뀐 곳'));
    head.appendChild(el('p', 'pcn-file', file));
    var list = el('ul', 'pcn-list');
    notes.forEach(function (note) {
      var selector = note[1];
      var hasTarget = selector && document.querySelector(selector);
      var item = el('li', 'pcn-item' + (hasTarget ? ' pcn-link' : ''), note[0]);
      if (hasTarget) {
        item.addEventListener('click', function () {
          close();
          highlight(selector);
        });
      }
      list.appendChild(item);
    });
    var foot = el('div', 'pcn-foot');
    var closeBtn = el('button', 'pcn-btn pcn-close', '닫기');
    closeBtn.type = 'button';
    closeBtn.addEventListener('click', close);
    var doneBtn = el('button', 'pcn-btn pcn-done');
    doneBtn.type = 'button';
    var renderDone = function () {
      var isDone = readChecked()[file] === true;
      doneBtn.textContent = isDone ? '확인 완료됨 (누르면 해제)' : '확인 완료';
      doneBtn.classList.toggle('is-done', isDone);
    };
    doneBtn.addEventListener('click', function () {
      writeChecked(readChecked()[file] !== true);
      renderDone();
    });
    renderDone();
    foot.appendChild(closeBtn);
    foot.appendChild(doneBtn);
    box.appendChild(head);
    box.appendChild(list);
    box.appendChild(foot);
    dim.appendChild(box);
    dim.addEventListener('click', function (event) {
      if (event.target === dim) close();
    });
    document.body.appendChild(dim);
  };

  var init = function () {
    var style = el('style');
    style.textContent = css;
    document.head.appendChild(style);
    fab = el('button', 'pcn-fab', '바뀐 곳');
    fab.type = 'button';
    fab.addEventListener('click', open);
    document.body.appendChild(fab);
    open();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
