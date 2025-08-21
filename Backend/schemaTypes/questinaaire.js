import {defineType, defineField} from 'sanity'

export const questionaaire = defineType({
  name: 'questionaaire',
  title: 'Questionaaire',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'company',
      title: 'Company Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'companyLogo',
      title: 'company logo',
      type: 'image',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'profileImage',
      title: 'profile photo',
      type: 'image',
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'job',
      title: 'JobType',
      type: 'string',
      validation: (rule) => rule.required(),
      options: {
        list: [
          {title: 'on-campus placement', value: 'on-campus placement'},
          {title: 'off-campus placement', value: 'off-campus placement'},
          {title: 'off-campus intern', value: 'off-campus intern'},
          {title: 'on-campus intern', value: 'on-campus intern'},
        ],
      },
    }),

    defineField({
      name: 'publishedAt',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'question',
      title: 'Questions',
      type: 'array',
      of: [{type: 'reference', to: {type: 'ques'}}],
    }),
    defineField({
      name: 'answers',
      title: 'Answers',
      type: 'array',
      of: [{type: 'reference', to: {type: 'ans'}}],
    }),
  ],
})
