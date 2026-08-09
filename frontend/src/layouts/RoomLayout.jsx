import { Allotment } from "allotment";

import FileExplorer from "../components/editor/FileExplorer";
import EditorToolbar from "../components/editor/EditorToolbar";
import CodeEditor from "../components/editor/CodeEditor";
import RightSidebar from "../components/sidebar/RightSidebar";
import OutputConsole from "../components/output/OutputConsole";

export default function RoomLayout() {
  return (
    <Allotment vertical>
      {/* Top Section */}
      <Allotment.Pane preferredSize="78%">
        <Allotment>
          {/* Explorer */}
          <Allotment.Pane preferredSize={250} minSize={180}>
            <FileExplorer />
          </Allotment.Pane>

          {/* Editor */}
          <Allotment.Pane>
            <div className="flex h-full flex-col">
              <EditorToolbar />

              <div className="flex-1">
                <CodeEditor />
              </div>
            </div>
          </Allotment.Pane>

          {/* Sidebar */}
          <Allotment.Pane preferredSize={320} minSize={250}>
            <RightSidebar />
          </Allotment.Pane>
        </Allotment>
      </Allotment.Pane>

      {/* Bottom Console */}
      <Allotment.Pane preferredSize={220} minSize={120}>
        <OutputConsole />
      </Allotment.Pane>
    </Allotment>
  );
}
