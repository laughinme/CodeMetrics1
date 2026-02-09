"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { useHorizontalDragScroll } from "@/hooks/use-horizontal-drag-scroll"
import { useIsMobile } from "@/hooks/use-mobile"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/components/ui/chart"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/shared/components/ui/toggle-group"
import type {
  AuthorDatum,
  CommitTimeRange,
  TimeRangeOption,
} from "../model/types"

const topAuthorsChartConfig = {
  commits: {
    label: "Commits",
    color: "#3bd45c",
  },
} satisfies ChartConfig

type CommitTopAuthorsChartProps = {
  data: AuthorDatum[]
  range: CommitTimeRange
  rangeLabel: string
  onRangeChange: (range: CommitTimeRange) => void
  rangeOptions: TimeRangeOption[]
}

export function CommitTopAuthorsChart({
  data,
  range,
  rangeLabel,
  onRangeChange,
  rangeOptions,
}: CommitTopAuthorsChartProps) {
  const isMobile = useIsMobile()
  const { scrollRef, dragHandlers } = useHorizontalDragScroll<HTMLDivElement>()
  const mobileDragHandlers = isMobile ? dragHandlers : undefined
  const gradient = React.useId()
  const gradientId = gradient.replace(/:/g, "")
  const maxCommits = React.useMemo(
    () => data.reduce((max, item) => Math.max(max, item.commits), 0),
    [data],
  )
  const xDomainMax = Math.max(1, Math.ceil(maxCommits * 1.12))

  return (
    <Card className="h-full rounded-3xl border-border/30 bg-card/80 shadow-[0_10px_50px_-26px_rgba(64,217,108,0.35)] backdrop-blur">
      <CardHeader className="pb-0">
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <CardTitle className="text-base font-semibold text-foreground sm:text-lg">
              Top contributors (by commits)
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground/80">
              Period: {rangeLabel}
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ToggleGroup
              type="single"
              value={range}
              onValueChange={(value) => {
                if (value) {
                  onRangeChange(value as CommitTimeRange)
                }
              }}
              variant="outline"
              className="hidden rounded-full border border-border/20 bg-muted/30 px-1 py-1 *:data-[slot=toggle-group-item]:!rounded-full *:data-[slot=toggle-group-item]:!px-3 md:flex"
            >
              {rangeOptions.map((option) => (
                <ToggleGroupItem key={option.value} value={option.value}>
                  {option.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <Select
              value={range}
              onValueChange={(value) => onRangeChange(value as CommitTimeRange)}
            >
              <SelectTrigger
                className="flex w-full min-w-0 max-w-[11rem] rounded-full border-border/20 bg-muted/40 px-3 **:data-[slot=select-value]:truncate md:hidden"
                size="sm"
                aria-label="Select period"
              >
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent className="rounded-xl bg-popover/95 backdrop-blur">
                {rangeOptions.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    className="rounded-lg"
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-1 pb-5 pt-3 sm:px-6 sm:pb-6 sm:pt-4">
        <div
          ref={scrollRef}
          {...mobileDragHandlers}
          className={`mt-2 w-full pb-1 sm:mt-4 ${
            isMobile
              ? "no-scrollbar overflow-x-auto overflow-y-hidden touch-pan-x [-webkit-overflow-scrolling:touch]"
              : "overflow-hidden"
          }`}
        >
          <div className={`h-[300px] w-full ${isMobile ? "min-w-[640px]" : ""}`}>
            <ChartContainer
              config={topAuthorsChartConfig}
              className={`aspect-auto h-full w-full ${isMobile ? "pointer-events-none" : ""}`}
            >
              <BarChart
                data={data}
                layout="vertical"
                margin={{
                  top: 12,
                  right: 20,
                  bottom: 12,
                  left: 16,
                }}
                barCategoryGap={14}
              >
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3bd45c" stopOpacity={0.85} />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity={0.95} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="4 8"
                  horizontal={false}
                  stroke="rgba(148, 163, 184, 0.18)"
                />
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tickMargin={8}
                  allowDecimals={false}
                  domain={[0, xDomainMax]}
                  tick={{ fill: "rgba(226,232,240,0.65)", fontSize: 11 }}
                />
                <YAxis
                  dataKey="author"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tickMargin={10}
                  width={126}
                  tickFormatter={(value) => {
                    const label = String(value)
                    if (label.length <= 10) {
                      return label
                    }
                    return `${label.slice(0, 9)}…`
                  }}
                  tick={{
                    fill: "rgba(226,232,240,0.75)",
                    fontSize: 11,
                  }}
                />
                <ChartTooltip
                  cursor={{ fill: "rgba(34,197,94,0.12)" }}
                  content={
                    <ChartTooltipContent
                      labelKey="author"
                      nameKey="commits"
                      formatter={(value) => {
                        const numericValue =
                          typeof value === "number"
                            ? value
                            : Array.isArray(value)
                              ? value.reduce<number>(
                                  (total, current) => total + Number(current),
                                  0,
                                )
                              : Number(value)
                        const commits = Number.isFinite(numericValue)
                          ? numericValue
                          : 0

                        return (
                          <span className="font-semibold text-foreground">
                            {commits} коммитов
                          </span>
                        )
                      }}
                    />
                  }
                />
                <Bar
                  dataKey="commits"
                  fill={`url(#${gradientId})`}
                  radius={[0, 12, 12, 0]}
                  barSize={17}
                />
              </BarChart>
            </ChartContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
