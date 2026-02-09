"use client"

import { useMemo } from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/shared/lib/utils"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/components/ui/chart"

import type { TimelineWeekdayDatum } from "../model/types"

type TimelineWeekdayPatternChartProps = {
  data: TimelineWeekdayDatum[]
  className?: string
}

const weekdayChartConfig = {
  sharePct: {
    label: "Доля коммитов",
    color: "#22c55e",
  },
} satisfies ChartConfig

const percentFormatter = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 1,
})
const weekdayOrder = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"] as const
const normalizeWeekday = (value: string) =>
  value.trim().toLowerCase().replace(".", "").slice(0, 2)
const getWeekdayOrderIndex = (value: string) => {
  const index = weekdayOrder.indexOf(
    normalizeWeekday(value) as (typeof weekdayOrder)[number],
  )
  return index === -1 ? Number.MAX_SAFE_INTEGER : index
}

export function TimelineWeekdayPatternChart({
  data,
  className,
}: TimelineWeekdayPatternChartProps) {
  const isMobile = useIsMobile()
  const sortedData = useMemo(
    () =>
      [...data].sort(
        (a, b) =>
          getWeekdayOrderIndex(a.weekday) - getWeekdayOrderIndex(b.weekday),
      ),
    [data],
  )
  const yAxisMax = useMemo(() => {
    const maxShare = sortedData.reduce(
      (max, item) => Math.max(max, item.sharePct ?? 0),
      0,
    )
    if (maxShare <= 0) return 10
    const withMargin = Math.ceil(maxShare * 1.1)
    return Math.min(100, withMargin)
  }, [sortedData])

  return (
    <Card
      className={cn(
        "rounded-3xl border-border/30 bg-card/80 shadow-[0_10px_50px_-28px_rgba(64,217,108,0.25)] backdrop-blur",
        className,
      )}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-foreground">
          Паттерн по дням недели
        </CardTitle>
      </CardHeader>
      <CardContent className="px-2 pb-5 pt-2 sm:px-4 sm:pt-4">
        <ChartContainer config={weekdayChartConfig} className="aspect-auto h-[200px] w-full sm:h-[260px]">
          <BarChart
            data={sortedData}
            margin={{
              top: 12,
              right: isMobile ? 2 : 4,
              left: isMobile ? 2 : -8,
              bottom: 4,
            }}
          >
            <CartesianGrid strokeDasharray="4 8" vertical={false} stroke="rgba(148,163,184,0.18)" />
            <XAxis
              dataKey="weekday"
              axisLine={false}
              tickLine={false}
              tickMargin={isMobile ? 6 : 8}
              padding={{
                left: isMobile ? 8 : 0,
                right: isMobile ? 6 : 0,
              }}
              tick={{ fill: "rgba(226,232,240,0.65)", fontSize: isMobile ? 10 : 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              hide={isMobile}
              tickMargin={isMobile ? 6 : 8}
              domain={[0, yAxisMax]}
              tick={{ fill: "rgba(226,232,240,0.65)", fontSize: isMobile ? 10 : 11 }}
              tickFormatter={(value: number) => `${percentFormatter.format(value)}%`}
            />
            <ChartTooltip
              cursor={{ fill: "rgba(34,197,94,0.12)" }}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  labelFormatter={(value) => `День: ${value}`}
                  formatter={(value, _name, item) => {
                    const rawValue = typeof value === "number" ? value : Number(value)
                    const commits = item?.payload?.commits
                    const percentLabel = `${percentFormatter.format(rawValue)}%`
                    const commitsLabel =
                      typeof commits === "number"
                        ? ` · ${commits} коммитов`
                        : ""

                    return (
                      <span className="font-semibold text-foreground">
                        {percentLabel}
                        {commitsLabel}
                      </span>
                    )
                  }}
                />
              }
            />
            <Bar
              dataKey="sharePct"
              fill="url(#weekday-gradient)"
              radius={[6, 6, 0, 0]}
              barSize={isMobile ? 18 : 28}
            />
            <defs>
              <linearGradient id="weekday-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity={0.95} />
                <stop offset="100%" stopColor="#16a34a" stopOpacity={0.75} />
              </linearGradient>
            </defs>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
