import { useState, Fragment } from 'react'
import StepTypeBadge from './StepTypeBadge'

export default function PipelinesTab({ pipelines, skills }) {
  const [expanded, setExpanded] = useState(null)
  const getSkillName = (id) => skills.find((s) => s.id === id)?.name || null

  return (
    <div>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal w-10">IDX</th>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">NAME</th>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">STEPS</th>
          </tr>
        </thead>
        <tbody>
          {pipelines.map((pipeline, i) => {
            const isOpen = expanded === pipeline.id
            return (
              <Fragment key={pipeline.id}>
                <tr
                  onClick={() => setExpanded(isOpen ? null : pipeline.id)}
                  className="cursor-pointer hover:bg-bg-hover transition-colors"
                >
                  <td className="text-text-dim text-[10px] tracking-[1px] p-1.5 border-b border-border">
                    {String(i).padStart(2, '0')}
                  </td>
                  <td className="p-1.5 border-b border-border">
                    <div className="text-hi tracking-[1px] uppercase">{pipeline.name}</div>
                    <div className="text-text-dim text-[10px] mt-0.5">{pipeline.description}</div>
                  </td>
                  <td className="text-text-dim text-[10px] tracking-[1px] p-1.5 border-b border-border">
                    {pipeline.steps.length}
                  </td>
                </tr>

                {isOpen && (
                  <tr>
                    <td colSpan="3" className="border-b border-border p-0">
                      <div className="bg-bg-secondary p-3 animate-[fade-in_0.15s_ease]">
                        <div className="pl-4 border-l border-border">
                          {pipeline.steps.map((step, idx) => (
                            <div
                              key={step.step_id}
                              className="flex items-center gap-3 py-1.5 hover:bg-bg-hover transition-colors px-2 -ml-2"
                            >
                              <span className="text-text-dim text-[10px] w-4">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <span className="w-2 h-2 border border-text-dim bg-transparent" />
                              <span className="flex-1 text-[11px] text-text tracking-[1px] uppercase">
                                {step.name}
                              </span>
                              {step.skill_id && (
                                <span className="text-[10px] text-text-dim">
                                  &rarr; {getSkillName(step.skill_id) || step.skill_id}
                                </span>
                              )}
                              <StepTypeBadge type={step.type} />
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 text-[10px] text-text-dim tracking-[1px]">
                          ID: {pipeline.id}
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
      {pipelines.length === 0 && (
        <div className="text-text-dim text-[10px] tracking-[2px] uppercase text-center py-10">
          NO PIPELINES DEFINED
        </div>
      )}
    </div>
  )
}
