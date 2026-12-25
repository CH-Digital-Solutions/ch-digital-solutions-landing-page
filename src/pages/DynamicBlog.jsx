import React, { useEffect, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import frontMatter from 'front-matter';
import ArticleShell from '../components/blog/ArticleShell';

// Markdown posts live in src/content/blogs/<slug>.md. Front matter:
//   title, seoTitle, description, category, date (published), updated,
//   related: list of [label, path] pairs for the "Keep reading" links.
const markdownFiles = import.meta.glob('../content/blogs/*.md', { query: '?raw', import: 'default' });

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// Internal links use the router; everything else opens normally.
const mdComponents = {
  a: ({ href = '', children }) =>
    href.startsWith('/') ? <Link to={href}>{children}</Link> : (
      <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    ),
};

const DynamicBlog = () => {
  const { slug } = useParams();
  const filePath = `../content/blogs/${slug}.md`;
  const exists = Boolean(markdownFiles[filePath]);
  const [post, setPost] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!exists) return;
    markdownFiles[filePath]()
      .then((raw) => {
        const { attributes, body } = frontMatter(raw);
        // The title is rendered from front matter, so drop a leading H1 from the body.
        setPost({ slug, meta: attributes, body: body.replace(/^#\s+.+\n*/m, '') });
      })
      .catch(() => setError(true));
  }, [exists, filePath, slug]);

  if (!exists || error) return <Navigate to="/blog" replace />;

  if (!post || post.slug !== slug) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)]">
        <div className="animate-pulse text-[var(--text-muted)]">Loading article...</div>
      </div>
    );
  }

  const { meta, body } = post;
  const updated = String(meta.updated || meta.date);
  const words = body.trim().split(/\s+/).length;

  return (
    <ArticleShell
      path={`/blog/${slug}`}
      seoTitle={meta.seoTitle || `${meta.title} | CH Digital Solutions`}
      description={meta.description}
      title={meta.title}
      category={meta.category}
      published={meta.date ? String(meta.date) : undefined}
      updated={updated}
      updatedLabel={formatDate(updated)}
      readMinutes={Math.max(1, Math.ceil(words / 200))}
      related={meta.related || []}
    >
      <ReactMarkdown components={mdComponents}>{body}</ReactMarkdown>
    </ArticleShell>
  );
};

export default DynamicBlog;
