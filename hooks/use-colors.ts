// hooks/use-colors.ts
import { useThemeContext } from '@/lib/theme-provider';

export const useColors = () => {
  const { colorScheme } = useThemeContext();
  
  const colors = {
    primary: '#2563eb',
    background: colorScheme === 'dark' ? '#0f172a' : '#ffffff',
    card: colorScheme === 'dark' ? '#1e293b' : '#f1f5f9',
    text: colorScheme === 'dark' ? '#f8fafc' : '#0f172a',
    secondary: colorScheme === 'dark' ? '#94a3b8' : '#64748b',
    border: colorScheme === 'dark' ? '#334155' : '#e2e8f0',
    success: '#22c55e',
    danger: '#ef4444',
    warning: '#f59e0b',
  };
  
  return colors;
};