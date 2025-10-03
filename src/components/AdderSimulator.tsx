import { useState, useEffect } from 'react';

interface AdderSimulatorProps {
  type: 'half' | 'full';
}

export default function AdderSimulator({ type }: AdderSimulatorProps) {
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(false);
  const [carryIn, setCarryIn] = useState(false);
  const [sum, setSum] = useState(false);
  const [carryOut, setCarryOut] = useState(false);

  useEffect(() => {
    if (type === 'half') {
      setSum(inputA !== inputB);
      setCarryOut(inputA && inputB);
    } else {
      const totalOnes = (inputA ? 1 : 0) + (inputB ? 1 : 0) + (carryIn ? 1 : 0);
      setSum(totalOnes % 2 === 1);
      setCarryOut(totalOnes >= 2);
    }
  }, [inputA, inputB, carryIn, type]);

  const isFullAdder = type === 'full';

  return (
    <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl border-2 border-cyan-200 dark:border-cyan-900 my-4">
      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
        {isFullAdder ? 'Full Adder' : 'Half Adder'} Simulator
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-700 dark:text-gray-300">Inputs</h4>

          <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-700">
            <span className="font-medium text-gray-700 dark:text-gray-300">A:</span>
            <button
              onClick={() => setInputA(!inputA)}
              className={`w-12 h-12 rounded-lg font-bold transition-all transform hover:scale-105 active:scale-95 ${
                inputA ? 'bg-green-500 text-white' : 'bg-gray-300 dark:bg-gray-700 text-gray-600'
              }`}
            >
              {inputA ? '1' : '0'}
            </button>
          </div>

          <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-700">
            <span className="font-medium text-gray-700 dark:text-gray-300">B:</span>
            <button
              onClick={() => setInputB(!inputB)}
              className={`w-12 h-12 rounded-lg font-bold transition-all transform hover:scale-105 active:scale-95 ${
                inputB ? 'bg-green-500 text-white' : 'bg-gray-300 dark:bg-gray-700 text-gray-600'
              }`}
            >
              {inputB ? '1' : '0'}
            </button>
          </div>

          {isFullAdder && (
            <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-700">
              <span className="font-medium text-gray-700 dark:text-gray-300">Carry In:</span>
              <button
                onClick={() => setCarryIn(!carryIn)}
                className={`w-12 h-12 rounded-lg font-bold transition-all transform hover:scale-105 active:scale-95 ${
                  carryIn ? 'bg-green-500 text-white' : 'bg-gray-300 dark:bg-gray-700 text-gray-600'
                }`}
              >
                {carryIn ? '1' : '0'}
              </button>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-gray-700 dark:text-gray-300">Outputs</h4>

          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900 dark:to-cyan-900 rounded-lg border-2 border-blue-300 dark:border-blue-700">
            <span className="font-medium text-gray-700 dark:text-gray-300">Sum:</span>
            <div
              className={`w-12 h-12 rounded-lg font-bold flex items-center justify-center ${
                sum ? 'bg-green-500 text-white' : 'bg-gray-400 text-white'
              }`}
            >
              {sum ? '1' : '0'}
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-900 dark:to-red-900 rounded-lg border-2 border-orange-300 dark:border-orange-700">
            <span className="font-medium text-gray-700 dark:text-gray-300">Carry Out:</span>
            <div
              className={`w-12 h-12 rounded-lg font-bold flex items-center justify-center ${
                carryOut ? 'bg-green-500 text-white' : 'bg-gray-400 text-white'
              }`}
            >
              {carryOut ? '1' : '0'}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-white dark:bg-gray-800 rounded-lg border-2 border-gray-200 dark:border-gray-700">
        <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Binary Addition:</h4>
        <div className="font-mono text-xl text-center">
          <div className="flex justify-center items-center gap-4">
            {isFullAdder && (
              <span className="text-orange-600 dark:text-orange-400">{carryIn ? '1' : '0'}</span>
            )}
          </div>
          <div className="flex justify-center items-center gap-2 mt-2">
            <span>{inputA ? '1' : '0'}</span>
            <span className="text-gray-500">+</span>
            <span>{inputB ? '1' : '0'}</span>
            {isFullAdder && (
              <>
                <span className="text-gray-500">+</span>
                <span>{carryIn ? '1' : '0'}</span>
              </>
            )}
            <span className="text-gray-500">=</span>
          </div>
          <div className="border-t-2 border-gray-300 dark:border-gray-600 mt-2 pt-2 flex justify-center items-center gap-2">
            <span className="text-orange-600 dark:text-orange-400">{carryOut ? '1' : '0'}</span>
            <span className="text-blue-600 dark:text-blue-400">{sum ? '1' : '0'}</span>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            (Decimal: {(inputA ? 1 : 0) + (inputB ? 1 : 0) + (isFullAdder && carryIn ? 1 : 0)} = {(carryOut ? 2 : 0) + (sum ? 1 : 0)})
          </div>
        </div>
      </div>
    </div>
  );
}
