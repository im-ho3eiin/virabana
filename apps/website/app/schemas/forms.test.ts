import { describe, expect, it } from "vitest";
import { contactSchema, estimateSchema } from "./forms";

const validEstimate = {
  service: "building-renovation",
  propertyType: "residential",
  area: "120",
  district: "شمال تهران",
  budget: "not-decided",
  timing: "flexible",
  name: "نام آزمایشی",
  phone: "09123456789",
  description: "بررسی بازسازی فضای مسکونی",
  website: "",
};

describe("estimateSchema", () => {
  it("validates and coerces an estimate request", () => {
    const result = estimateSchema.safeParse(validEstimate);
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.area).toBe(120);
  });
  it("rejects missing service, out-of-range area, malformed phone, and honeypot content", () => {
    expect(estimateSchema.safeParse({ ...validEstimate, service: "" }).success).toBe(false);
    expect(estimateSchema.safeParse({ ...validEstimate, area: "9" }).success).toBe(false);
    expect(estimateSchema.safeParse({ ...validEstimate, phone: "123" }).success).toBe(false);
    expect(estimateSchema.safeParse({ ...validEstimate, website: "spam" }).success).toBe(false);
  });
});

describe("contactSchema", () => {
  it("accepts a complete valid message", () => {
    expect(contactSchema.safeParse({ name: "نام آزمایشی", phone: "09123456789", subject: "project", message: "شرح درخواست برای آزمون فرم نمایشی", website: "" }).success).toBe(true);
  });
  it("rejects too-short messages and malformed phone numbers", () => {
    expect(contactSchema.safeParse({ name: "نام آزمایشی", phone: "09123456789", subject: "project", message: "کوتاه" }).success).toBe(false);
    expect(contactSchema.safeParse({ name: "نام آزمایشی", phone: "000", subject: "project", message: "شرح درخواست برای آزمون فرم نمایشی" }).success).toBe(false);
  });
});