import { articles, projects, services, type Article, type Project, type Service } from "../data/content";
import type { ContactValues, EstimateValues } from "../schemas/forms";

export type MockBehavior = { delayMs: number; forceError: boolean };
let behavior: MockBehavior = { delayMs: 0, forceError: false };

export function configureMockBehavior(next: Partial<MockBehavior>) {
  behavior = { ...behavior, ...next };
}

async function simulate<T>(value: T): Promise<T> {
  if (behavior.delayMs > 0) await new Promise((resolve) => setTimeout(resolve, behavior.delayMs));
  if (behavior.forceError) throw new Error("ارسال نمایشی انجام نشد. دوباره تلاش کنید.");
  return value;
}

export interface ContentRepository {
  getServices(): Promise<Service[]>;
  getService(slug: string): Promise<Service | undefined>;
  getProjects(): Promise<Project[]>;
  getProject(slug: string): Promise<Project | undefined>;
  getArticles(): Promise<Article[]>;
  getArticle(slug: string): Promise<Article | undefined>;
}

export class MockContentRepository implements ContentRepository {
  getServices() { return simulate(services); }
  getService(slug: string) { return simulate(services.find((item) => item.slug === slug)); }
  getProjects() { return simulate(projects); }
  getProject(slug: string) { return simulate(projects.find((item) => item.slug === slug)); }
  getArticles() { return simulate(articles); }
  getArticle(slug: string) { return simulate(articles.find((item) => item.slug === slug)); }
}

export interface InquiryRepository {
  submitEstimate(values: EstimateValues): Promise<{ reference: string }>;
  submitContact(values: ContactValues): Promise<{ reference: string }>;
}

export class MockInquiryRepository implements InquiryRepository {
  async submitEstimate(_values: EstimateValues) { return simulate({ reference: `DEMO-${Date.now().toString(36).toUpperCase()}` }); }
  async submitContact(_values: ContactValues) { return simulate({ reference: `DEMO-${Date.now().toString(36).toUpperCase()}` }); }
}

export const contentRepository: ContentRepository = new MockContentRepository();
export const inquiryRepository: InquiryRepository = new MockInquiryRepository();