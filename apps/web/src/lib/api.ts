import { sanityClient } from "sanity:client";

export async function getSettings() {
  const query = `*[_type == "settings"][0]{
    title,
    logo {
      ...,
      asset-> {
        ...,
        url
      }
    },
    email,
    mainNav[]{
      title,
      path
    }
  }`;
  return await sanityClient.fetch(query);
}

export async function getAllPages() {
  const query = `*[_type == "page"]{ "slug": slug.current }`;
  return await sanityClient.fetch(query);
}

export async function getPageBySlug(slug: string) {
  const pageSlug =
    slug === undefined || slug === "" || slug === "/" ? "/" : slug;

  const query = `*[_type == "page" && slug.current == $pageSlug][0]{
    title,
    "slug": slug.current,
    seo {
      ...,
      openGraphImage {
        ...,
        asset->
      }
    },
    sections[]{
      ...,
      _type == "hero" => {
        ...,
        images[]{
          ...,
          "alt": coalesce(alt, "Hero bild"),
          asset->
        }
      },
      _type == "videoSection" => {
        ...,
        poster {
          ...,
          asset->
        }
      },
      _type == "membershipSection" => {
        ...,
        image {
          ...,
          asset->
        }
      },
      _type == "backgroundImage" => {
        image {
          ...,
          asset->
        }
      },
      _type == "boardList" => {
        title,
        description,
        "members": *[_type == "boardMember"] | order(orderRank asc) {
          name,
          role,
          email,
          phone,
          bio,
          image {
            ...,
            "alt": coalesce(alt, "Profilbild"),
            asset->
          }
        }
      },
      _type == "associationList" => {
        title,
        description,
        "associations": *[_type == "association"] | order(name asc) {
          name,
          url,
          contactPerson,
          phone,
          email,
          logo {
            ...,
            asset->
          }
        }
      },
      _type == "eventMarquee" => {
        title,
        "events": *[_type == "event" && date >= now()] | order(date asc)[0...3] {
          _id,
          title,
          date,
          location,
          image {
            ...,
            asset->
          }
        }
      },
      _type == "eventCalendar" => {
        title,
        description,
        "events": *[_type == "event" && date >= now()] | order(date asc) {
          _id,
          title,
          "slug": slug.current,
          date,
          location,
          description,
          image {
            ...,
            asset->
          }
        }
      },
      _type == "imageArchive" => {
        title,
        description,
        imagesPerPage,
        "images": *[_type == "archiveImage"] | order(date desc, _id desc) {
          _id,
          title,
          "date": coalesce(date, image.asset->metadata.exif.DateTimeOriginal, _createdAt),
          image {
            ...,
            asset->
          }
        }
      }
    }
  }`;
  return await sanityClient.fetch(query, { pageSlug });
}
