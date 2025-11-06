import React, { useRef, useEffect } from "react";
import Chart from "chart.js/auto";

const ChartPanel: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    const chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: [], // string lengths
        datasets: [
          {
            label: "LCS Length",
            data: [],
            borderColor: "rgb(75,192,192)",
            fill: false
          }
        ]
      },
      options: {
        responsive: true
      }
    });

    return () => chart.destroy();
  }, []);

  return <canvas ref={canvasRef} className="w-full h-64" />;
};

export default ChartPanel;
