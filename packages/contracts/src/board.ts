import { z } from 'zod'

export const coverTypeSchema = z.enum(['gradient', 'image'])

export const headerLayoutSchema = z.enum(['compact', 'expanded'])

export const slugSchema = z
  .string()
  .min(1)
  .max(64)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Только строчные латинские буквы, цифры и дефис')

export const slotSchema = z
  .object({
    id: z.uuid(),
    name: z.string().min(1).max(80),
    description: z.string().max(500).nullable(),
    startsAt: z.iso.datetime(),
    endsAt: z.iso.datetime(),
    capacity: z.number().int().min(1),
    bookedCount: z.number().int().min(0)
  })
  .refine((slot) => new Date(slot.endsAt) > new Date(slot.startsAt), {
    message: 'Конец слота должен быть позже начала',
    path: ['endsAt']
  })
  .refine((slot) => slot.bookedCount <= slot.capacity, {
    message: 'Записей не может быть больше ёмкости',
    path: ['bookedCount']
  })

export const boardSchema = z.object({
  id: z.uuid(),
  slug: slugSchema,
  name: z.string().min(1).max(80),
  description: z.string().max(500).nullable(),
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Ожидается цвет в формате #rrggbb'),
  coverType: coverTypeSchema,
  coverValue: z.string().min(1),
  headerLayout: headerLayoutSchema,
  timezone: z.string().min(1),
  ownerName: z.string().min(1).max(80),
  ownerBio: z.string().max(300).nullable(),
  ownerAvatarUrl: z.url().nullable(),
  createdAt: z.iso.datetime(),
  slots: z.array(slotSchema)
})

export const boardSummarySchema = boardSchema.omit({ slots: true }).extend({
  slotCount: z.number().int().nonnegative()
})

export const boardsSeedSchema = z
  .object({ boards: z.array(boardSchema) })
  .refine((seed) => new Set(seed.boards.map((board) => board.id)).size === seed.boards.length, {
    message: 'Идентификаторы досок должны быть уникальны',
    path: ['boards']
  })
  .refine((seed) => new Set(seed.boards.map((board) => board.slug)).size === seed.boards.length, {
    message: 'Slug досок должны быть уникальны',
    path: ['boards']
  })
  .refine(
    (seed) => {
      const ids = seed.boards.flatMap((board) => board.slots.map((slot) => slot.id))
      return new Set(ids).size === ids.length
    },
    {
      message: 'Идентификаторы слотов должны быть уникальны',
      path: ['boards']
    }
  )

export type CoverType = z.infer<typeof coverTypeSchema>
export type HeaderLayout = z.infer<typeof headerLayoutSchema>
export type Slot = z.infer<typeof slotSchema>
export type Board = z.infer<typeof boardSchema>
export type BoardSummary = z.infer<typeof boardSummarySchema>
export type BoardsSeed = z.infer<typeof boardsSeedSchema>
