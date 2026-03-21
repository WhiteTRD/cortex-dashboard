import { useState } from 'react'

export default function AuthScreen({ onAuth }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!onAuth(password)) {
      setError('AUTHENTICATION FAILED — INVALID KEY')
      setPassword('')
    }
  }

  return (
    <div className="h-screen flex items-center justify-center bg-bg">
      <form onSubmit={handleSubmit} className="w-full max-w-[500px] px-10 text-center">
        <div className="text-sm text-hi tracking-[4px] uppercase font-normal mb-10">
          CORTEX <span className="text-text-dim">//</span> PIPELINE_MANAGER
        </div>

        <div className="text-text-dim text-[11px] tracking-[2px] uppercase mb-3 text-left">
          ENTER ACCESS KEY <span className="animate-[blink_1s_step-end_infinite] text-hi">_</span>
        </div>

        <div className="flex items-center border border-border">
          <span className="text-text-dim px-2.5 py-2 shrink-0">&gt;</span>
          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError('') }}
            placeholder="••••••••••••"
            autoFocus
            className="flex-1 bg-transparent border-none text-hi font-[inherit] text-[11px]
              py-2 pr-2.5 outline-none tracking-[1px] placeholder:text-[#222]"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-transparent border border-border text-text-dim font-[inherit]
            text-[10px] tracking-[3px] uppercase py-2.5 cursor-pointer mt-2
            transition-all hover:border-text-dim hover:text-text"
        >
          AUTHENTICATE
        </button>

        {error && (
          <div className="text-text-dim text-[10px] tracking-[1px] mt-3 uppercase">
            {error}
          </div>
        )}

        <div className="text-border text-[9px] mt-10 tracking-[2px] leading-loose">
          ——— SYSTEM v3.2.0 ———<br />
          PROTOCOL: SECURE // ENCRYPTED<br />
          ════════════════════════════
        </div>
      </form>
    </div>
  )
}
