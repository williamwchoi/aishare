interface VideoEmbedProps {
  url: string;
}

function getYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

function getLoomId(url: string): string | null {
  const match = url.match(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/);
  return match ? match[1] : null;
}

export function VideoEmbed({ url }: VideoEmbedProps) {
  const youtubeId = getYouTubeId(url);
  const loomId = getLoomId(url);

  if (youtubeId) {
    return (
      <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted mb-6">
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title="Video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }

  if (loomId) {
    return (
      <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted mb-6">
        <iframe
          src={`https://www.loom.com/embed/${loomId}`}
          title="Video"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }

  // Fallback: link
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block p-4 rounded-lg border bg-muted/50 text-sm text-primary hover:underline mb-6"
    >
      Watch video: {url}
    </a>
  );
}
