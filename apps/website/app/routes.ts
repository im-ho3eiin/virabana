import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("./routes/home.tsx"),
  route("about", "./routes/about.tsx"),
  route("services", "./routes/services.tsx"),
  route("services/:slug", "./routes/service-detail.tsx"),
  route("projects", "./routes/projects.tsx"),
  route("projects/:slug", "./routes/project-detail.tsx"),
  route("process", "./routes/process.tsx"),
  route("estimate", "./routes/estimate.tsx"),
  route("journal", "./routes/journal.tsx"),
  route("journal/:slug", "./routes/article.tsx"),
  route("contact", "./routes/contact.tsx"),
  route("privacy", "./routes/privacy.tsx"),
  route("admin", "./routes/admin.tsx"),
  route("sitemap.xml", "./routes/sitemap.tsx"),
  route("robots.txt", "./routes/robots.tsx"),
  route("*", "./routes/not-found.tsx"),
] satisfies RouteConfig;