import { useState } from 'react';

interface NumberConverterProps {
  type: 'binary' | 'hex' | 'sign-magnitude' | 'ones-complement' | 'twos-complement' | 'excess';
}

export default function NumberConverter({ type }: NumberConverterProps) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const convertBinary = (val: string) => {
    const num = parseInt(val, 10);
    if (isNaN(num)) return 'Invalid input';
    return `Binary: ${num.toString(2).padStart(8, '0')}\nDecimal: ${num}`;
  };

  const convertHex = (val: string) => {
    const num = parseInt(val, 10);
    if (isNaN(num)) return 'Invalid input';
    return `Hexadecimal: ${num.toString(16).toUpperCase()}\nDecimal: ${num}\nBinary: ${num.toString(2).padStart(8, '0')}`;
  };

  const convertSignMagnitude = (val: string) => {
    const num = parseInt(val, 10);
    if (isNaN(num) || num < -127 || num > 127) return 'Invalid input (range: -127 to 127)';

    if (num >= 0) {
      return `+${num}: ${num.toString(2).padStart(8, '0')}`;
    } else {
      const magnitude = Math.abs(num).toString(2).padStart(7, '0');
      return `${num}: 1${magnitude}`;
    }
  };

  const convertOnesComplement = (val: string) => {
    const num = parseInt(val, 10);
    if (isNaN(num) || num < -127 || num > 127) return 'Invalid input (range: -127 to 127)';

    if (num >= 0) {
      return `+${num}: ${num.toString(2).padStart(8, '0')}`;
    } else {
      const positive = Math.abs(num).toString(2).padStart(8, '0');
      const inverted = positive.split('').map(b => b === '0' ? '1' : '0').join('');
      return `${num}: ${inverted}\n(Inverted bits of +${Math.abs(num)})`;
    }
  };

  const convertTwosComplement = (val: string) => {
    const num = parseInt(val, 10);
    if (isNaN(num) || num < -128 || num > 127) return 'Invalid input (range: -128 to 127)';

    if (num >= 0) {
      return `+${num}: ${num.toString(2).padStart(8, '0')}`;
    } else {
      const positive = Math.abs(num).toString(2).padStart(8, '0');
      const inverted = positive.split('').map(b => b === '0' ? '1' : '0').join('');
      const twosComp = (parseInt(inverted, 2) + 1).toString(2).padStart(8, '0');
      return `${num}: ${twosComp}\n(Invert +${Math.abs(num)} and add 1)`;
    }
  };

  const convertExcess = (val: string) => {
    const num = parseInt(val, 10);
    if (isNaN(num) || num < -128 || num > 127) return 'Invalid input (range: -128 to 127)';

    const biased = num + 128;
    return `${num}: ${biased.toString(2).padStart(8, '0')}\n(${num} + 128 = ${biased})`;
  };

  const handleConvert = () => {
    switch (type) {
      case 'binary':
        setResult(convertBinary(input));
        break;
      case 'hex':
        setResult(convertHex(input));
        break;
      case 'sign-magnitude':
        setResult(convertSignMagnitude(input));
        break;
      case 'ones-complement':
        setResult(convertOnesComplement(input));
        break;
      case 'twos-complement':
        setResult(convertTwosComplement(input));
        break;
      case 'excess':
        setResult(convertExcess(input));
        break;
    }
  };

  const getTitle = () => {
    switch (type) {
      case 'binary': return 'Decimal to Binary Converter';
      case 'hex': return 'Decimal to Hexadecimal Converter';
      case 'sign-magnitude': return 'Sign-Magnitude Converter';
      case 'ones-complement': return "One's Complement Converter";
      case 'twos-complement': return "Two's Complement Converter";
      case 'excess': return 'Excess-128 Converter';
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl border-2 border-blue-200 dark:border-blue-900 my-4">
      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">{getTitle()}</h3>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleConvert()}
          placeholder="Enter decimal number"
          className="flex-1 px-4 py-3 rounded-lg border-2 border-blue-300 dark:border-blue-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
        <button
          onClick={handleConvert}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg"
        >
          Convert
        </button>
      </div>
      {result && (
        <div className="mt-4 p-4 bg-white dark:bg-gray-800 rounded-lg border-2 border-green-300 dark:border-green-700 shadow-inner">
          <pre className="text-lg font-mono text-gray-800 dark:text-gray-100 whitespace-pre-wrap">{result}</pre>
        </div>
      )}
    </div>
  );
}
