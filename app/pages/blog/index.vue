<script setup lang="ts">
import { posts } from '~/data/posts'

useSeoMeta({
  title: 'Blog',
  description: 'Notes on Nuxt, full-stack builds, and shipping software.',
})
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 py-16">
    <h1 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
      Blog
    </h1>
    <p class="mt-2 text-slate-600 dark:text-slate-300">
      Short notes and practical guides.
    </p>

    <div class="mt-8 space-y-6">
      <article
        v-for="post in posts"
        :key="post.slug"
        class="border-b border-slate-200 pb-6 dark:border-slate-800"
      >
        <p class="text-xs text-slate-500 dark:text-slate-400">{{ post.publishedAt }}</p>
        <h2 class="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
          <NuxtLink :to="`/blog/${post.slug}`" class="hover:underline">
            {{ post.title }}
          </NuxtLink>
        </h2>
        <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {{ post.excerpt }}
        </p>
      </article>
    </div>
  </section>
</template>