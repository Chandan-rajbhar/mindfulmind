import React from 'react';
import { Pin } from 'lucide-react';
import BottomSheet from './BottomSheet';
import ImageWithFallback from '../ui/ImageWithFallback';
import Button from '../ui/Button';

/**
 * Detail sheet for Explore & Learn practices, classes, events, and blog articles.
 */
export default function PracticeDetailSheet({
  item,
  isPinned,
  onTogglePin,
  onBookService,
  onClose,
}) {
  const paragraphs = item
    ? Array.isArray(item.body)
      ? item.body
      : [item.body]
    : [];

  return (
    <BottomSheet
      open={Boolean(item)}
      onClose={onClose}
      title={item?.title || ''}
      subtitle={item?.duration || item?.subtitle || item?.date || item?.badge || ''}
      footer={
        item && (
          <div className="flex items-center gap-gutter-sm">
            <Button
              variant="beige"
              onClick={() => onTogglePin(item)}
              aria-label={isPinned ? 'Remove from Pins Board' : 'Save to Pins Board'}
              className="shrink-0"
            >
              <Pin
                className="w-4 h-4"
                fill={isPinned ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{isPinned ? 'Pinned' : 'Pin'}</span>
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                onBookService(item.serviceId || 'coaching-counseling');
                onClose();
              }}
              className="flex-1"
            >
              Book a Session
            </Button>
          </div>
        )
      }
    >
      {item && (
        <div className="flex flex-col gap-gutter-md">
          <div className="rounded-lg overflow-hidden aspect-[16/10] bg-surface-beige">
            <ImageWithFallback
              src={item.image}
              alt={item.imageAlt}
              width={640}
              height={400}
              className="w-full h-full"
            />
          </div>
          {(item.excerpt || item.summary) && (
            <p className="font-body text-body-md text-on-surface text-pretty">
              {item.excerpt || item.summary}
            </p>
          )}
          {paragraphs.map((para, idx) => (
            <p
              key={idx}
              className="font-body text-body-md text-on-surface-muted text-pretty"
            >
              {para}
            </p>
          ))}
        </div>
      )}
    </BottomSheet>
  );
}
