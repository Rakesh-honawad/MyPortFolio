import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const getToolLiveUrl = (tool) => {
  const liveUrl = tool?.liveUrl ?? tool?.url;
  return typeof liveUrl === "string" ? liveUrl.trim() : "";
};

export default function ToolsShowcase({ tools = [] }) {
  const [activeTool, setActiveTool] = useState(null);
  const dialogRef = useRef(null);
  const activeLiveUrl = getToolLiveUrl(activeTool);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeTool && !dialog.open) dialog.showModal();
    if (!activeTool && dialog.open) dialog.close();
  }, [activeTool]);

  const closeDialog = () => setActiveTool(null);
  const previewTemplate = () => {
    setActiveTool({
      name: "Tool name",
      category: "TOOL TEMPLATE",
      details: "Add a short explanation of what this tool does. Visitors will see it here when they open the tool details.",
    });
  };

  return (
    <section className="tools-section" aria-labelledby="tools-title">
      <div className="showcase-heading tools-heading">
        <div>
          <p className="eyebrow">BUILT TO BE USEFUL</p>
          <h3 id="tools-title">Tools for real work.</h3>
        </div>
        <p>Each tool has a live button. Add a URL to activate it.</p>
      </div>

      {tools.length ? (
        <div className="tools-list">
          {tools.map((tool, index) => {
            const liveUrl = getToolLiveUrl(tool);
            return (
              <article className="tool-row" key={tool.name}>
                <div className="tool-row-main">
                  <button
                    className="tool-row-trigger"
                    type="button"
                    aria-haspopup="dialog"
                    aria-controls="tool-detail-dialog"
                    onClick={() => setActiveTool(tool)}
                  >
                    <span className="tool-row-index mono-label">{String(index + 1).padStart(2, "0")}</span>
                    <span className="tool-row-copy">
                      <span className="tool-row-category mono-label">{tool.category || "TOOL"}</span>
                      <span className="tool-row-name">{tool.name}</span>
                    </span>
                    <span className="tool-row-action">View details <ArrowUpRight aria-hidden="true" /></span>
                  </button>
                  {tool.showLiveButton === false ? null : liveUrl ? (
                    <a className="tool-row-live-link" href={liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${tool.name} live tool`}>
                      Live tool <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : (
                    <button className="tool-row-live-link tool-row-live-link-placeholder" type="button" disabled title="Add a liveUrl to enable this tool link">
                      Live tool <ArrowUpRight aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="tools-list tools-list-empty" aria-label="Tool showcase templates">
          {[1, 2, 3].map((slot) => (
            <article className="tool-row tool-row-placeholder" key={slot}>
              <div className="tool-row-main">
                <button
                  className="tool-row-trigger tool-row-trigger-placeholder"
                  type="button"
                  aria-haspopup="dialog"
                  aria-controls="tool-detail-dialog"
                  aria-label={`Preview tool template ${slot}`}
                  onClick={previewTemplate}
                >
                  <span className="tool-row-index mono-label">{String(slot).padStart(2, "0")}</span>
                  <span className="tool-row-copy">
                    <span className="tool-row-category mono-label">TOOL TEMPLATE</span>
                    <span className="tool-row-name">Tool name</span>
                  </span>
                  <span className="tool-row-action">Tap for details <ArrowUpRight aria-hidden="true" /></span>
                </button>
                <button className="tool-row-live-link tool-row-live-link-placeholder" type="button" disabled title="Add a liveUrl to enable this tool link">
                  Live tool <ArrowUpRight aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <dialog
        className="tool-dialog"
        id="tool-detail-dialog"
        ref={dialogRef}
        aria-labelledby="tool-dialog-title"
        aria-describedby="tool-dialog-description"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}
        onClose={closeDialog}
      >
        {activeTool ? (
          <div className="tool-dialog-panel">
            <div className="tool-dialog-topline">
              <span className="tool-row-category mono-label">{activeTool.category || "TOOL"}</span>
              <button className="tool-dialog-close" type="button" onClick={closeDialog} aria-label="Close tool details">
                <X aria-hidden="true" />
              </button>
            </div>
            <h4 className="tool-dialog-title" id="tool-dialog-title">{activeTool.name}</h4>
            <p className="tool-dialog-description" id="tool-dialog-description">
              {activeTool.details || activeTool.description || activeTool.summary || "More information about this tool will be added soon."}
            </p>
            {activeTool.tags?.length ? (
              <ul className="tool-tags" aria-label={`${activeTool.name} features`}>
                {activeTool.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            ) : null}
            {activeTool.showLiveButton === false ? null : activeLiveUrl ? (
              <a className="tool-dialog-link" href={activeLiveUrl} target="_blank" rel="noopener noreferrer">
                Open live tool <ArrowUpRight aria-hidden="true" />
              </a>
            ) : (
              <button className="tool-dialog-link tool-dialog-link-placeholder" type="button" disabled title="Add a liveUrl to enable this tool link">
                Open live tool <ArrowUpRight aria-hidden="true" />
              </button>
            )}
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
