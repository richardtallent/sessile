import { describe, it, expect } from 'vitest'
import {
  scrollTargetFor,
  selectionSpan,
  type BufferType,
  type MouseTracking,
  type ScrollTarget,
} from './gesture'

describe('scrollTargetFor', () => {
  const cases: [BufferType, MouseTracking, ScrollTarget, string][] = [
    ['normal', 'none', 'backlog', 'a plain shell scrolls its own backlog'],
    [
      'normal',
      'x10',
      'backlog',
      'x10 reports button presses only, so a wheel is still ours',
    ],
    [
      'normal',
      'vt200',
      'application',
      'a program tracking the mouse wants the scroll as a report',
    ],
    ['normal', 'drag', 'application', 'as above, drag protocol'],
    ['normal', 'any', 'application', 'as above, any-event protocol'],
    [
      'alternate',
      'none',
      'application',
      'the alternate screen has no scrollback: less and vim scroll themselves',
    ],
    [
      'alternate',
      'x10',
      'application',
      'still the alternate screen, whatever the mouse mode',
    ],
    ['alternate', 'any', 'application', 'both reasons at once'],
  ]

  for (const [buffer, mouse, want, why] of cases) {
    it(`${buffer} + ${mouse} -> ${want}: ${why}`, () => {
      expect(scrollTargetFor(buffer, mouse)).toBe(want)
    })
  }
})

describe('selectionSpan', () => {
  const cols = 10

  it('selects a single cell when both ends are the same', () => {
    expect(selectionSpan({ col: 3, row: 2 }, { col: 3, row: 2 }, cols)).toEqual({
      col: 3,
      row: 2,
      length: 1,
    })
  })

  it('runs across a line break in reading order', () => {
    // (8,1) to (1,2): (8,1), (9,1), then (0,2), (1,2) on the next row.
    expect(selectionSpan({ col: 8, row: 1 }, { col: 1, row: 2 }, cols)).toEqual({
      col: 8,
      row: 1,
      length: 4,
    })
  })

  it('selects backwards when the finger is dragged above the anchor', () => {
    expect(selectionSpan({ col: 1, row: 2 }, { col: 8, row: 1 }, cols)).toEqual({
      col: 8,
      row: 1,
      length: 4,
    })
  })
})
