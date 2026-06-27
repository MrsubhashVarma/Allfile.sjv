"use client";
import { useState, useRef, useEffect } from 'react';

export default function TerminalOverlay({ isOpen, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { text: 'SYSTEM INTELLIGENCE TERMINAL [VERSION 4.10.26]', type: 'system' },
    { text: 'AUTHENTICATED SESSION INITIALIZED. TYPE "help" FOR AVAILABLE COMMANDS.', type: 'system' },
    { text: '', type: 'blank' }
  ]);
  
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to the bottom of the terminal on new output
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Refocus input whenever terminal is clicked
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCommand = (e) => {
    e.preventDefault();
    const trimmedInput = input.trim().toLowerCase();
    if (!trimmedInput) return;

    const newHistory = [...history, { text: `sys-admin@void:~# ${input}`, type: 'input' }];

    switch (trimmedInput) {
      case 'help':
        newHistory.push(
          { text: 'AVAILABLE CORE ENGINE COMMANDS:', type: 'system' },
          { text: '  logs      - Fetch real-time security threat analysis & firewall logs.', type: 'output' },
          { text: '  network   - Map current infrastructure topology and nodes.', type: 'output' },
          { text: '  acl       - View standard and extended Access Control List configurations.', type: 'output' },
          { text: '  quantum   - Analyze lattice coherence parameters for cryptographic modules.', type: 'output' },
          { text: '  clear     - Wipe local screen terminal display buffers.', type: 'output' },
          { text: '  exit      - Terminate the remote console sub-session.', type: 'output' }
        );
        break;

      case 'logs':
        newHistory.push(
          { text: 'CRITICAL EVENT LOGGER [SYSTEM_THREAT_ANALYSIS]:', type: 'system' },
          { text: '[2026-06-22 14:12:01] INBOUND - ICMP Type 8 Echo Request anomaly detected from source ext-subnet.', type: 'warning' },
          { text: '[2026-06-22 14:15:34] FIREWALL - Drop event on port 22 (SSH) - Multiple validation failures.', type: 'error' },
          { text: '[2026-06-22 14:22:19] SECURITY - Perimeter monitoring nominal. Zero active multi-vector exploits verified.', type: 'success' }
        );
        break;

      case 'network':
        newHistory.push(
          { text: 'INFRASTRUCTURE TOPOLOGY DIRECTORY MAPPING:', type: 'system' },
          { text: '  [GATEWAY] ─── (WLAN SECURITY PROTOCOL) ─── [PERPLEXIHYDRON ENGINE]', type: 'output' },
          { text: '                                                   │', type: 'output' },
          { text: '                                                   ├─── [NODE 01: SECURITY CORE]', type: 'output' },
          { text: '                                                   └─── [NODE 02: QUANTUM MATRIX]', type: 'output' },
          { text: 'STATUS: All pipelines operating at 100% computational integrity.', type: 'success' }
        );
        break;

      case 'acl':
        newHistory.push(
          { text: 'CURRENT ACTIVE FILTER CONFIGURATIONS [ACL_LIST_101]:', type: 'system' },
          { text: '  10 permit tcp any host 192.168.1.50 eq 443 (Secure Interface)', type: 'output' },
          { text: '  20 permit icmp any any established (Stateful echo telemetry)', type: 'output' },
          { text: '  30 deny ip any any log (Strict perimeter compliance enforcement)', type: 'error' }
        );
        break;

      case 'quantum':
        newHistory.push(
          { text: 'INITIALIZING LATTICE BOUNDARY SCAN...', type: 'system' },
          { text: '  Qubit Coherence: 99.987% [STABLE]', type: 'success' },
          { text: '  Entanglement Ratio: 1.414 [OPTIMAL]', type: 'success' },
          { text: '  Cryptographic Defense Layer: Post-Quantum Lattice Active.', type: 'output' }
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'exit':
        onClose();
        setInput('');
        return;

      default:
        newHistory.push({ text: `command not recognized: "${input}". Type "help" for valid execution vectors.`, type: 'error' });
    }

    newHistory.push({ text: '', type: 'blank' });
    setHistory(newHistory);
    setInput('');
  };

  return (
    <div 
      onClick={() => inputRef.current?.focus()}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(2, 2, 5, 0.75)',
        backdropFilter: 'blur(20px)',
        zIndex: 999,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
        cursor: 'text'
      }}
    >
      {/* Console Window */}
      <div 
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '900px',
          height: '70vh',
          background: 'rgba(10, 25, 47, 0.4)',
          border: '1px solid rgba(0, 68, 255, 0.3)',
          borderRadius: '12px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)'
        }}
      >
        {/* Top Header Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem 1.5rem',
          borderBottom: '1px solid rgba(0, 68, 255, 0.2)',
          background: 'rgba(10, 25, 47, 0.6)'
        }}>
          <span style={{ fontSize: '0.85rem', color: '#8892b0', letterSpacing: '0.1em', fontFamily: 'monospace' }}>
            TERMINAL // ROOT_ACCESS_SHELL
          </span>
          <button 
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#ff003c',
              fontSize: '1.2rem',
              cursor: 'pointer',
              fontFamily: 'monospace'
            }}
          >
            [ESC_EXIT]
          </button>
        </div>

        {/* Command Output Buffer */}
        <div style={{
          flexGrow: 1,
          padding: '2rem',
          overflowY: 'auto',
          fontFamily: 'monospace',
          fontSize: '1rem',
          lineHeight: '1.6',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.4rem'
        }}>
          {history.map((line, index) => {
            let textColor = '#ffffff';
            if (line.type === 'system') textColor = '#0088ff';
            if (line.type === 'input') textColor = '#a0aec0';
            if (line.type === 'warning') textColor = '#ffaa00';
            if (line.type === 'error') textColor = '#ff003c';
            if (line.type === 'success') textColor = '#00ffd0';
            if (line.type === 'output') textColor = '#8892b0';

            return (
              <div key={index} style={{ color: textColor, whiteSpace: 'pre-wrap' }}>
                {line.text}
              </div>
            );
          })}
          <div ref={terminalEndRef} />
        </div>

        {/* Input Prompter Line */}
        <form 
          onSubmit={handleCommand}
          style={{
            display: 'flex',
            padding: '1.5rem 2rem',
            borderTop: '1px solid rgba(0, 68, 255, 0.1)',
            background: 'rgba(5, 12, 24, 0.5)',
            alignItems: 'center'
          }}
        >
          <span style={{ color: '#0088ff', fontFamily: 'monospace', marginRight: '0.5rem', whiteSpace: 'nowrap' }}>
            sys-admin@void:~#
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{
              flexGrow: 1,
              background: 'none',
              border: 'none',
              outline: 'none',
              color: '#00ffd0',
              fontFamily: 'monospace',
              fontSize: '1rem',
              width: '100%'
            }}
            maxLength={64}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          />
        </form>
      </div>
    </div>
  );
}