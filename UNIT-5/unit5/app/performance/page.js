"use client";

import { useReportWebVitals } from "next/web-vitals";

export default function Performance() {
  useReportWebVitals(metric => {
    console.log("Metric:", metric.name);
    console.log("Value:", metric.value);
  });

  return <h1>Performance Monitoring</h1>;
}