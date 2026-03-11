import { describe, it, expect } from 'vitest';
import { cn, timeAgo } from './utils';

describe('cn', () => {
  it('should merge class names', () => {
    const result = cn('foo', 'bar');
    expect(result).toBe('foo bar');
  });

  it('should handle empty inputs', () => {
    const result = cn();
    expect(result).toBe('');
  });

  it('should handle arrays', () => {
    const result = cn(['foo', 'bar']);
    expect(result).toBe('foo bar');
  });

  it('should handle conditional classes', () => {
    const result = cn('foo', false && 'bar', 'baz');
    expect(result).toBe('foo baz');
  });
});

describe('timeAgo', () => {
  it('should return "الآن" for dates less than a minute ago', () => {
    const now = new Date().toISOString();
    expect(timeAgo(now)).toBe('الآن');
  });

  it('should return minutes for dates less than an hour ago', () => {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60000).toISOString();
    expect(timeAgo(fiveMinutesAgo)).toBe('منذ 5 دقيقة');
  });

  it('should return hours for dates less than a day ago', () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 3600000).toISOString();
    expect(timeAgo(twoHoursAgo)).toBe('منذ 2 ساعة');
  });

  it('should return days for dates more than a day ago', () => {
    const threeDaysAgo = new Date(Date.now() - 3 * 86400000).toISOString();
    expect(timeAgo(threeDaysAgo)).toBe('منذ 3 يوم');
  });

  it('should convert 60 minutes to hours', () => {
    const sixtyMinutesAgo = new Date(Date.now() - 60 * 60000).toISOString();
    expect(timeAgo(sixtyMinutesAgo)).toBe('منذ 1 ساعة');
  });

  it('should convert 24 hours to days', () => {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 3600000).toISOString();
    expect(timeAgo(twentyFourHoursAgo)).toBe('منذ 1 يوم');
  });
});
