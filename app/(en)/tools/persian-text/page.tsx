import PersianTextTool from '../../../../components/PersianTextTool';
import ToolPage from '../../../../components/ToolPage';
import { toolMetadata } from '../../../../app/metadata';

export const metadata = toolMetadata('en', 'textTool', '/tools/persian-text');

export default function PersianTextPage() {
  return (
    <ToolPage lang="en" tool="textTool">
      <PersianTextTool lang="en" />
    </ToolPage>
  );
}
