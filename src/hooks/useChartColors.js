import useTheme from './useTheme';

/*
 * Chart palette per theme. Keep in sync with the --uc-chart-* tokens in
 * index.css (used for legends and CSS bars) so SVG charts and HTML legends match.
 */
const CHART_COLORS = {
  light: {
    series1: '#142B4A',
    series2: '#2563EB',
    series3: '#60A5FA',
    ai: '#7C3AED',
    success: '#16A34A',
    grid: '#E2E8F0',
    axis: '#64748B',
  },
  dark: {
    series1: '#CBD5E1',
    series2: '#60A5FA',
    series3: '#2563EB',
    ai: '#A78BFA',
    success: '#4ADE80',
    grid: '#334155',
    axis: '#94A3B8',
  },
};

export default function useChartColors() {
  const { theme } = useTheme();
  return CHART_COLORS[theme] ?? CHART_COLORS.light;
}
