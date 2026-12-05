import React from "react";

export default function SimpleMarkdown({ text }: { text: string }) {
  const blocks = text.split(/```([\s\S]*?)```/g);

  return (
    <div className="space-y-2 text-sm leading-relaxed">
      {blocks.map((block, idx) => {
        if (idx % 2 === 1) {
          const lines = block.trim().split("\n");
          const firstLine = lines[0]?.trim();
          const hasLang = firstLine && !firstLine.includes(" ") && firstLine.length < 16;
          const code = hasLang ? lines.slice(1).join("\n") : block.trim();
          return (
            <pre
              key={idx}
              className="overflow-x-auto rounded-xl bg-plum-deep p-3 font-mono text-xs text-cream"
            >
              <code>{code}</code>
            </pre>
          );
        }

        return block
          .split("\n")
          .filter((l) => l.trim().length > 0)
          .map((line, lIdx) => {
            const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
            return (
              <p key={`${idx}-${lIdx}`}>
                {parts.map((part, pIdx) => {
                  if (part.startsWith("**") && part.endsWith("**")) {
                    return (
                      <strong key={pIdx} className="font-semibold">
                        {part.slice(2, -2)}
                      </strong>
                    );
                  }
                  if (part.startsWith("`") && part.endsWith("`")) {
                    return (
                      <code key={pIdx} className="rounded bg-black/10 px-1 py-0.5 font-mono text-xs">
                        {part.slice(1, -1)}
                      </code>
                    );
                  }
                  return <React.Fragment key={pIdx}>{part}</React.Fragment>;
                })}
              </p>
            );
          });
      })}
    </div>
  );
}
