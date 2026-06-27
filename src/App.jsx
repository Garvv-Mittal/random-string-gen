import { useState, useCallback, useEffect } from 'react';

function App() {
  const [length, setLength] = useState(10);
  const [randomString, setRandomString] = useState('');
  const [copied, setCopied] = useState(false);

  // Generate a random string of given length
  const generateString = useCallback((len) => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < len; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }, []);

  // Auto-generate a string on first load, and whenever length changes
  useEffect(() => {
    setRandomString(generateString(length));
  }, [length, generateString]);

  const handleGenerate = () => {
    setRandomString(generateString(length));
    setCopied(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(randomString);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 gap-6 px-4">
      <h1 className="text-2xl font-bold text-gray-800">Random String Generator</h1>

      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md flex flex-col gap-4">
        
        {/* Length slider */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Length: {length}
          </label>
          <input
            type="range"
            min="4"
            max="32"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Display string */}
        <div className="bg-gray-100 p-3 rounded-lg font-mono text-center break-all text-gray-800">
          {randomString}
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleGenerate}
            className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Generate
          </button>
          <button
            onClick={handleCopy}
            className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;