import { notFound, redirect } from 'next/navigation';
import { findTrackById } from '@/lib/curriculum';
import { getLessonHref } from '@/lib/navigation';

interface TrackPageProps {
  params: Promise<{
    trackId: string;
  }>;
}

export default async function TrackIndexPage({ params }: TrackPageProps) {
  const { trackId } = await params;
  const track = findTrackById(trackId);

  if (!track) {
    notFound();
  }

  const firstLessonId = track.modules[0]?.lessonIds[0];
  if (!firstLessonId) {
    notFound();
  }

  redirect(getLessonHref(track.id, firstLessonId));
}
