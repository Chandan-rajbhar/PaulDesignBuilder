/**
 * Videos Data Layer
 * Strict rule: "only if video URLs exist in data, otherwise omit the section.
 * If there are no videos, hide the module."
 */
export interface VideoItem {
  id: string;
  title: string;
  url: string; // youtube-nocookie embed url
  thumbnail: string;
  captionOrTranscript: string;
  duration?: string;
}

// Omitted until official video URLs are supplied by owner
export const videosData: VideoItem[] = [];
