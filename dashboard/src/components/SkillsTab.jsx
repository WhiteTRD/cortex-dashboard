import { useState } from 'react'

export default function SkillsTab({ skills }) {
  const [expanded, setExpanded] = useState(null)

  return (
    <div>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal w-10">IDX</th>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">NAME</th>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">TAGS</th>
            <th className="text-[9px] tracking-[2px] uppercase text-text-dim text-left p-1.5 border-b border-border font-normal">VER</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((skill, i) => {
            const isOpen = expanded === skill.id
            return (
              <Fragment key={skill.id}>
                <tr
                  onClick={() => setExpanded(isOpen ? null : skill.id)}
                  className="cursor-pointer hover:bg-bg-hover transition-colors"
                >
                  <td className="text-text-dim text-[10px] tracking-[1px] p-1.5 border-b border-border">
                    {String(i).padStart(2, '0')}
                  </td>
                  <td className="p-1.5 border-b border-border">
                    <div className="text-hi tracking-[1px] uppercase">{skill.name}</div>
                    <div className="text-text-dim text-[10px] mt-0.5">{skill.description}</div>
                  </td>
                  <td className="p-1.5 border-b border-border">
                    <div className="flex gap-1">
                      {skill.tags.map((tag) => (
                        <span key={tag} className="px-1 border border-border text-text-dim text-[9px] tracking-[1px] uppercase">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="text-text-dim text-[10px] tracking-[1px] p-1.5 border-b border-border">
                    v{skill.version}
                  </td>
                </tr>

                {isOpen && (
                  <tr>
                    <td colSpan="4" className="border-b border-border p-0">
                      <div className="bg-bg-secondary p-3 animate-[fade-in_0.15s_ease] space-y-3">
                        {/* Prompt */}
                        <div>
                          <div className="text-[9px] tracking-[2px] uppercase text-text-dim mb-1">PROMPT</div>
                          <div className="text-text bg-bg border border-border p-3 whitespace-pre-wrap leading-relaxed">
                            {skill.prompt}
                          </div>
                        </div>

                        {/* Schemas */}
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <div className="text-[9px] tracking-[2px] uppercase text-text-dim mb-1">INPUT_SCHEMA</div>
                            <div className="text-text-dim bg-bg border border-border p-2 text-[10px]">
                              {JSON.stringify(skill.input_schema, null, 2)}
                            </div>
                          </div>
                          <div>
                            <div className="text-[9px] tracking-[2px] uppercase text-text-dim mb-1">OUTPUT_SCHEMA</div>
                            <div className="text-text-dim bg-bg border border-border p-2 text-[10px]">
                              {JSON.stringify(skill.output_schema, null, 2)}
                            </div>
                          </div>
                        </div>

                        {/* Meta */}
                        <div className="flex gap-4 text-[10px] text-text-dim tracking-[1px]">
                          <span>ID: {skill.id}</span>
                          {skill.config.temperature !== undefined && (
                            <span>TEMP: {skill.config.temperature}</span>
                          )}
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
      {skills.length === 0 && (
        <div className="text-text-dim text-[10px] tracking-[2px] uppercase text-center py-10">
          NO SKILLS DEFINED
        </div>
      )}
    </div>
  )
}

import { Fragment } from 'react'
