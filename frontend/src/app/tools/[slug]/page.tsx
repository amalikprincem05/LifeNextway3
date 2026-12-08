import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ALL_TOOLS } from '@/lib/data/catalog';
import ToolPageClient from '@/components/tools/ToolPageClient';

export function generateStaticParams() {
  return ALL_TOOLS.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const tool = ALL_TOOLS.find((t) => t.slug === params.slug);
  if (!tool) return { title: 'Tool Not Found' };
  return {
    title: tool.title,
    description: `${tool.shortDescription} — Free interactive ${tool.title} on LifeNextWay.`,
  };
}

export default function IndividualToolPage({ params }: { params: { slug: string } }) {
  const tool = ALL_TOOLS.find((t) => t.slug === params.slug);
  if (!tool) return notFound();
  return <ToolPageClient tool={tool} />;
}
