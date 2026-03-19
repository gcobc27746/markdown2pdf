import { useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Download, FileEdit } from 'lucide-react';
import { Mermaid } from './components/Mermaid';

const DEFAULT_MARKDOWN = `# Welcome to Markdown & Mermaid Editor

This is a real-time editor. Type on the left, see the results on the right!

## Features
* **Markdown Support**: Standard markdown formatting.
* **Mermaid Diagrams**: Render flowcharts, sequence diagrams, and more.
* **PDF Export**: Download your document as a PDF.

## Mermaid Example

\`\`\`mermaid
graph TD;
    A[Markdown Editor]-->B[Preview];
    A-->C[Mermaid Render];
    B-->D[PDF Export];
    C-->D;
\`\`\`

## Table Example

| Syntax | Description |
| ----------- | ----------- |
| Header | Title |
| Paragraph | Text |
`;

export default function App() {
  const [markdown, setMarkdown] = useState(DEFAULT_MARKDOWN);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="h-screen flex flex-col bg-slate-100 font-sans print:h-auto print:bg-white">
      {/* Header */}
      <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 print:hidden">
        <div className="flex items-center gap-2 text-slate-800 font-semibold">
          <FileEdit className="w-5 h-5 text-indigo-600" />
          <span>Markdown Editor</span>
        </div>
        <button
          onClick={handleDownloadPdf}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-md transition-colors shadow-sm cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Save as PDF
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden print:block print:overflow-visible">
        {/* Editor Pane */}
        <div className="w-1/2 h-full border-r border-slate-200 bg-slate-50 flex flex-col print:hidden">
          <div className="h-10 bg-slate-100 border-b border-slate-200 flex items-center px-4 text-xs font-medium text-slate-500 uppercase tracking-wider shrink-0">
            Editor
          </div>
          <textarea
            className="flex-1 w-full p-6 bg-transparent resize-none focus:outline-none font-mono text-sm text-slate-800 leading-relaxed"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Type your markdown here..."
            spellCheck={false}
          />
        </div>

        {/* Preview Pane */}
        <div className="w-1/2 h-full bg-white flex flex-col print:w-full print:block print:h-auto">
          <div className="h-10 bg-slate-50 border-b border-slate-200 flex items-center px-4 text-xs font-medium text-slate-500 uppercase tracking-wider shrink-0 print:hidden">
            Preview
          </div>
          <div className="flex-1 overflow-y-auto p-8 print:overflow-visible print:p-0">
            <div 
              ref={previewRef}
              className="prose prose-slate max-w-none prose-pre:bg-slate-50 prose-pre:text-slate-800 prose-pre:border prose-pre:border-slate-200"
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code(props) {
                    const {children, className, node, ...rest} = props;
                    const match = /language-(\w+)/.exec(className || '');
                    if (match && match[1] === 'mermaid') {
                      return <Mermaid chart={String(children).replace(/\n$/, '')} />;
                    }
                    return (
                      <code {...rest} className={className}>
                        {children}
                      </code>
                    );
                  }
                }}
              >
                {markdown}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
