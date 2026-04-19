import { BlogDetailsPage } from '@/pages/blog-details';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  return <BlogDetailsPage slug={slug} />;
}
