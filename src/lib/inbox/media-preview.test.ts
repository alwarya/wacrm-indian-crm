import { describe, expect, it } from 'vitest'
import { mediaPreviewText, PREVIEW_MAX_CHARS } from './media-preview'

describe('mediaPreviewText', () => {
  it('labels voice notes and photos', () => {
    expect(mediaPreviewText('audio', 'Bhaiya 2 carton aur bhejna')).toBe('🎤 Bhaiya 2 carton aur bhejna')
    expect(mediaPreviewText('image', 'Blue tiles, 60x60, in a box')).toBe('📷 Blue tiles, 60x60, in a box')
  })

  it('collapses whitespace and cuts long text', () => {
    const long = 'word '.repeat(80)
    const out = mediaPreviewText('audio', long)!
    expect(out.length).toBeLessThanOrEqual(PREVIEW_MAX_CHARS + 3) // icon (2 UTF-16 units) + space
    expect(out.endsWith('…')).toBe(true)
    expect(mediaPreviewText('audio', 'a\n\n b')).toBe('🎤 a b')
  })

  it('returns null for empty text', () => {
    expect(mediaPreviewText('audio', '   ')).toBeNull()
  })
})
