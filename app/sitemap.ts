import { MetadataRoute } from "next";

const siteUrl = "https://vriddhi-associates.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      priority: 1,
    },
  ];
}
