import type { Metadata } from 'next';
import HomePage from '../../../components/HomePage';
import { alternates } from '../../../i18n';

export const metadata: Metadata = { alternates: alternates('fa', '/') };

// Rebuild once a day so the experience timeline keeps up with today's date.
export const revalidate = 86400;

export default function Home() {
  return <HomePage lang="fa" />;
}
