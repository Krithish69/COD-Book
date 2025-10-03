import { useState, useEffect } from 'react';

interface LogicGateSimulatorProps {
  gate: 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR';
}

export default function LogicGateSimulator({ gate }: LogicGateSimulatorProps) {
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(false);
  const [output, setOutput] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    setAnimating(true);
    const timer = setTimeout(() => setAnimating(false), 300);

    switch (gate) {
      case 'AND':
        setOutput(inputA && inputB);
        break;
      case 'OR':
        setOutput(inputA || inputB);
        break;
      case 'NOT':
        setOutput(!inputA);
        break;
      case 'NAND':
        setOutput(!(inputA && inputB));
        break;
      case 'NOR':
        setOutput(!(inputA || inputB));
        break;
      case 'XOR':
        setOutput(inputA !== inputB);
        break;
      case 'XNOR':
        setOutput(inputA === inputB);
        break;
    }

    return () => clearTimeout(timer);
  }, [inputA, inputB, gate]);

  const isOneInput = gate === 'NOT';

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl border-2 border-purple-200 dark:border-purple-900 my-4">
      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">{gate} Gate Simulator</h3>

      <div className="flex flex-col items-center space-y-6">
        <div className="flex gap-8 items-center justify-center w-full">
          <div className="flex flex-col items-center space-y-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Input A</label>
            <button
              onClick={() => setInputA(!inputA)}
              className={`w-16 h-16 rounded-full font-bold text-xl transition-all transform hover:scale-110 active:scale-95 shadow-lg ${
                inputA
                  ? 'bg-green-500 text-white ring-4 ring-green-300'
                  : 'bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              {inputA ? '1' : '0'}
            </button>
          </div>

          {!isOneInput && (
            <div className="flex flex-col items-center space-y-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Input B</label>
              <button
                onClick={() => setInputB(!inputB)}
                className={`w-16 h-16 rounded-full font-bold text-xl transition-all transform hover:scale-110 active:scale-95 shadow-lg ${
                  inputB
                    ? 'bg-green-500 text-white ring-4 ring-green-300'
                    : 'bg-gray-300 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}
              >
                {inputB ? '1' : '0'}
              </button>
            </div>
          )}
        </div>

        <div className="relative">
          <div className={`text-4xl font-bold transition-all duration-300 ${animating ? 'scale-110' : 'scale-100'}`}>
            {gate}
          </div>
          <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 pointer-events-none">
            <circle cx="64" cy="64" r="60" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.2"/>
          </svg>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Output</label>
          <div
            className={`w-20 h-20 rounded-full font-bold text-2xl flex items-center justify-center transition-all shadow-lg ${
              animating ? 'scale-110 rotate-180' : 'scale-100 rotate-0'
            } ${
              output
                ? 'bg-gradient-to-br from-green-400 to-green-600 text-white ring-4 ring-green-300 shadow-green-500/50'
                : 'bg-gradient-to-br from-red-400 to-red-600 text-white ring-4 ring-red-300 shadow-red-500/50'
            }`}
          >
            {output ? '1' : '0'}
          </div>
        </div>

        <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700">
          <div className="text-center">
            <span className="font-mono text-sm text-gray-600 dark:text-gray-400">
              {isOneInput
                ? `${inputA ? '1' : '0'} → ${output ? '1' : '0'}`
                : `${inputA ? '1' : '0'} ${gate} ${inputB ? '1' : '0'} = ${output ? '1' : '0'}`
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
