"use client";

import { useState } from "react";
import { Terminal as TerminalIcon, X, Minus, Square } from "lucide-react";

const responses: Record<string, string> = {
  help: "Commands: whoami, projects, skills, coffee, contact, clear. Try not to break production.",
  whoami: "ECE student. Developer. Professional bug creator. Currently building things that solve actual problems.",
  projects: "Fuel Sense AI is live. JOEX AI and William-1 are under construction. KadaiKanakku is on the drawing board.",
  skills: "Python · JavaScript · TypeScript · React · Next.js · Git · Ollama. Skill claims are backed by shipped work.",
  coffee: "Motivation compiling... ERROR: sleep dependency missing. Please try again after caffeine.",
  contact: "Email: add-your-email@example.com — replace this placeholder in Terminal.tsx before launch."
};

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["JOE OS [Version 1.0.26]", "Type 'help' to inspect the machine."]);

  function runCommand(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") { setHistory([]); setInput(""); return; }
    if (command === "projects") document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
    if (command === "contact") document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    const answer = responses[command] || ("Command not found: " + command + ". The computer is fine. The operator is questionable. Type 'help'.");
    setHistory((items) => [...items, "visitor@joe:~$ " + command, answer].slice(-12));
    setInput("");
  }

  return (
    <section className="terminal-section" id="terminal">
      <div className="section-kicker"><span>05 / INTERACTIVE NONSENSE</span><span>OPTIONAL, BUT FUN</span></div>
      <div className="terminal-promo">
        <div><p className="eyebrow">THE COMMAND LINE EXPERIENCE</p><h2>CURIOUS?<br /><span>TYPE SOMETHING.</span></h2><p className="muted-copy">A tiny terminal. Zero actual system access. Relax.</p></div>
        <button className="button button-dark" onClick={() => setOpen((value) => !value)}><TerminalIcon size={16} /> {open ? "CLOSE TERMINAL" : "OPEN TERMINAL"}</button>
      </div>
      {open && <div className="terminal-window">
        <div className="terminal-titlebar"><div className="window-dots"><i /><i /><i /></div><span>joe@portfolio: ~</span><div className="window-controls"><Minus size={13} /><Square size={11} /><button onClick={() => setOpen(false)} aria-label="Close terminal"><X size={14} /></button></div></div>
        <div className="terminal-output" aria-live="polite">{history.map((line, index) => <p key={index} className={line.startsWith("visitor@") ? "terminal-command" : ""}>{line}</p>)}</div>
        <form className="terminal-input" onSubmit={runCommand}><label htmlFor="terminal-command">visitor@joe:~$</label><input id="terminal-command" value={input} onChange={(event) => setInput(event.target.value)} autoComplete="off" spellCheck={false} aria-label="Terminal command" /><button type="submit">RUN ↵</button></form>
      </div>}
    </section>
  );
}
