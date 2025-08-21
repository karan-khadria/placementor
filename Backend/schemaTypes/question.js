import {defineField, defineType} from 'sanity'

export const ques = defineType({
  name: 'ques',
  title: 'Ques',
  type: 'document',
  fields: [
    defineField({
      name: 'question',
      title: 'Question',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
  ],
})
