import { useEffect, useRef } from "react";
import { Terminal as XTerm } from "xterm";
import { FitAddon } from "xterm-addon-fit";
import "xterm/css/xterm.css";

const Terminal = ({ setActiveProfile }) => {
  const terminalRef = useRef(null);

  useEffect(() => {
    if (!terminalRef.current) return;

    const term = new XTerm({
      cursorBlink: true,
      fontSize: 14,
      theme: {
        background: "#0d0d0d",
        foreground: "#00ff88",
      },
    });

    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(terminalRef.current);

    setTimeout(() => {
      try { fitAddon.fit(); } catch (e) {}
    }, 50);

    const socket = new WebSocket("ws://localhost:3001");

    socket.onopen = () => {
      term.write("Connected to Secure Sandbox Subsystem");
    };

    socket.onmessage = (event) => {
      const incomingText = event.data;

      if (incomingText.includes("||DATA_STREAM||")) {
        const dataPayload = incomingText.split("||DATA_STREAM||")[1];
        const cleanPayload = dataPayload.replace(/ayush@portfolio:~\$\s*$/g, "");
        
        setActiveProfile(cleanPayload);
        return;
      }

      if (incomingText.includes("\x1b[2J\x1b[H")) {
        setActiveProfile(null);
      }

      term.write(incomingText);
    };

    term.onData((data) => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(data);
      }
    });

    const handleResize = () => {
      try { fitAddon.fit(); } catch (err) {}
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      socket.close();
      term.dispose();
    };
  }, [setActiveProfile]);

  return (
    <div className="terminal w-full h-[500px] flex flex-col bg-[#0d0d0d] no-scrollbar rounded-lg border border-zinc-800 overflow-hidden">
      <div className="terminal-heading border-b border-zinc-800 p-3 bg-[#111]">
        <span className="text-green-500 font-mono text-xs tracking-wider">SYSTEM CONSOLE</span>
      </div>
      <div ref={terminalRef} className="flex-1 pt-15 text-left overflow-hidden no-scrollbar" />
    </div>
  );
};

export default Terminal;