import { client } from '@/app/studio/lib/client'

export async function getSiteSettings() {
  return client.fetch(
    `*[_type == "siteSettings"][0] {
      "heroImage": heroImage.asset->url,
    }`,
    {},
    { next: { revalidate: 60 } },
  )
}

export async function getProjects() {
  return client.fetch(
    `*[_type == "project"] | order(coalesce(order, 999) asc, _createdAt asc) {
      _id,
      title,
      "slug": slug.current,
      description,
      longDescription,
      "imageSrc": image.asset->url,
      "detailImageSrc": detailImage.asset->url,
      "href": "/projects/" + slug.current,
      externalUrl,
      githubUrl,
      technologies
    }`,
    {},
    { next: { revalidate: 60 } },
  )
}

export async function getProjectBySlug(slug) {
  return client.fetch(
    `*[_type == "project" && slug.current == $slug][0] {
      _id,
      title,
      "slug": slug.current,
      description,
      longDescription,
      "imageSrc": image.asset->url,
      "detailImageSrc": detailImage.asset->url,
      "href": "/projects/" + slug.current,
      externalUrl,
      githubUrl,
      technologies
    }`,
    { slug },
    { next: { revalidate: 60 } },
  )
}
