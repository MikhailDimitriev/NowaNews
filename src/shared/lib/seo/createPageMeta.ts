import type {MetaDescriptor} from "react-router";
import {SITE_NAME, SITE_URL} from "~/shared/constants/seo";

export interface PageMetaOptions {
  title: string,
  description: string,
  path: string,
  image: string,
}

export const createPageMeta = ({
  title,
  description,
  path,
  image,
}: PageMetaOptions): MetaDescriptor[] => {
  const url = `${SITE_URL}${path}`
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`

  return [
    {title},
    {name: "description", content: description},
    {name: "theme-color", content: "#f472b6"},
    {tagName: "link", rel: "canonical", href: url},
    {property: "og:type", content: "website"},
    {property: "og:site_name", content: SITE_NAME},
    {property: "og:title", content: title},
    {property: "og:description", content: description},
    {property: "og:url", content: url},
    {property: "og:image", content: imageUrl},
    {property: "og:image:alt", content: title},
    {name: "twitter:card", content: "summary_large_image"},
    {name: "twitter:title", content: title},
    {name: "twitter:description", content: description},
    {name: "twitter:image", content: imageUrl},
  ]
}
