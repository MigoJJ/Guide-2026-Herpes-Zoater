import React, { useEffect } from 'react';
import styles from './DashboardLayout.module.css';
import { useEncounterStore, selectPatientSessionKey } from '../store';
import { HistoryPanel } from '../features/history/HistoryPanel';
import { DermatomeMap } from '../features/dermatome-map/DermatomeMap';
import { TreatmentPanel } from '../features/treatment/TreatmentPanel';
import { AlertsPanel } from '../features/alerts/AlertsPanel';
import { NotePanel } from '../features/note/NotePanel';
import { initEmrBridge } from '../shared/emr/emrBridge';
import { SUPPORTED_LOCALES } from '../i18n/locales';
import { useI18n } from '../i18n/useI18n';

export const DashboardLayout: React.FC = () => {
  const resetAll = useEncounterStore((s) => s.resetAll);
  const patientSessionKey = useEncounterStore(selectPatientSessionKey);
  const [showCdsInfo, setShowCdsInfo] = React.useState(false);
  const { locale, setLocale, t } = useI18n();

  // Initialize EMR postMessage bridge listener for cross-window / iframe EMR integration
  useEffect(() => {
    const cleanup = initEmrBridge();
    return cleanup;
  }, []);

  const handleReset = () => {
    if (
      window.confirm(
        t('resetConfirm')
      )
    ) {
      resetAll();
    }
  };

  return (
    <div className={styles.appWrapper}>
      {/* Top Application Navbar */}
      <header className={styles.topNavbar}>
        <div className={styles.brandArea}>
          <div className={styles.brandLogo}>HZ</div>
          <div>
            <h1 className={styles.brandTitle}>{t('brandTitle')}</h1>
            <p className={styles.brandSubtitle}>{t('brandSubtitle')}</p>
          </div>
        </div>

        <div className={styles.navActions}>
          <div className={styles.languageSwitcher} role="group" aria-label="Language">
            {SUPPORTED_LOCALES.map((supportedLocale) => (
              <button
                key={supportedLocale}
                type="button"
                className={styles.languageButton}
                data-active={locale === supportedLocale}
                aria-pressed={locale === supportedLocale}
                onClick={() => setLocale(supportedLocale)}
              >
                {supportedLocale === 'zh-CN' ? '中文' : supportedLocale.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={styles.infoButton}
            onClick={() => setShowCdsInfo(!showCdsInfo)}
            title={t('evidenceInfo')}
          >
            {showCdsInfo ? t('evidenceClose') : t('evidenceInfo')}
          </button>

          {/* Real-time Patient Session Indicator */}
          {patientSessionKey ? (
            <div className={styles.sessionBadge} title={`활성 EMR 환자 세션 키: ${patientSessionKey}`}>
              <span>🟢</span>
              <span>{t('session')}: #{patientSessionKey.slice(0, 10)}</span>
            </div>
          ) : (
            <div className={styles.sessionBadgeStandalone}>
              <span>{t('standalone')}</span>
            </div>
          )}

          <button
            type="button"
            className={styles.resetButton}
            onClick={handleReset}
            title={t('resetTitle')}
          >
            {t('reset')}
          </button>
        </div>
      </header>

      {/* Non-Device CDS Regulatory Positioning & Editorial Independence Banner */}
      {showCdsInfo && (
        <div className={styles.cdsInfoBanner} role="region" aria-label="CDS 근거 및 규제 안내">
          <div>{t('privacy')}</div>
          <div>{t('evidence')}</div>
          <div>{t('independence')}</div>
        </div>
      )}

      {/* Main 2x2 Grid Workspace */}
      <main className={styles.dashboardGrid}>
        {/* Section 1: History Taking */}
        <section className={styles.historyArea} aria-label={t('historyRegion')}>
          <HistoryPanel />
        </section>

        {/* Section 2: Dermatome Map Examination */}
        <section className={styles.dermatomeArea} aria-label={t('dermatomeRegion')}>
          <DermatomeMap />
        </section>

        {/* Section 3: Alerts & Treatment Regimens */}
        <section className={styles.treatmentArea} aria-label={t('treatmentRegion')}>
          <AlertsPanel />
          <TreatmentPanel />
        </section>

        {/* Section 4: Clinical SOAP Note Generation & Copy */}
        <section className={styles.noteArea} aria-label={t('noteRegion')}>
          <NotePanel />
        </section>
      </main>
    </div>
  );
};
