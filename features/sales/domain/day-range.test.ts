import { describe, expect, it } from "vitest"
import { dayRange } from "./day-range"

const lima = (time: string): number => Date.parse(`${time}-05:00`)

describe("dayRange in Peru time", () => {
  const wholeDay = {
    from: "2026-12-04T05:00:00.000Z",
    to: "2026-12-05T04:59:59.999Z",
  }

  it("covers the local day in the morning", () => {
    expect(dayRange(lima("2026-12-04T09:00:00"))).toEqual(wholeDay)
  })

  it("keeps the same day after 7 p.m.", () => {
    expect(dayRange(lima("2026-12-04T19:30:00"))).toEqual(wholeDay)
  })
})
