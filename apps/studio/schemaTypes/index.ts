import { archiveImageType } from "./documents/archiveImage";
import { associationType } from "./documents/association";
import { boardMemberType } from "./documents/boardMember";
import { eventType } from "./documents/event";
import { pageType } from "./documents/page";
import { settingsType } from "./documents/settings";
import { associationListType } from "./objects/associationList";
import { backgroundImageType } from "./objects/backgroundImage";
import { boardListType } from "./objects/boardList";
import { eventCalendarType } from "./objects/eventCalendar";
import { eventMarqueeType } from "./objects/eventMarquee";
import { heroType } from "./objects/hero";
import { imageArchiveType } from "./objects/imageArchive";
import { membershipSectionType } from "./objects/membershipSection";
import { richTextType } from "./objects/richText";
import { seoObject } from "./objects/seo";
import { videoSectionType } from "./objects/videoSection";

export const schemaTypes = [
  pageType,
  settingsType,
  boardMemberType,
  associationType,
  eventType,
  archiveImageType,
  heroType,
  richTextType,
  videoSectionType,
  membershipSectionType,
  boardListType,
  associationListType,
  backgroundImageType,
  eventMarqueeType,
  eventCalendarType,
  imageArchiveType,
  seoObject,
];
