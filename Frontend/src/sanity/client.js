import {createClient} from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

// Create client
export const client = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID, // from sanity.json or manage.sanity.io
  dataset: import.meta.env.VITE_SANITY_DATASET,
  apiVersion: '2025-08-16',
  useCdn: false,
})

// Setup builder for images
const builder = imageUrlBuilder(client)
export function urlFor(source) {
  return builder.image(source)
}
