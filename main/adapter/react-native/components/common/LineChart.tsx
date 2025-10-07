import React, { useMemo, useState, useCallback } from 'react';
import { View, StyleSheet, LayoutChangeEvent, GestureResponderEvent } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Polygon, Polyline, Circle } from 'react-native-svg';

type DataPoint = Record<string, any>;

type Props = {
  data: DataPoint[];
  xKey: string; // se usará solo para etiqueta; el espaciado es equidistante
  yKey: string;
  onDisplayValueChange?: (newValue: string) => void;
  lineColor?: string;
  areaGradientColors?: string[]; // [top,bottom]
  domainPadding?: {
    top?: number;
    bottom?: number;
    left?: number;
    right?: number;
  };
};

const DEFAULT_PADDING = { top: 16, bottom: 24, left: 24, right: 16 };

export const LineChart: React.FC<Props> = ({
  data,
  xKey,
  yKey,
  onDisplayValueChange,
  lineColor = '#ff5252',
  areaGradientColors = ['#ff525250', '#ffffff00'],
  domainPadding = { top: 30 },
}) => {
  const [size, setSize] = useState({ width: 350, height: 350 });
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const padding = { ...DEFAULT_PADDING, ...domainPadding };

  const { points, areaPoints, xPositions, yValues, minY, maxY } = useMemo(() => {
    const values = (data ?? []).map(d => Number(d?.[yKey] ?? 0));
    const min = Math.min(...values, 0);
    const max = Math.max(...values, 1);
    const w = size.width - padding.left - padding.right;
    const h = size.height - padding.top - padding.bottom;
    const n = Math.max(data.length, 1);

    const getX = (i: number) => padding.left + (n === 1 ? w / 2 : (i * w) / (n - 1));
    const getY = (v: number) => padding.top + (max - min === 0 ? h / 2 : h - ((v - min) / (max - min)) * h);

    const xPos = data.map((_, i) => getX(i));
    const pts = data.map((d, i) => `${getX(i)},${getY(Number(d?.[yKey] ?? 0))}`).join(' ');
    const area = `${padding.left},${padding.top + h} ${pts} ${padding.left + w},${padding.top + h}`;

    return { points: pts, areaPoints: area, xPositions: xPos, yValues: values, minY: min, maxY: max };
  }, [data, size, yKey, padding]);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (width && height) setSize({ width, height });
  }, []);

  const handleTouch = useCallback(
    (evt: GestureResponderEvent) => {
      if (!xPositions.length) return;
      const x = evt.nativeEvent.locationX;
      // busca el punto más cercano
      let idx = 0;
      let best = Number.POSITIVE_INFINITY;
      for (let i = 0; i < xPositions.length; i++) {
        const dist = Math.abs(xPositions[i] - x);
        if (dist < best) {
          best = dist;
          idx = i;
        }
      }
      setHoverIndex(idx);
      if (onDisplayValueChange) {
        const val = yValues[idx] ?? 0;
        onDisplayValueChange(String(Math.round(val)));
      }
    },
    [xPositions, yValues, onDisplayValueChange]
  );

  const tooltip = useMemo(() => {
    if (hoverIndex === null) return null;
    // extrae par x,y del string "x,y" en 'points'
    const parts = points.split(' ');
    if (!parts[hoverIndex]) return null;
    const [cx, cy] = parts[hoverIndex].split(',').map(Number);
    if (Number.isNaN(cx) || Number.isNaN(cy)) return null;
    return <Circle cx={cx} cy={cy} r={5} fill="#000" />;
  }, [hoverIndex, points]);

  return (
    <View
      style={styles.chartWrapper}
      onLayout={onLayout}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderGrant={handleTouch}
      onResponderMove={handleTouch}
    >
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={areaGradientColors[0] ?? '#ff525250'} />
            <Stop offset="1" stopColor={areaGradientColors[1] ?? '#ffffff00'} />
          </LinearGradient>
        </Defs>

        {/* Área */}
        <Polygon points={areaPoints} fill="url(#areaFill)" />

        {/* Línea */}
        <Polyline
          points={points}
          fill="none"
          stroke={lineColor}
          strokeWidth={3}
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Tooltip */}
        {tooltip}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  chartWrapper: {
    height: 350,
    width: 350,
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'black',
  },
});

export default LineChart;
