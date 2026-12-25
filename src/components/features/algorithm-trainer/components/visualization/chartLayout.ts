const LABEL_SPACE = 20;

export const barLayout = (values: number[], width: number, height: number) => {
  const chartHeight = Math.max(0, height - LABEL_SPACE);
  const max = Math.max(0, ...values);
  const slot = values.length ? width / values.length : 0;
  return values.map((value, index) => {
    const barHeight = max > 0 ? (Math.max(0, value) / max) * chartHeight : 0;
    return {
      x: index * slot,
      width: Math.max(0, slot - 1),
      y: chartHeight - barHeight,
      height: barHeight,
      labelX: index * slot + slot / 2,
      labelY: height - 5,
    };
  });
};

export const chartPalette = (read: (name: string) => string) => {
  const pick = (name: string, fallback: string) => read(name).trim() || fallback;
  return {
    background: pick("--bg-main", "#f8fafc"),
    bar: pick("--text-secondary", "#94a3b8"),
    active: pick("--accent2", "#3b82f6"),
    label: pick("--text-main", "#1e293b"),
    sorted: "#10b981",
    comparing: "#f59e0b",
  };
};
