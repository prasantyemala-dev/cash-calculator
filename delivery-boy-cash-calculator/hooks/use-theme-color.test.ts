import { renderHook } from '@testing-library/react';
import { useThemeColor } from './use-theme-color';
import { useColorScheme } from './use-color-scheme';

jest.mock('./use-color-scheme');

describe('useThemeColor', () => {
  it('should return the light color when the theme is light', () => {
    (useColorScheme as jest.Mock).mockReturnValue('light');
    const { result } = renderHook(() =>
      useThemeColor({ light: '#fff', dark: '#000' }, 'text')
    );
    expect(result.current).toBe('#fff');
  });

  it('should return the dark color when the theme is dark', () => {
    (useColorScheme as jest.Mock).mockReturnValue('dark');
    const { result } = renderHook(() =>
      useThemeColor({ light: '#fff', dark: '#000' }, 'text')
    );
    expect(result.current).toBe('#000');
  });

  it('should return the default light color when no prop is provided', () => {
    (useColorScheme as jest.Mock).mockReturnValue('light');
    const { result } = renderHook(() => useThemeColor({}, 'text'));
    expect(result.current).toBe('#11181C');
  });

  it('should return the default dark color when no prop is provided', () => {
    (useColorScheme as jest.Mock).mockReturnValue('dark');
    const { result } = renderHook(() => useThemeColor({}, 'text'));
    expect(result.current).toBe('#ECEDEE');
  });

  it('should default to light theme if color scheme is null', () => {
    (useColorScheme as jest.Mock).mockReturnValue(null);
    const { result } = renderHook(() =>
      useThemeColor({ light: '#fff', dark: '#000' }, 'text')
    );
    expect(result.current).toBe('#fff');
  });
});
