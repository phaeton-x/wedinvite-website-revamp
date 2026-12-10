import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticlePage } from "@/components/blog/article";
import { WordingGenerator } from "@/components/blog/wording-generator";
import { loadPostHtml } from "@/content/blog";
import { getTool } from "@/content/tools";
import { pageHead, withBrand } from "@/lib/seo";

export const Route = createFileRoute("/tools/$slug")({
  loader: async ({ params }) => {
    const tool = getTool(params.slug);
    if (!tool) throw notFound();
    return { tool, html: tool.html ?? (await loadPostHtml(tool.slug)) };
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead({
          title: withBrand(loaderData.tool.title),
          description: loaderData.tool.description,
          path: loaderData.tool.path,
        })
      : { meta: [{ title: "Page not found | WedInvite" }] },
  component: ToolPage,
});

function ToolPage() {
  const { tool, html } = Route.useLoaderData();
  return (
    <ArticlePage post={tool} html={html}>
      {tool.widget === "wording" ? <WordingGenerator /> : null}
    </ArticlePage>
  );
}
