import React from 'react';
import { Clock, Check } from 'lucide-react';
import BottomSheet from './BottomSheet';
import ImageWithFallback from '../ui/ImageWithFallback';
import Button from '../ui/Button';

/**
 * Detail sheet for any of the 6 Mindful Mind services.
 */
export default function ServiceDetailSheet({ service, onBook, onClose }) {
  return (
    <BottomSheet
      open={Boolean(service)}
      onClose={onClose}
      title={service?.title || ''}
      subtitle="The Mindful Mind • Los Angeles & Online"
      footer={
        service && (
          <Button
            variant="primary"
            onClick={() => {
              onBook(service.id);
              onClose();
            }}
            className="w-full"
          >
            Book {service.shortTitle}
          </Button>
        )
      }
    >
      {service && (
        <div className="flex flex-col gap-gutter-md">
          <div className="rounded-lg overflow-hidden h-44 bg-surface-beige">
            <ImageWithFallback
              src={service.image}
              alt={service.imageAlt}
              width={640}
              height={320}
              className="w-full h-full"
            />
          </div>

          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-tint text-on-secondary-tint px-gutter-md py-1 font-label text-label-md">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {service.duration}
            </span>
          </div>

          <p className="font-body text-body-md text-on-surface text-pretty">
            {service.summary}
          </p>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            {service.fullCopy}
          </p>

          <div className="rounded-lg bg-surface-beige p-gutter-md flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-primary">Focus &amp; Benefits</h3>
            <ul className="flex flex-col gap-1.5">
              {service.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-2 font-body text-body-md text-on-surface"
                >
                  <Check className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </BottomSheet>
  );
}
