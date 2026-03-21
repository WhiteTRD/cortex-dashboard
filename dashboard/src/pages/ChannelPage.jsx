import { useState } from 'react'
import { getChannel } from '../data'
import SkillsTab from '../components/SkillsTab'
import PipelinesTab from '../components/PipelinesTab'
import VideosTab from '../components/VideosTab'

const TABS = [
  { key: 'videos', label: 'VIDEOS', icon: 'VID' },
  { key: 'pipelines', label: 'PIPELINES', icon: 'PIP' },
  { key: 'skills', label: 'SKILLS', icon: 'SKL' },
]

export default function ChannelPage({ channelId, onBack }) {
  const channel = getChannel(channelId)
  const [activeTab, setActiveTab] = useState('videos')

  if (!channel) {
    return (
      <div className="h-screen bg-bg flex items-center justify-center">
        <p className="text-text-dim text-[10px] tracking-[2px] uppercase">CHANNEL NOT FOUND</p>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col bg-bg">
      {/* Header */}
      <header className="border-b border-border shrink-0 h-8">
        <div className="max-w-[1100px] mx-auto flex items-center justify-between px-3 py-1.5 h-full">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="text-text-dim hover:text-text transition-colors text-[10px] tracking-[1px]
              uppercase cursor-pointer bg-transparent border-none font-[inherit]"
          >
            &lt; BACK
          </button>
          <span className="text-text-dim">//</span>
          <span className="text-xs text-hi tracking-[3px] uppercase font-normal">
            {channel.name}
          </span>
        </div>
        <div className="flex gap-4">
          <span className="text-[10px] tracking-[1px] uppercase text-text-dim">
            {channel.youtube_handle}
          </span>
          <span className="text-[10px] tracking-[1px] uppercase text-text-dim">
            {channel.language.toUpperCase()}
          </span>
        </div>
        </div>
      </header>

      {/* Tab bar */}
      <div className="border-b border-border shrink-0">
        <div className="max-w-[1100px] mx-auto flex">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-[10px] tracking-[2px] uppercase font-normal cursor-pointer
              bg-transparent border-none font-[inherit] relative transition-colors
              ${activeTab === tab.key
                ? 'text-hi bg-bg-hover'
                : 'text-text-dim hover:text-text hover:bg-bg-secondary'
              }`}
          >
            <span className="text-text-dim mr-1.5">{tab.icon}</span>
            {tab.label}
            {activeTab === tab.key && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-text" />
            )}
          </button>
        ))}
        <div className="flex-1" />
        <div className="flex items-center px-3 gap-4 text-[10px] tracking-[1px] uppercase text-text-dim">
          <span>VID: <span className="text-text">{channel.videos.length}</span></span>
          <span>SKL: <span className="text-text">{channel.skills.length}</span></span>
          <span>PIP: <span className="text-text">{channel.pipelines.length}</span></span>
        </div>
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 overflow-y-auto p-4 animate-[fade-in_0.2s_ease]">
        <div className="max-w-[1100px] mx-auto">
        {activeTab === 'videos' && (
          <VideosTab videos={channel.videos} pipelines={channel.pipelines} />
        )}
        {activeTab === 'pipelines' && (
          <PipelinesTab pipelines={channel.pipelines} skills={channel.skills} />
        )}
        {activeTab === 'skills' && <SkillsTab skills={channel.skills} />}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border shrink-0 h-6 text-[10px]">
        <div className="max-w-[1100px] mx-auto flex items-center justify-between px-3 py-1 h-full">
          <div className="text-text-dim tracking-[1px] uppercase">
            CHANNEL: <span className="text-text">{channel.id}</span>
          </div>
          <div className="text-text-dim tracking-[2px]">{channel.niche}</div>
        </div>
      </footer>
    </div>
  )
}
