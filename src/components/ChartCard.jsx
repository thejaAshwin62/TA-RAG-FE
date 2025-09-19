"use client"
import { motion } from "framer-motion"
import Chart from "react-apexcharts"

const ChartCard = ({ title, subtitle, type, data }) => {
  const getChartOptions = () => {
    const baseOptions = {
      chart: {
        background: "transparent",
        toolbar: { show: false },
        animations: {
          enabled: true,
          easing: "easeinout",
          speed: 800,
        },
      },
      theme: { mode: "dark" },
      grid: {
        borderColor: "#374151",
        strokeDashArray: 3,
      },
      tooltip: {
        theme: "dark",
        style: {
          fontSize: "12px",
          fontFamily: "Inter, sans-serif",
        },
      },
      legend: {
        labels: { colors: "#D1D5DB" },
        fontSize: "12px",
      },
    }

    switch (type) {
      case "donut":
        return {
          ...baseOptions,
          colors: data.colors,
          labels: data.labels,
          plotOptions: {
            pie: {
              donut: {
                size: "70%",
                labels: {
                  show: true,
                  total: {
                    show: true,
                    color: "#D1D5DB",
                    fontSize: "16px",
                    fontWeight: 600,
                  },
                },
              },
            },
          },
          dataLabels: {
            enabled: true,
            style: { colors: ["#fff"] },
          },
        }

      case "bar":
        return {
          ...baseOptions,
          colors: data.colors,
          xaxis: {
            categories: data.categories,
            labels: {
              style: { colors: "#D1D5DB" },
              rotate: -45,
              maxHeight: 60,
            },
          },
          yaxis: {
            labels: { style: { colors: "#D1D5DB" } },
          },
          plotOptions: {
            bar: {
              borderRadius: 8,
              columnWidth: "60%",
            },
          },
          dataLabels: { enabled: false },
        }

      case "area":
        return {
          ...baseOptions,
          colors: data.colors,
          xaxis: {
            categories: data.categories,
            labels: { style: { colors: "#D1D5DB" } },
          },
          yaxis: {
            labels: { style: { colors: "#D1D5DB" } },
          },
          fill: {
            type: "gradient",
            gradient: {
              shadeIntensity: 1,
              opacityFrom: 0.7,
              opacityTo: 0.1,
            },
          },
          stroke: { curve: "smooth", width: 3 },
          dataLabels: { enabled: false },
        }

      case "line":
        return {
          ...baseOptions,
          colors: data.colors,
          xaxis: {
            categories: data.categories,
            labels: { style: { colors: "#D1D5DB" } },
          },
          yaxis: {
            labels: { style: { colors: "#D1D5DB" } },
          },
          stroke: { curve: "smooth", width: 3 },
          markers: { size: 6 },
          dataLabels: { enabled: false },
        }

      default:
        return baseOptions
    }
  }

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 
                 backdrop-blur-xl border border-white/10 p-6 group"
    >
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />

      <div className="relative z-10">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-white mb-1">{title}</h3>
          <p className="text-slate-400 text-sm">{subtitle}</p>
        </div>

        <div className="h-80">
          <Chart
            options={getChartOptions()}
            series={type === "donut" ? data.series : data.series}
            type={type}
            height="100%"
          />
        </div>
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-xl" />
      </div>
    </motion.div>
  )
}

export default ChartCard
