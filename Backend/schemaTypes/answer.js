import {defineField, defineType} from 'sanity'

export const ans = defineType({
  name: 'ans',
  title: 'Ans',
  type: 'document',
  fields: [
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
  ],
})
