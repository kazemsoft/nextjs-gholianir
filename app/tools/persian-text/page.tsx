import type { Metadata } from 'next';
import PersianTextTool from '../../../components/PersianTextTool';
import ToolPage from '../../../components/ToolPage';

export const metadata: Metadata = {
  title: 'Persian text cleaner',
  description: 'Free tool that swaps Arabic letters for Persian ones and repairs half-spaces, punctuation and digits.',
};

export default function PersianTextPage() {
  return (
    <ToolPage
      title="Persian text cleaner"
      intro="Paste text from an old file or a PDF. It swaps Arabic letters for Persian ones and repairs half-spaces and punctuation. Your text stays in your browser."
    >
      <PersianTextTool />
    </ToolPage>
  );
}
