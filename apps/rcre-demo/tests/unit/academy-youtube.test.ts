import { describe, expect, it } from 'vitest'
import { academy } from '../../src/data/academy'
import { courseById, lessonById, lessonsFor, playableVideo, youtubeEmbedSrc } from '../../src/lib/academy'
import { courseAllowed, publicCourseAllowed } from '../../src/lib/academy-service'
import type { PlatformActor } from '../../src/lib/platform/auth'

const agent: PlatformActor = {
  id: 'yt-agent', userId: 'yt-agent', organizationId: 'yt-org', role: 'agent',
  name: 'YouTube Learner', market: 'Florida', teamId: 'fl', officeId: 'fl',
}

const titles = [
  'Build an AI-Assisted Real Estate Pipeline Tracker',
  'Turn Local Market Research into a NotebookLM Guide',
  'Set Up Muse and Connect Your Everyday Tools',
  'Personalize Your AI Assistant and Character Reference',
  'Set Up ChatGPT for Your Real Estate Business',
  'Build a Listing Presentation with ChatGPT',
  'Set Up a Batch of Real Estate Videos in HeyGen',
  'Make and Revise a Buyer Carousel with Muse',
  'Use a Reference Video to Develop an Original Reel',
  'Full Replay: AI Training for Real Estate Agents (Nov 25)',
]
const ids = ['hitq02O69Zc', 'KAyoaB1QtAA', 'ouvkzj-o56w', 'ksHGPu5KCrE', '3B3wPn8pJSI', 'Xqoj4MOJi5I', 'JBythfghmnU', 'D6ludeSFypI', 'oGIx-XePG4Y', 'y3k5UVZGbCo']

describe('RCRE live-session YouTube course', () => {
  it('adds c15 without changing the imported 14 courses and keeps it off public surfaces', () => {
    expect(academy.courses.slice(0, 14).map(c => c.id)).toEqual(['c01','c02','c03','c04','c05','c06','c07','c08','c09','c10','c11','c12','c13','c14'])
    expect(academy.lessons.filter(l => !l.courseId.startsWith('c15'))).toHaveLength(181)
    const course = courseById('c15')
    expect(course).toMatchObject({
      title: 'AI Training for Real Estate Agents: RCRE Live Sessions',
      description: 'Recorded live AI trainings for River City agents, broken into short lessons plus the full Nov 25 replay.',
      publicPreview: false,
      lessonCount: 10,
    })
    expect(academy.courses.filter(c => c.publicPreview).map(c => c.id)).toEqual(['c01', 'c02', 'c14'])
    expect(publicCourseAllowed('c15', agent.organizationId)).toBe(false)
    expect(courseAllowed(agent, 'c15')).toBe(true)
    expect(academy.totals).toMatchObject({ courses: 15, lessons: 191, lessonsWithVideo: 12 })
  })

  it('embeds each unlisted lesson on youtube-nocookie and leaves protected MP4s on the media API', () => {
    const lessons = lessonsFor('c15')
    expect(lessons.map(l => l.title)).toEqual(titles)
    expect(lessons.map(l => l.order)).toEqual([1,2,3,4,5,6,7,8,9,10])
    lessons.forEach((lesson, index) => {
      expect(playableVideo(lesson)).toEqual({
        kind: 'youtube',
        embedSrc: `https://www.youtube-nocookie.com/embed/${ids[index]}?rel=0`,
        seconds: undefined,
      })
      expect(lesson.video?.src).toBeUndefined()
    })
    const imported = lessonById('c01-l01')!
    expect(imported.video?.src).toBe('/academy/video/c01-l01.mp4')
    expect(imported.video?.youtubeId).toBeUndefined()
    const file = playableVideo(imported)
    if (file) {
      expect(file.kind).toBe('file')
      if (file.kind === 'file') expect(file.src).toBe('/api/academy/media/video/c01-l01.mp4')
    }
    expect(youtubeEmbedSrc('not a url')).toBeUndefined()
    expect(youtubeEmbedSrc('https://evil.example/hitq02O69Zc')).toBeUndefined()
    expect(playableVideo({ ...lessons[0], video: { youtubeId: '../etc/passwd' } })).toBeUndefined()
    expect(playableVideo({ ...lessons[0], status: 'in-production' })).toBeUndefined()
  })
})
