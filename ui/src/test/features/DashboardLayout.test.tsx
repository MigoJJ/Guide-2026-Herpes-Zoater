import { describe, expect, it, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DashboardLayout } from '../../app/DashboardLayout';
import { useEncounterStore } from '../../store';
import { I18nProvider } from '../../i18n/I18nProvider';
import { LOCALE_STORAGE_KEY } from '../../i18n/locales';

function renderDashboard() {
  return render(
    <I18nProvider>
      <DashboardLayout />
    </I18nProvider>
  );
}

describe('DashboardLayout integration', () => {
  beforeEach(() => {
    useEncounterStore.getState().resetAll();
    window.localStorage.removeItem(LOCALE_STORAGE_KEY);
  });

  it('switches the application chrome to English and persists only the language preference', () => {
    renderDashboard();

    fireEvent.click(screen.getByRole('button', { name: 'EN' }));

    expect(screen.getByText(/Herpes Zoster Evidence-Revealing Clinical Decision Support/i)).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /History taking/i })).toBeInTheDocument();
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en');
  });

  it('provides Japanese and Simplified Chinese application chrome', () => {
    renderDashboard();

    fireEvent.click(screen.getByRole('button', { name: 'JA' }));
    expect(screen.getByText(/帯状疱疹/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '中文' }));
    expect(screen.getByText(/带状疱疹/)).toBeInTheDocument();
  });

  it('renders all 4 dashboard regions and header with CDS positioning', () => {
    renderDashboard();

    expect(screen.getByText(/대상포진\(Herpes Zoster\) 근거공개형 임상결정지원\(CDS\)/i)).toBeInTheDocument();
    expect(screen.getByText(/최소 정보를 브라우저 안에서만 쓰고 아무것도 가져가지 않는/i)).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /문진 및 병력 청취/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /피부분절 검진/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /처방 및 임상 경고/i })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /EMR 표준 진료기록/i })).toBeInTheDocument();
  });

  it('resets state when "새 환자 (초기화)" is confirmed', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    useEncounterStore.getState().toggleLesion('T4', 'R');
    useEncounterStore.getState().setPainNrs(9);

    renderDashboard();

    const resetBtn = screen.getByRole('button', { name: /새 환자/i });
    fireEvent.click(resetBtn);

    expect(useEncounterStore.getState().lesions).toEqual([]);
    expect(useEncounterStore.getState().history.painNrs).toBeNull();
  });

  it('toggles non-device CDS regulatory positioning and editorial independence banner', () => {
    renderDashboard();

    const infoBtn = screen.getByRole('button', { name: /CDS 근거 및 규제 안내/i });
    expect(infoBtn).toBeInTheDocument();

    // Click to open disclosure banner
    fireEvent.click(infoBtn);
    expect(screen.getByText(/21st Century Cures Act § 3060/i)).toBeInTheDocument();
    expect(screen.getByText(/독립성 및 이해상충\(COI\) 방지/i)).toBeInTheDocument();
    expect(screen.getByText(/성분명\(Generic\) 원칙/i)).toBeInTheDocument();

    // Click to close
    fireEvent.click(infoBtn);
    expect(screen.queryByText(/21st Century Cures Act § 3060/i)).not.toBeInTheDocument();
  });
});
