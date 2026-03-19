import mermaid from 'mermaid';
import { useEffect, useState } from 'react';

mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'loose',
});

export const Mermaid = ({ chart }: { chart: string }) => {
  const [svg, setSvg] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    const renderChart = async () => {
      try {
        setError(false);
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        const { svg } = await mermaid.render(id, chart);
        setSvg(svg);
      } catch (e) {
        console.error('Mermaid rendering error:', e);
        setError(true);
        setSvg(`<pre class="text-red-500 text-sm p-4 bg-red-50 rounded-md overflow-x-auto">Error rendering diagram</pre>`);
      }
    };
    if (chart) {
      renderChart();
    }
  }, [chart]);

  return (
    <div
      className="flex justify-center my-6"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
};
