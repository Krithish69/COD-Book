import { ContentBlock } from '../types/ebook';
import NumberConverter from './NumberConverter';
import LogicGateSimulator from './LogicGateSimulator';
import AdderSimulator from './AdderSimulator';
import Quiz from './Quiz';

interface ContentRendererProps {
  content: ContentBlock[];
}

export default function ContentRenderer({ content }: ContentRendererProps) {
  return (
    <div className="space-y-4">
      {content.map((block, index) => {
        switch (block.type) {
          case 'text':
            return (
              <p key={index} className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                {block.data}
              </p>
            );

          case 'heading':
            return (
              <h3 key={index} className="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-6 mb-3">
                {block.data}
              </h3>
            );

          case 'list':
            return (
              <ul key={index} className="list-disc list-inside space-y-2 ml-4">
                {block.data.map((item: string, i: number) => (
                  <li key={i} className="text-gray-700 dark:text-gray-300 text-lg">
                    {item}
                  </li>
                ))}
              </ul>
            );

          case 'table':
            return (
              <div key={index} className="overflow-x-auto my-6">
                <table className="min-w-full border-2 border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
                  <thead className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                    <tr>
                      {block.data.headers.map((header: string, i: number) => (
                        <th key={i} className="px-4 py-3 text-left font-semibold border-r border-blue-400 last:border-r-0">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800">
                    {block.data.rows.map((row: string[], i: number) => (
                      <tr key={i} className="border-t border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        {row.map((cell: string, j: number) => (
                          <td key={j} className="px-4 py-3 text-gray-700 dark:text-gray-300 border-r border-gray-200 dark:border-gray-700 last:border-r-0 font-mono">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'code':
            return (
              <pre key={index} className="bg-gray-900 text-green-400 p-6 rounded-lg overflow-x-auto my-4 border-2 border-gray-700">
                <code className="text-sm">{block.data}</code>
              </pre>
            );

          case 'interactive':
            if (block.data.type === 'binary-converter') {
              return <NumberConverter key={index} type="binary" />;
            } else if (block.data.type === 'hex-converter') {
              return <NumberConverter key={index} type="hex" />;
            } else if (block.data.type === 'sign-magnitude-converter') {
              return <NumberConverter key={index} type="sign-magnitude" />;
            } else if (block.data.type === 'ones-complement-converter') {
              return <NumberConverter key={index} type="ones-complement" />;
            } else if (block.data.type === 'twos-complement-converter') {
              return <NumberConverter key={index} type="twos-complement" />;
            } else if (block.data.type === 'excess-converter') {
              return <NumberConverter key={index} type="excess" />;
            } else if (block.data.type === 'gate-simulator') {
              return <LogicGateSimulator key={index} gate={block.data.gate} />;
            } else if (block.data.type === 'half-adder-simulator') {
              return <AdderSimulator key={index} type="half" />;
            } else if (block.data.type === 'full-adder-simulator') {
              return <AdderSimulator key={index} type="full" />;
            }
            return null;

          case 'quiz':
            return <Quiz key={index} questions={block.data} />;

          default:
            return null;
        }
      })}
    </div>
  );
}
