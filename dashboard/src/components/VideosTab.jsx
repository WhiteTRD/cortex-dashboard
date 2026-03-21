import { useState } from 'react'
import StatusBadge from './StatusBadge'
import StepTypeBadge from './StepTypeBadge'

export default function VideosTab({ videos, pipelines }) {
  const [expanded, setExpanded] = useState(null)
  const getPipeline = (id) => pipelines.find((p) => p.id === id)

  return (
    <div>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal w-10">IDX</th>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">TITLE</th>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">STATUS</th>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">PROGRESS</th>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">STEP</th>
          </tr>
        </thead>
        <tbody>
          {videos.map((video, i) => {
            const pipeline = getPipeline(video.pipeline_id)
            const steps = pipeline?.steps || []
            const doneSteps = steps.filter(s => video.steps[s.step_id]?.status === 'done').length
            const totalSteps = steps.length
            const currentStep = steps.find(s => s.step_id === video.current_step_id)
            const isOpen = expanded === video.id

            return (
              <Fragment key={video.id}>
                <tr
                  onClick={() => setExpanded(isOpen ? null : video.id)}
                  className="cursor-pointer hover:bg-bg-hover transition-colors"
                >
                  <td className="text-text-dim text-[10px] tracking-[1px] p-1.5 border-b border-border">
                    {String(i).padStart(2, '0')}
                  </td>
                  <td className="text-text p-1.5 border-b border-border tracking-[1px]">
                    {video.title}
                  </td>
                  <td className="p-1.5 border-b border-border">
                    <StatusBadge status={video.status} />
                  </td>
                  <td className="p-1.5 border-b border-border">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-[2px]">
                        {steps.map((s) => {
                          const st = video.steps[s.step_id]?.status || 'pending'
                          return (
                            <div
                              key={s.step_id}
                              className={`w-2.5 h-1.5 ${
                                st === 'done' ? 'bg-text' :
                                st === 'in_progress' ? 'bg-text-dim' :
                                'bg-border'
                              }`}
                            />
                          )
                        })}
                      </div>
                      <span className="text-text-dim text-[10px]">{doneSteps}/{totalSteps}</span>
                    </div>
                  </td>
                  <td className="text-text-dim text-[10px] p-1.5 border-b border-border tracking-[1px] uppercase">
                    {currentStep?.name || '—'}
                  </td>
                </tr>

                {isOpen && (
                  <tr>
                    <td colSpan="5" className="border-b border-border p-0">
                      <div className="bg-bg-secondary p-3 animate-[fade-in_0.15s_ease]">
                        {/* Video info */}
                        <div className="flex gap-4 text-[10px] text-text-dim mb-3 tracking-[1px]">
                          <span>ID: {video.id}</span>
                          {video.source_url && (
                            <span>
                              SRC:{' '}
                              <a
                                href={video.source_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-text hover:text-hi transition-colors"
                              >
                                {new URL(video.source_url).hostname}
                              </a>
                            </span>
                          )}
                          <span>PIPE: {pipeline?.name || video.pipeline_id}</span>
                        </div>

                        {/* Steps timeline */}
                        <div className="pl-4 border-l border-border">
                          {steps.map((step, idx) => {
                            const stepData = video.steps[step.step_id] || { status: 'pending' }
                            const isCurrent = video.current_step_id === step.step_id
                            return (
                              <div
                                key={step.step_id}
                                className={`flex items-center gap-3 py-1.5 ${isCurrent ? 'bg-accent-light px-2 -ml-2' : ''}`}
                              >
                                <span className="text-text-dim text-[10px] w-4">{String(idx + 1).padStart(2, '0')}</span>
                                <StepIndicator status={stepData.status} />
                                <span className={`flex-1 text-[11px] tracking-[1px] uppercase ${
                                  stepData.status === 'done' ? 'text-text-dim line-through' :
                                  isCurrent ? 'text-hi' : 'text-text'
                                }`}>
                                  {step.name}
                                </span>
                                <StepTypeBadge type={step.type} />
                                <StatusBadge status={stepData.status} />
                                {stepData.completed_at && (
                                  <span className="text-[10px] text-text-dim tracking-[1px]">
                                    {fmtDate(stepData.completed_at)}
                                  </span>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            )
          })}
        </tbody>
      </table>
      {videos.length === 0 && (
        <div className="text-text-dim text-[10px] tracking-[2px] uppercase text-center py-10">
          NO VIDEOS FOUND
        </div>
      )}
    </div>
  )
}

import { Fragment } from 'react'

function StepIndicator({ status }) {
  if (status === 'done') {
    return <span className="w-2 h-2 bg-text" />
  }
  if (status === 'in_progress') {
    return <span className="w-2 h-2 border border-text bg-transparent animate-[pulse_2s_ease-in-out_infinite]" />
  }
  return <span className="w-2 h-2 border border-border bg-transparent" />
}

function fmtDate(d) {
  if (!d) return ''
  const dt = new Date(d)
  return dt.toLocaleDateString('en-US', { month: 'short', day: '2-digit' }).toUpperCase()
}
