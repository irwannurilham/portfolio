import React, { useState, useEffect, memo } from 'react';
import gsap from 'gsap';

const CodeTyping = () => {
  const codeLines = [
    { text: '// Initializing Lego Master System v2.0', color: 'text-gray-500 italic' },
    { text: 'import', color: 'text-legoBlue' },
    { text: ' { Brick, System } ', color: 'text-white' },
    { text: 'from', color: 'text-legoBlue' },
    { text: ' "irwan-core"', color: 'text-legoRed' },
    { text: ';', color: 'text-white' },
    { text: '\n', color: '' },
    { text: 'const', color: 'text-legoBlue' },
    { text: ' deploySystem', color: 'text-legoYellow' },
    { text: ' = ', color: 'text-white' },
    { text: 'async ', color: 'text-legoBlue' },
    { text: '()', color: 'text-legoYellow' },
    { text: ' => ', color: 'text-legoBlue' },
    { text: '{', color: 'text-white' },
    { text: '\n  await', color: 'text-legoBlue' },
    { text: ' System.', color: 'text-white' },
    { text: 'assemble', color: 'text-legoGreen' },
    { text: '(', color: 'text-white' },
    { text: 'new ', color: 'text-legoBlue' },
    { text: 'Brick', color: 'text-legoYellow' },
    { text: '(', color: 'text-white' },
    { text: '"AI_CORE"', color: 'text-legoRed' },
    { text: ')', color: 'text-white' },
    { text: ')', color: 'text-white' },
    { text: ';', color: 'text-white' },
    { text: '\n  console.', color: 'text-white' },
    { text: 'log', color: 'text-legoGreen' },
    { text: '(', color: 'text-white' },
    { text: '"[SYSTEM] Precision Lock: 100%"', color: 'text-legoRed' },
    { text: ')', color: 'text-white' },
    { text: ';', color: 'text-white' },
    { text: '\n  return ', color: 'text-legoBlue' },
    { text: 'System.', color: 'text-white' },
    { text: 'status', color: 'text-legoYellow' },
    { text: ' === ', color: 'text-white' },
    { text: '"READY"', color: 'text-legoRed' },
    { text: ' ? ', color: 'text-white' },
    { text: '"GO"', color: 'text-legoRed' },
    { text: ' : ', color: 'text-white' },
    { text: '"RETRY"', color: 'text-legoRed' },
    { text: ';', color: 'text-white' },
    { text: '\n};', color: 'text-white' },
    { text: '\n\n// Monitoring performance...', color: 'text-gray-500 italic' },
    { text: '\nsetInterval', color: 'text-legoGreen' },
    { text: '(', color: 'text-white' },
    { text: '()', color: 'text-legoYellow' },
    { text: ' => ', color: 'text-legoBlue' },
    { text: 'System.', color: 'text-white' },
    { text: 'heartbeat', color: 'text-legoGreen' },
    { text: '()', color: 'text-white' },
    { text: ', 1000', color: 'text-legoRed' },
    { text: ')', color: 'text-white' },
    { text: ';', color: 'text-white' },
  ];

  const [displayText, setDisplayText] = useState([]);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (lineIndex < codeLines.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => [...prev, codeLines[lineIndex]]);
        setLineIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      // Reset after a delay to loop
      const resetTimer = setTimeout(() => {
        setDisplayText([]);
        setLineIndex(0);
      }, 3000);
      return () => clearTimeout(resetTimer);
    }
  }, [lineIndex]);

  return (
    <div className="font-mono text-xs md:text-sm leading-relaxed h-full w-full p-8 bg-[#0d1117] rounded-3xl border-2 border-white/5 shadow-inner flex flex-col relative overflow-hidden">
      <pre className="whitespace-pre-wrap">
        {displayText.map((part, i) => (
          <span key={i} className={`${part.color}`}>{part.text}</span>
        ))}
        <span className="w-2 h-4 bg-legoYellow animate-pulse ml-1 inline-block align-middle"></span>
      </pre>
      
      {/* Decorative background numbers/code bits */}
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none text-[8px] text-white space-y-1">
         <div>0101010101</div>
         <div>1010101010</div>
         <div>SYSTEM_OK</div>
      </div>
    </div>
  );
};

export default memo(CodeTyping);
