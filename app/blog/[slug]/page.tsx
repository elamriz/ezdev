import { blogPosts } from "@/lib/blog-data";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogPostContent } from "@/components/blog-post-content";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article non trouvé | Ryzq Digital",
    };
  }

  const title = `${post.title.fr} | Ryzq Digital`;
  const description = post.excerpt.fr;
  const url = `https://ryzq.dev/blog/${slug}`;

  return {
    title,
    description,
    keywords: [
      ...post.keywords.fr,
      "Ryzq Digital",
      "Manage",
      "Hainaut",
      "Belgique",
    ],
    authors: [{ name: "Zakariyae El Amri", url: "https://ryzq.dev" }],
    openGraph: {
      title,
      description,
      url,
      siteName: "Ryzq Digital",
      locale: "fr_BE",
      type: "article",
      publishedTime: post.date,
      authors: ["Zakariyae El Amri"],
      ...(post.image && { images: [{ url: post.image }] }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(post.image && { images: [post.image] }),
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleUrl = `https://ryzq.dev/blog/${slug}`;

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title.fr,
    description: post.excerpt.fr,
    datePublished: post.date,
    dateModified: post.date,
    keywords: post.keywords.fr.join(", "),
    inLanguage: "fr-BE",
    author: {
      "@type": "Person",
      name: "Zakariyae El Amri",
      url: "https://ryzq.dev",
    },
    publisher: {
      "@type": "Organization",
      name: "Ryzq Digital",
      url: "https://ryzq.dev",
      logo: {
        "@type": "ImageObject",
        url: "https://ryzq.dev/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    ...(post.image && { image: `https://ryzq.dev${post.image}` }),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: "https://ryzq.dev",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Journal",
        item: "https://ryzq.dev/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title.fr,
        item: articleUrl,
      },
    ],
  };

  const faqJsonLd =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question.fr,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer.fr,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <BlogPostContent slug={slug} />
    </>
  );
}
