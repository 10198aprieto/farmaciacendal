import { describe, expect, it } from "vitest";
import { isHolidayGreetingVisible } from "@/lib/holiday";

describe("saludo de fiestas", () => {
  it("se retira al empezar el 10 de enero de 2027 en España", () => {
    expect(isHolidayGreetingVisible(Date.parse("2027-01-09T23:59:59+01:00"))).toBe(true);
    expect(isHolidayGreetingVisible(Date.parse("2027-01-10T00:00:00+01:00"))).toBe(false);
    expect(isHolidayGreetingVisible(Date.parse("2027-01-11T12:00:00+01:00"))).toBe(false);
  });
});