<script setup lang="ts">
import { posts } from '~/data/posts'

const route = useRoute()
const slug = String(route.params.slug || '')
const post = posts.find((item) => item.slug === slug)

if (!post) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Post not found',
  })
}

useSeoMeta({
  title: post.title,
  description: post.excerpt,
})
</script>

<template>
  <article class="mx-auto max-w-3xl px-4 py-16">
    <NuxtLink
      to="/blog"
      class="text-sm font-medium text-sky-600 hover:underline dark:text-sky-400"
    >
      ← Back to Blog
    </NuxtLink>

    <p class="mt-6 text-xs text-slate-500 dark:text-slate-400">{{ post.publishedAt }}</p>
    <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
      {{ post.title }}
    </h1>

    <div class="mt-8 space-y-4 text-slate-700 dark:text-slate-200">
      <p v-for="(paragraph, index) in post.paragraphs" :key="index">
        {{ paragraph }}
      </p>
    </div>
  </article>
</template>