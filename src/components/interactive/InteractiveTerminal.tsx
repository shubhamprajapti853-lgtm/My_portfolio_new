import { useRef, useState, type FormEvent } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { experienceList, personalInfo, projectsList, skillCategories } from '@/data';

interface TerminalEntry {
  id: number;
  command: string;
  lines: string[];
}

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'experience', 'contact', 'clear'] as const;

function evaluateCommand(raw: string): string[] {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case 'help':
      return [
        'Available commands:',
        '  about       - View bio, education & career objective',
        '  skills      - List technical focus tracks & core strengths',
        '  projects    - View portfolio project templates',
        '  experience  - View current status & internship slots',
        '  contact     - Show verified email, phone & location',
        '  clear       - Reset terminal output',
      ];
    case 'about':
      return [
        `Name: ${personalInfo.name}`,
        `Education: B.Tech CSE (1st Year) — Galgotias University, Greater Noida`,
        `Status: ${personalInfo.availability.label}`,
        `Objective: ${personalInfo.careerObjective}`,
      ];
    case 'skills':
      return skillCategories.map(
        (cat) => `${cat.title}: ${cat.items.map((item) => item.name).join(', ')}`,
      );
    case 'projects':
      return projectsList.map(
        (proj, idx) =>
          `[${idx + 1}] ${proj.title} (${proj.category})${proj.isPlaceholder ? ' [Template]' : ''}`,
      );
    case 'experience':
      return experienceList.map(
        (exp) => `• ${exp.position} @ ${exp.company} (${exp.startDate} – ${exp.endDate})`,
      );
    case 'contact':
      return [
        `Email:    ${personalInfo.email}`,
        `Phone:    ${personalInfo.phone}`,
        `Location: ${personalInfo.location}`,
      ];
    default:
      return [`Command not found: "${raw}". Type "help" to see available commands.`];
  }
}

export function InteractiveTerminal() {
  const [input, setInput] = useState('');
  const nextId = useRef(2);
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 1,
      command: 'about',
      lines: evaluateCommand('about'),
    },
  ]);

  const runCommand = (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const lines = evaluateCommand(trimmed);
    const id = nextId.current++;
    setHistory((prev) => [...prev.slice(-5), { id, command: trimmed, lines }]);
    setInput('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCommand(input);
  };

  return (
    <div className="bento-card overflow-hidden rounded-3xl">
      {/* Terminal Titlebar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-obsidian-900/90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-lime-neon/80" />
          </div>
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
            <TerminalIcon className="h-3.5 w-3.5 text-lime-neon" aria-hidden="true" />
            shubham@portfolio:~
          </span>
        </div>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap gap-1.5" aria-label="Quick terminal commands">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="rounded-lg border border-white/10 bg-obsidian-800/80 px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-lime-neon/40 hover:text-lime-neon"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Output Area */}
      <div className="space-y-4 p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
        {history.length === 0 ? (
          <p className="text-zinc-500">Terminal cleared. Type &quot;help&quot; or click a command above.</p>
        ) : (
          history.map((entry) => (
            <div key={entry.id} className="space-y-1.5">
              <div className="flex items-center gap-2 text-lime-neon">
                <span className="text-cyan-neon">$</span>
                <span>{entry.command}</span>
              </div>
              <div className="space-y-1 pl-4 text-zinc-300">
                {entry.lines.map((line, i) => (
                  <p key={`${entry.id}-${i}`} className="whitespace-pre-wrap break-words">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))
        )}

        {/* Command Input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-white/10 pt-3">
          <label htmlFor="portfolio-terminal-input" className="sr-only">
            Terminal command input
          </label>
          <span className="text-cyan-neon" aria-hidden="true">
            $
          </span>
          <input
            id="portfolio-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Type a command (e.g., "help", "skills", "contact")...'
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg border border-lime-neon/35 bg-lime-neon/10 px-3 py-1 text-xs font-medium text-lime-neon transition-colors hover:bg-lime-neon hover:text-obsidian-950"
          >
            Run
          </button>
        </form>
      </div>
    </div>
  );
}
