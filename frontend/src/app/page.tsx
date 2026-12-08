import React from 'react';
import HomePageClient from '@/components/home/HomePageClient';
import { INITIAL_GUIDES, INITIAL_BLOG_POSTS, INITIAL_PRODUCTS } from '@/lib/data/catalog';
import { apiFetch } from '@/lib/api';
import { GuideItem, BlogPostItem, AffiliateProductItem } from '@/lib/types';

export default async function HomePage() {
  const [guidesRes, postsRes, productsRes] = await Promise.all([
    apiFetch<{ data: GuideItem[] }>('/guides?limit=3'),
    apiFetch<{ data: BlogPostItem[] }>('/blogs?limit=3'),
    apiFetch<{ data: AffiliateProductItem[] }>('/products?limit=8'),
  ]);

  const guides = guidesRes?.data?.length ? guidesRes.data : INITIAL_GUIDES;
  const posts = postsRes?.data?.length ? postsRes.data : INITIAL_BLOG_POSTS;
  const products = productsRes?.data?.length ? productsRes.data : INITIAL_PRODUCTS;

  return <HomePageClient guides={guides} posts={posts} products={products} />;
}
