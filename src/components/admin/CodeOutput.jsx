import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Clipboard, Check, Code2 } from 'lucide-react';

export default function CodeOutput({ title, data }) {
  const [copied, setCopied] = useState(false);
  
  const codeString = `const menuConfig = ${JSON.stringify(data, null, 2)};\n\nexport default menuConfig;`;

  const handleCopy = () => {
    navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-zinc-700 rounded-lg overflow-hidden bg-zinc-900">
      <div className="flex justify-between items-center p-3 bg-zinc-800 border-b border-zinc-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-900/50 flex items-center justify-center">
            <Code2 className="w-4 h-4 text-amber-400" />
          </div>
          <h4 className="font-semibold text-white text-sm">{title}</h4>
        </div>
        <Button 
          onClick={handleCopy} 
          size="sm"
          className={`rounded-md px-3 h-8 font-semibold transition-all text-xs ${
            copied 
              ? 'bg-green-600 text-white' 
              : 'bg-amber-600 hover:bg-amber-700 text-white'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 mr-1.5" />
              Copied!
            </>
          ) : (
            <>
              <Clipboard className="w-3 h-3 mr-1.5" />
              Copy Code
            </>
          )}
        </Button>
      </div>
      
      <div className="relative">
        <pre className="text-[#6EE7B7] p-4 text-xs overflow-auto font-mono leading-relaxed bg-black/50" style={{ maxHeight: '250px' }}>
          <code>{codeString}</code>
        </pre>
      </div>
    </div>
  );
}