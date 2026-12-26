import JalaliDateTool from '../../../../../components/JalaliDateTool';
import ToolPage from '../../../../../components/ToolPage';
import { toolMetadata } from '../../../../../app/metadata';

export const metadata = toolMetadata('fa', 'dateTool', '/tools/jalali-date');

export default function JalaliDatePage() {
  return (
    <ToolPage lang="fa" tool="dateTool">
      <JalaliDateTool lang="fa" />
    </ToolPage>
  );
}
