import { z } from "zod";

const phoneSchema = z.string().trim().regex(/^09\d{9}$/, "شماره همراه را با ۱۱ رقم وارد کنید.");
const nameSchema = z.string().trim().min(2, "نام باید دست‌کم ۲ حرف باشد.").max(80, "نام بیش از حد طولانی است.");

export const estimateSchema = z.object({
  service: z.string().min(1, "یک حوزه خدمات را انتخاب کنید."),
  propertyType: z.string().min(1, "نوع ملک را انتخاب کنید."),
  area: z.coerce.number().int("متراژ باید عدد صحیح باشد.").min(10, "متراژ باید دست‌کم ۱۰ متر باشد.").max(10000, "متراژ واردشده معتبر نیست."),
  district: z.string().trim().max(80, "نام محدوده بیش از حد طولانی است.").optional().default(""),
  budget: z.string().min(1, "بازه بودجه را انتخاب کنید."),
  timing: z.string().min(1, "زمان‌بندی موردنظر را انتخاب کنید."),
  name: nameSchema,
  phone: phoneSchema,
  description: z.string().trim().max(1000, "شرح درخواست بیش از حد طولانی است.").optional().default(""),
  website: z.string().max(0, "درخواست نامعتبر است.").optional().default(""),
});
export type EstimateInput = z.input<typeof estimateSchema>;
export type EstimateValues = z.output<typeof estimateSchema>;

export const contactSchema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  subject: z.string().min(1, "موضوع پیام را انتخاب کنید."),
  message: z.string().trim().min(10, "پیام را کمی بیشتر توضیح دهید.").max(1200, "پیام بیش از حد طولانی است."),
  website: z.string().max(0, "درخواست نامعتبر است.").optional().default(""),
});
export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;