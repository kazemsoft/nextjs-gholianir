import PersianTextTool from '../../../../../components/PersianTextTool';
import ToolPage from '../../../../../components/ToolPage';
import { toolMetadata } from '../../../../../app/metadata';

export const metadata = toolMetadata('fa', 'textTool', '/tools/persian-text');

export default function PersianTextPage() {
  return (
    <ToolPage lang="fa" tool="textTool">
      <PersianTextTool lang="fa" />
    </ToolPage>
  );
}
