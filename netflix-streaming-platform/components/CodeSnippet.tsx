'use client';

interface CodeSnippetProps {
  code: string;
  language?: string;
  title?: string;
}

export default function CodeSnippet({ code, language = 'javascript', title }: CodeSnippetProps) {
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700 mt-4">
      {title && (
        <div className="bg-gray-800 px-4 py-2 border-b border-gray-700">
          <p className="text-white font-semibold text-sm">{title}</p>
        </div>
      )}
      <div className="overflow-x-auto">
        <pre className="p-4 text-gray-300 text-sm font-mono leading-relaxed">
          <code>{code}</code>
        </pre>
      </div>
      <div className="px-4 py-2 bg-gray-800 border-t border-gray-700 text-xs text-gray-400">
        {language}
      </div>
    </div>
  );
}
