import type { ReactNode } from 'react';
import { CalendarDays, ChevronRight, FolderHeart, Home, Pill } from 'lucide-react';
import { AppLink } from '../../../app/navigation';
import { PatientPortalLayout } from './PatientPortalLayout';
import '../../../styles/patient-health.css';

export function PatientHealthLayout({ active, children }: { active: 'records' | 'medications'; children: ReactNode }) {
  return <PatientPortalLayout contentClassName="patient-health">
    <nav className="ph-breadcrumb" aria-label="Đường dẫn"><AppLink href="/"><Home size={14} /> Trang chủ</AppLink><ChevronRight size={14} /><span>Sức khỏe của tôi</span></nav>
    <nav className="ph-navigation" aria-label="Hồ sơ sức khỏe cá nhân">
      <AppLink href="/ho-so-kham" aria-current={active === 'records' ? 'page' : undefined}><FolderHeart size={18} /> Hồ sơ khám & bệnh án</AppLink>
      <AppLink href="/lich-uong-thuoc" aria-current={active === 'medications' ? 'page' : undefined}><Pill size={18} /> Lịch uống thuốc</AppLink>
      <AppLink href="/lich-hen"><CalendarDays size={18} /> Lịch hẹn của tôi</AppLink>
    </nav>
    {children}
  </PatientPortalLayout>;
}
