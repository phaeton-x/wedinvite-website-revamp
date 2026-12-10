import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArticlePage } from "@/components/blog/article";
import { getPost, loadPostHtml } from "@/content/blog";
import { pageHead, withBrand } from "@/lib/seo";

export const Route = createFileRoute("/whatsapp-wedding-invitation")({
  loader: async () => {
    const post = getPost("whatsapp-wedding-invitation");
    if (!post) throw notFound();
    return { post, html: await loadPostHtml(post.slug) };
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead({
          title: withBrand(loaderData.post.title),
          description: loaderData.post.description,
          path: loaderData.post.path,
        })
      : { meta: [{ title: "WedInvite" }] },
  component: WhatsappInvitationPage,
});

function WhatsappInvitationPage() {
  const { post, html } = Route.useLoaderData();
  return <ArticlePage post={post} html={html} />;
}
