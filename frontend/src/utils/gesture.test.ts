import { describe, it, expect } from 'vitest'
import {
  scrollTargetFor,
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
      'pages',
      'no mouse input asked for: PageUp and PageDown, not arrow keys',
    ],
    ['alternate', 'x10', 'pages', 'x10 has no wheel reports, so the same'],
    [
      'alternate',
      'vt200',
      'application',
      'a program that asked for mouse input gets the wheel as a report',
    ],
    ['alternate', 'any', 'application', 'as above, any-event protocol'],
  ]

  for (const [buffer, mouse, want, why] of cases) {
    it(`${buffer} + ${mouse} -> ${want}: ${why}`, () => {
      expect(scrollTargetFor(buffer, mouse)).toBe(want)
    })
  }
})
