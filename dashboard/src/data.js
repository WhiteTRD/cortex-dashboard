import grandArchive from '@data/channels/grand-archive.json'

export const channels = [grandArchive]

export function getChannel(id) {
  return channels.find((c) => c.id === id)
}

export function getAllVideos() {
  return channels.flatMap((c) =>
    c.videos.map((v) => ({ ...v, channel_id: c.id, channel_name: c.name }))
  )
}

export function getStats() {
  const videos = getAllVideos()
  return {
    channels: channels.length,
    videos: videos.length,
    skills: channels.reduce((sum, c) => sum + c.skills.length, 0),
    pipelines: channels.reduce((sum, c) => sum + c.pipelines.length, 0),
    inProgress: videos.filter((v) => v.status === 'in_progress').length,
    ideas: videos.filter((v) => v.status === 'idea').length,
    done: videos.filter((v) => v.status === 'done' || v.status === 'published').length,
  }
}
