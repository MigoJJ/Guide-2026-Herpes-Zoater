import React, { useEffect, useMemo, useState } from 'react';
import { I18nContext } from './context';
import type { I18nContextValue } from './context';
import { LOCALE_STORAGE_KEY, SUPPORTED_LOCALES } from './locales';
import type { SupportedLocale } from './locales';

const messages = {
  ko: {
    brandTitle: '대상포진(Herpes Zoster) 근거공개형 임상결정지원(CDS)',
    brandSubtitle: '최소 정보를 브라우저 안에서만 쓰고 아무것도 가져가지 않는 투명한 진료 결정 지원',
    evidenceInfo: 'ℹ️ CDS 근거 및 규제 안내',
    evidenceClose: '✕ 근거 안내 닫기',
    standalone: '⚪ 단독 실행 모드',
    session: 'EMR 연동 세션',
    reset: '↺ 새 환자 (초기화)',
    resetTitle: '모든 진료 입력 내용을 초기화합니다',
    resetConfirm: '새 환자 진료를 위해 현재 입력된 모든 정보를 초기화하시겠습니까? (개인 식별정보 및 이전 차팅 잔존 방지)',
    historyRegion: '문진 및 병력 청취',
    dermatomeRegion: '피부분절 검진',
    treatmentRegion: '처방 및 임상 경고',
    noteRegion: 'EMR 표준 진료기록',
    privacy: '🔒 개인정보 보호 원칙: 환자 인적사항과 진료 데이터는 브라우저 메모리 안에서만 연산하며, 외부 서버나 브라우저 저장소에 저장·전송하지 않도록 설계되었습니다(EMR 연동 시에는 설정된 EMR로만 노트를 전달).',
    evidence: '💡 근거를 보여주는 CDS (Evidence-Revealing CDS): 단순한 작성보조가 아닌, 의사가 독립적으로 권고를 검증할 수 있도록 계산 공식(Cockcroft-Gault), 환자별 신기능 컷오프 구간, 글로벌 가이드라인 출처를 화면에 투명하게 공개합니다. FDA 21st Century Cures Act § 3060 기준을 참고해 비의료기기 CDS를 지향하도록 설계했으며, 식약처·FDA의 확인은 아직 받지 않았습니다. 진료 및 최종 처방 책임은 독립된 면허 의사에게 있습니다.',
    independence: '🛡️ 독립성 및 이해상충(COI) 방지: 모든 임상 권고와 감량 알고리즘은 고재준(내과 전문의)의 의학적 판단으로 결정되며, 피부 소견은 김영걸(피부과 전문의)의 자문을 받았습니다. 제약사 및 후원사는 권고 내용에 관여하지 않습니다. 성분명(Generic) 원칙을 준수하며 현재 상업적 후원 없이 독립 운영됩니다.',
  },
  en: {
    brandTitle: 'Herpes Zoster Evidence-Revealing Clinical Decision Support (CDS)',
    brandSubtitle: 'Transparent clinical decision support that uses the minimum necessary information in the browser only.',
    evidenceInfo: 'ℹ️ CDS evidence and regulatory information',
    evidenceClose: '✕ Close evidence information',
    standalone: '⚪ Standalone mode',
    session: 'EMR session',
    reset: '↺ New patient (reset)',
    resetTitle: 'Clear all encounter input',
    resetConfirm: 'Clear all current encounter information before starting a new patient? This prevents residual documentation from a prior patient.',
    historyRegion: 'History taking',
    dermatomeRegion: 'Dermatome examination',
    treatmentRegion: 'Treatment and clinical alerts',
    noteRegion: 'EMR standard clinical note',
    privacy: '🔒 Privacy principle: patient and encounter data are processed only in browser memory and are not saved to or transmitted to external servers or browser storage. When EMR integration is enabled, notes are sent only to the configured EMR.',
    evidence: '💡 Evidence-revealing CDS: calculation formulas (Cockcroft-Gault), patient-specific renal cutoffs, and guideline sources are shown so clinicians can independently review recommendations. The software is designed with reference to FDA 21st Century Cures Act § 3060 non-device CDS criteria; it has not been cleared by the MFDS or FDA. Final clinical and prescribing decisions remain the responsibility of the licensed clinician.',
    independence: '🛡️ Editorial independence and conflicts of interest: clinical recommendations and dose-adjustment algorithms are determined through clinical review. Dermatologic findings received specialist consultation. Pharmaceutical companies and sponsors do not influence recommendations; generic naming is used where possible.',
  },
  ja: {
    brandTitle: '帯状疱疹（Herpes Zoster）根拠提示型臨床意思決定支援（CDS）',
    brandSubtitle: '必要最小限の情報をブラウザ内だけで扱う、透明性のある診療意思決定支援',
    evidenceInfo: 'ℹ️ CDSの根拠・規制情報',
    evidenceClose: '✕ 根拠情報を閉じる',
    standalone: '⚪ 単独実行モード',
    session: 'EMR連携セッション',
    reset: '↺ 新しい患者（リセット）',
    resetTitle: '診療入力をすべて初期化します',
    resetConfirm: '新しい患者の診療を始める前に、現在の診療情報をすべて初期化しますか？ 前患者の記録が残ることを防ぎます。',
    historyRegion: '問診・病歴聴取',
    dermatomeRegion: '皮膚分節の診察',
    treatmentRegion: '処方・臨床アラート',
    noteRegion: 'EMR標準診療記録',
    privacy: '🔒 個人情報保護の原則：患者情報と診療データはブラウザのメモリ内でのみ処理され、外部サーバーやブラウザ保存領域には保存・送信されません。EMR連携時は、設定済みEMRにのみノートを送信します。',
    evidence: '💡 根拠を提示するCDS：医師が推奨内容を独自に確認できるよう、Cockcroft-Gault式、患者別腎機能カットオフ、ガイドライン出典を表示します。本ソフトウェアはFDA 21st Century Cures Act § 3060の非医療機器CDS基準を参照して設計されていますが、MFDSまたはFDAの承認・確認を受けたものではありません。最終的な診療・処方判断の責任は免許を持つ医療者にあります。',
    independence: '🛡️ 編集上の独立性と利益相反：臨床推奨と用量調整アルゴリズムは臨床レビューにより決定されます。皮膚所見には専門医の助言を受けています。製薬会社・スポンサーは推奨内容に関与せず、可能な限り一般名を用います。',
  },
  'zh-CN': {
    brandTitle: '带状疱疹（Herpes Zoster）循证临床决策支持（CDS）',
    brandSubtitle: '仅在浏览器内使用必要最少信息的透明临床决策支持工具',
    evidenceInfo: 'ℹ️ CDS 证据与监管信息',
    evidenceClose: '✕ 关闭证据信息',
    standalone: '⚪ 独立运行模式',
    session: 'EMR 会话',
    reset: '↺ 新患者（重置）',
    resetTitle: '清除所有本次就诊输入',
    resetConfirm: '开始接诊新患者前，是否清除当前所有就诊信息？此操作可防止遗留前一位患者的记录。',
    historyRegion: '病史采集',
    dermatomeRegion: '皮节检查',
    treatmentRegion: '治疗与临床警示',
    noteRegion: 'EMR 标准病历记录',
    privacy: '🔒 隐私原则：患者身份信息和就诊数据仅在浏览器内存中处理，不会保存或传输到外部服务器或浏览器存储。启用 EMR 集成时，病历仅发送至已配置的 EMR。',
    evidence: '💡 证据透明的 CDS：系统展示 Cockcroft-Gault 计算公式、患者特异性肾功能阈值及指南来源，便于临床医生独立核查建议。本软件参考 FDA《21st Century Cures Act》第 3060 条的非医疗器械 CDS 标准设计，尚未获得 MFDS 或 FDA 的确认。最终临床及处方决定由具备执照的临床医生负责。',
    independence: '🛡️ 编辑独立性与利益冲突：临床建议和剂量调整算法经临床审查决定；皮肤学发现经专科医师咨询。制药公司与赞助方不影响建议内容，并尽可能采用通用名。',
  },
} as const;

type TranslationKey = keyof (typeof messages)['ko'];

function getInitialLocale(): SupportedLocale {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (SUPPORTED_LOCALES.includes(stored as SupportedLocale)) return stored as SupportedLocale;
  } catch {
    // Local storage can be unavailable in hardened browser contexts.
  }
  return 'ko';
}

export function I18nProvider({ children }: React.PropsWithChildren): React.JSX.Element {
  const [locale, setLocale] = useState<SupportedLocale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // The selected language still works for the current session.
    }
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({ locale, setLocale, t: (key) => messages[locale][key as TranslationKey] }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
