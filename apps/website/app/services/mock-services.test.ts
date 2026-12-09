import { afterEach, describe, expect, it } from "vitest";
import { articles, projects, services } from "../data/content";
import { configureMockBehavior, MockContentRepository, MockInquiryRepository } from "./mock-services";

afterEach(() => configureMockBehavior({ delayMs: 0, forceError: false }));

describe("MockContentRepository", () => {
  const repository = new MockContentRepository();
  it("returns typed demo content and resolves known records", async () => {
    expect((await repository.getServices()).every((service) => !service.isDemo)).toBe(true);
    expect((await repository.getProjects()).every((project) => project.isDemo)).toBe(true);
    expect((await repository.getArticles()).every((article) => article.isDemo)).toBe(true);
    expect(await repository.getService(services[0].slug)).toEqual(services[0]);
    expect(await repository.getProject(projects[0].slug)).toEqual(projects[0]);
    expect(await repository.getArticle(articles[0].slug)).toEqual(articles[0]);
    expect(await repository.getService("missing")).toBeUndefined();
  });
  it("supports deterministic delay and error behavior", async () => {
    configureMockBehavior({ forceError: true });
    await expect(repository.getProjects()).rejects.toThrow("ارسال نمایشی انجام نشد");
  });
});

describe("MockInquiryRepository", () => {
  it("returns an explicitly demo reference", async () => {
    const service = new MockInquiryRepository();
    const result = await service.submitContact({ name: "نام آزمایشی", phone: "09123456789", subject: "project", message: "شرح درخواست آزمون فرم نمایشی", website: "" });
    expect(result.reference).toMatch(/^DEMO-/);
  });
});