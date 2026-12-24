import type { Metadata } from 'next';
import JalaliDateTool from '../../../components/JalaliDateTool';
import ToolPage from '../../../components/ToolPage';

export const metadata: Metadata = {
  title: 'Jalali date converter',
  description: 'Free tool that converts dates between the Persian (Jalali) and Gregorian calendars.',
};

export default function JalaliDatePage() {
  return (
    <ToolPage title="Jalali date converter" intro="Change either date and the other one follows.">
      <JalaliDateTool />
    </ToolPage>
  );
}
