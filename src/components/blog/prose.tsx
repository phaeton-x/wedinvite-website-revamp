export function BlogProse({ html }: { html: string }) {
  return (
    <div
      className="blog-prose mt-10"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
