import { channels, getStats } from '../data'

export default function Overview({ onSelectChannel }) {
  const stats = getStats()

  return (
    <div className="h-screen flex flex-col bg-bg">
      {/* Header */}
      <header className="border-b border-border shrink-0 h-8">
        <div className="max-w-[1100px] mx-auto flex items-center justify-between px-3 py-1.5 h-full">
        <div className="flex items-center gap-3">
          <div className="text-xs text-hi tracking-[3px] uppercase font-normal">
            CORTEX <span className="text-text-dim">//</span> PIPELINE_MANAGER
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-text-dim tracking-[1px] uppercase">
            <span className="animate-[blink_1.5s_step-end_infinite] text-text">&#9658;</span>
            <span className="w-1.5 h-1.5 bg-text animate-[pulse_2s_ease-in-out_infinite]" />
            ONLINE
          </div>
        </div>
        <div className="flex gap-4">
          <span className="text-[10px] tracking-[1px] uppercase text-text-dim">
            CH: <span className="text-text font-normal">{stats.channels}</span>
          </span>
          <span className="text-[10px] tracking-[1px] uppercase text-text-dim">
            VID: <span className="text-text font-normal">{stats.videos}</span>
          </span>
          <span className="text-[10px] tracking-[1px] uppercase text-text-dim">
            SKL: <span className="text-text font-normal">{stats.skills}</span>
          </span>
          <span className="text-[10px] tracking-[1px] uppercase text-text-dim">
            PIP: <span className="text-text font-normal">{stats.pipelines}</span>
          </span>
        </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-4 animate-[fade-in_0.2s_ease]">
        <div className="max-w-[1100px] mx-auto">
        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 mb-6">
          <StatCell label="ACTIVE" value={stats.inProgress} />
          <StatCell label="IDEAS" value={stats.ideas} />
          <StatCell label="COMPLETED" value={stats.done} />
          <StatCell label="TOTAL_VID" value={stats.videos} />
        </div>

        {/* Channels */}
        <div className="flex items-center justify-between pb-3 border-b border-border mb-4">
          <div className="text-xs tracking-[3px] uppercase text-hi font-normal">
            CHANNELS
          </div>
          <div className="text-[10px] text-text-dim tracking-[1px] uppercase">
            {channels.length} REGISTERED
          </div>
        </div>

        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">IDX</th>
              <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">NAME</th>
              <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">HANDLE</th>
              <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">VIDEOS</th>
              <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">SKILLS</th>
              <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">NICHE</th>
            </tr>
          </thead>
          <tbody>
            {channels.map((ch, i) => (
              <tr
                key={ch.id}
                onClick={() => onSelectChannel(ch.id)}
                className="cursor-pointer hover:bg-bg-hover transition-colors"
              >
                <td className="text-text-dim text-[10px] tracking-[1px] p-1.5 border-b border-border w-10">
                  {String(i).padStart(2, '0')}
                </td>
                <td className="text-hi p-1.5 border-b border-border tracking-[1px] uppercase">
                  {ch.name}
                </td>
                <td className="text-text-dim p-1.5 border-b border-border text-[10px]">
                  {ch.youtube_handle}
                </td>
                <td className="p-1.5 border-b border-border">
                  <span className="text-text">{ch.videos.length}</span>
                  <span className="text-text-dim text-[10px] ml-1">
                    ({ch.videos.filter(v => v.status === 'in_progress').length} active)
                  </span>
                </td>
                <td className="text-text-dim p-1.5 border-b border-border text-[10px]">
                  {ch.skills.length}
                </td>
                <td className="text-text-dim p-1.5 border-b border-border text-[10px] tracking-[1px] uppercase">
                  {ch.niche}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border shrink-0 h-6 text-[10px]">
        <div className="max-w-[1100px] mx-auto flex items-center justify-between px-3 py-1 h-full">
          <div className="text-text-dim tracking-[1px] uppercase">
            STATUS: <span className="text-text">NOMINAL</span>
          </div>
          <div className="text-text-dim tracking-[2px]">.ch .vid .skl .pip</div>
        </div>
      </footer>
    </div>
  )
}

function StatCell({ label, value }) {
  return (
    <div className="border border-border p-4 text-center">
      <div className="text-[28px] text-hi font-normal tracking-[2px] mb-1">{value}</div>
      <div className="text-[9px] text-text-dim tracking-[2px] uppercase">{label}</div>
    </div>
  )
}
