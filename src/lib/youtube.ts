/**
 * YouTube URL handling for video testimonials.
 * Supports: youtube.com/watch?v=, youtu.be/, youtube.com/shorts/,
 * youtube.com/embed/, youtube.com/live/ — with or without extra params.
 * Returns null for anything that is not a recognisable YouTube video URL.
 */
export function extractYouTubeId(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\./, '').replace(/^m\./, '');
  const idPattern = /^[A-Za-z0-9_-]{11}$/;

  if (host === 'youtu.be') {
    const id = url.pathname.split('/').filter(Boolean)[0];
    return id && idPattern.test(id) ? id : null;
  }
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const v = url.searchParams.get('v');
    if (v && idPattern.test(v)) return v;
    const parts = url.pathname.split('/').filter(Boolean);
    if (
      (parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live' || parts[0] === 'v') &&
      parts[1] &&
      idPattern.test(parts[1])
    ) {
      return parts[1];
    }
  }
  return null;
}

export function youTubeThumbnail(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youTubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`;
}

export function youTubeWatchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}
