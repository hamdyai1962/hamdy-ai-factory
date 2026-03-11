import { describe, it, expect } from 'vitest';
import { getFilterPrompt } from './filter-levels';

describe('getFilterPrompt', () => {
  it('should return level 0 prompt for level 0', () => {
    const result = getFilterPrompt(0);
    expect(result).toContain('وضع الحرية القصوى');
  });

  it('should return level 1 prompt for level 1', () => {
    const result = getFilterPrompt(1);
    expect(result).toContain('حرية عالية');
  });

  it('should return level 2 prompt for level 2', () => {
    const result = getFilterPrompt(2);
    expect(result).toContain('حرية متوسطة');
  });

  it('should return level 3 prompt (default) for level 3', () => {
    const result = getFilterPrompt(3);
    expect(result).toContain('الوضع المتوازن');
  });

  it('should return level 4 prompt for level 4', () => {
    const result = getFilterPrompt(4);
    expect(result).toContain('وضع صارم');
  });

  it('should return level 5 prompt for level 5', () => {
    const result = getFilterPrompt(5);
    expect(result).toContain('حماية قصوى');
  });

  it('should return default level 3 prompt for invalid levels', () => {
    expect(getFilterPrompt(-1)).toContain('الوضع المتوازن');
    expect(getFilterPrompt(6)).toContain('الوضع المتوازن');
    expect(getFilterPrompt(100)).toContain('الوضع المتوازن');
  });

  it('should return default level 3 prompt for non-number input', () => {
    expect(getFilterPrompt(NaN as any)).toContain('الوضع المتوازن');
  });
});
