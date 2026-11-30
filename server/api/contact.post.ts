// server/api/contact.post.ts
import { serverSupabaseServiceRole } from '#supabase/server'
import type { Database } from '~/types/database.types'

interface LeadBody {
  name: string
  email: string
  message?: string | null
}

export default defineEventHandler(async (event) => {
  const body = await readBody<LeadBody>(event)

  if (!body?.name || !body?.email) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name and email are required.',
    })
  }

  const client = serverSupabaseServiceRole<Database>(event)

  const { data, error } = await client
    .from('leads')
    .insert({
      name: body.name,
      email: body.email,
      message: body.message ?? null,
    })
    .select()
    .single()

  if (error) {
    throw createError({
      statusCode: 500,
      statusMessage: error.message,
    })
  }

  return { ok: true, lead: data }
})