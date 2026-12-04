import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import BottomSheet from './BottomSheet';
import Button from '../ui/Button';
import { APP_INFO } from '../../config';

/**
 * Call confirmation & studio contact sheet for Joanna Gates.
 */
export default function CallConfirmSheet({ open, onClose }) {
  const { practitioner } = APP_INFO;

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={`Contact ${practitioner.name}`}
      subtitle={APP_INFO.name}
      footer={
        <a
          href={practitioner.phoneHref}
          onClick={onClose}
          className="w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-lg py-3 font-label text-label-lg shadow-sm hover:opacity-95"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span className="tabular-nums">Call {practitioner.phone}</span>
        </a>
      }
    >
      <div className="flex flex-col gap-gutter-md">
        <p className="font-body text-body-md text-on-surface text-pretty">
          Reach out to schedule an appointment, ask about upcoming classes, or discuss how we can work together.
        </p>

        <div className="rounded-lg bg-surface-beige p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm text-body-md text-on-surface">
            <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="tabular-nums">{practitioner.phone}</span>
          </div>
          <div className="flex items-center gap-gutter-sm text-body-md text-on-surface">
            <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <a
              href={`mailto:${practitioner.email}`}
              className="underline decoration-outline hover:text-primary break-all"
            >
              {practitioner.email}
            </a>
          </div>
          <div className="flex items-center gap-gutter-sm text-body-md text-on-surface">
            <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span>{practitioner.address}</span>
          </div>
        </div>

        <Button variant="beige" onClick={onClose} className="w-full">
          Cancel
        </Button>
      </div>
    </BottomSheet>
  );
}
