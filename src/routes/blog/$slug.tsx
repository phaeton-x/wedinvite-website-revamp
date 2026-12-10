import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { ArticlePage } from "@/components/blog/article";
import { getPost, loadPostHtml } from "@/content/blog";
import { pageHead, withBrand } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    if (post.kind === "tool") {
      throw redirect({ to: "/tools/$slug", params: { slug: post.slug }, statusCode: 301 });
    }
    if (post.path === "/whatsapp-wedding-invitation") {
      throw redirect({ to: "/whatsapp-wedding-invitation", statusCode: 301 });
    }
    return { post, html: await loadPostHtml(post.slug) };
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead({
          title: withBrand(loaderData.post.title),
          description: loaderData.post.description,
          path: loaderData.post.path,
        })
      : { meta: [{ title: "Page not found | WedInvite" }] },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post, html } = Route.useLoaderData();
  return <ArticlePage post={post} html={html} />;
}
