import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

interface PerformanceChartProps {
  points: { x: number; y: number }[];
}

const PerformanceChart: React.FC<PerformanceChartProps> = ({ points }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    chartRef.current = new Chart(ctx, {
      type: "line",
      data: {
        datasets: [
          {
            label: "LCS length vs Input length",
            data: points,
            borderColor: "#4e79ff",
            backgroundColor: "rgba(78,121,255,0.2)",
            tension: 0.25,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            type: "linear",
            title: { display: true, text: "Input length" },
            ticks: { color: "inherit" },
            grid: { color: "rgba(150,150,150,0.15)" },
          },
          y: {
            title: { display: true, text: "LCS length" },
            beginAtZero: true,
            ticks: { color: "inherit" },
            grid: { color: "rgba(150,150,150,0.15)" },
          },
        },
        plugins: {
          legend: { labels: { color: "inherit" } },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [points]);

  return (
    <div style={{ width: "100%", height: 260 }}>
      <canvas ref={canvasRef} />
    </div>
  );
};

export default PerformanceChart;
