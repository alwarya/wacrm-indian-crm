import { describe, expect, it } from 'vitest'
import { needsOptOutLine, withOptOutLine } from './opt-out-line'

describe('needsOptOutLine', () => {
  it('asks for a STOP line on marketing templates only', () => {
    expect(needsOptOutLine('Marketing', '')).toBe(true)
    expect(needsOptOutLine('MARKETING', 'Sharma Classes')).toBe(true)
    expect(needsOptOutLine('Utility', '')).toBe(false)
    expect(needsOptOutLine('Authentication', '')).toBe(false)
  })
  it('is satisfied once the footer mentions STOP in any case', () => {
    expect(needsOptOutLine('Marketing', 'Reply STOP to unsubscribe')).toBe(false)
    expect(needsOptOutLine('Marketing', 'मैसेज बंद करने के लिए stop लिखें')).toBe(false)
    expect(needsOptOutLine('Marketing', 'Nonstop deals')).toBe(true)
  })
})

describe('withOptOutLine', () => {
  const line = 'Reply STOP to unsubscribe'
  it('fills an empty footer', () => {
    expect(withOptOutLine('', line, 60)).toBe(line)
    expect(withOptOutLine(null, line, 60)).toBe(line)
  })
  it('appends when both fit', () => {
    expect(withOptOutLine('Sharma Classes', line, 60)).toBe(`Sharma Classes · ${line}`)
  })
  it('replaces a footer that would overflow', () => {
    expect(withOptOutLine('x'.repeat(50), line, 60)).toBe(line)
  })
})
