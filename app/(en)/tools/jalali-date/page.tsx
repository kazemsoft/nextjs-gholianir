import JalaliDateTool from '../../../../components/JalaliDateTool';
import ToolPage from '../../../../components/ToolPage';
import { toolMetadata } from '../../../../app/metadata';

export const metadata = toolMetadata('en', 'dateTool', '/tools/jalali-date');

export default function JalaliDatePage() {
  return (
    <ToolPage lang="en" tool="dateTool">
      <JalaliDateTool lang="en" />
    </ToolPage>
  );
}
