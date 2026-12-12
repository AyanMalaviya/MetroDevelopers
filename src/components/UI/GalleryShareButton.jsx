import React from 'react';
import { Check, Share2 } from 'lucide-react';
import { useShareAction } from '../../utils/shareLink';

export const GalleryShareButton = ({ getSharePayload }) => {
  const { shareStatus, triggerShare } = useShareAction();
  const isDone = shareStatus === 'copied' || shareStatus === 'shared';

  return (
    <button
      type="button"
      className="yarl__button inline-flex items-center gap-1.5 px-2.5 text-white hover:opacity-90"
      aria-label={isDone ? 'Gallery link copied' : 'Share direct gallery link'}
      title="Share gallery link"
      onClick={() => triggerShare(getSharePayload())}
    >
      {isDone ? <Check size={17} className="text-emerald-400" /> : <Share2 size={17} />}
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] hidden sm:inline">
        {isDone ? 'Copied' : 'Share'}
      </span>
    </button>
  );
};

export const ShareActionButton = ({
  getSharePayload,
  label = 'Share',
  copiedLabel = 'Link Copied',
  ariaLabel,
  className = '',
  iconSize = 14,
  compactOnMobile = false,
  iconOnly = false,
}) => {
  const { shareStatus, triggerShare } = useShareAction();
  const isDone = shareStatus === 'copied' || shareStatus === 'shared';
  const labelClassName = iconOnly
    ? 'sr-only'
    : compactOnMobile
      ? 'hidden sm:inline'
      : '';

  return (
    <button
      type="button"
      aria-label={isDone ? 'Link copied' : (ariaLabel || (label === 'Share' ? 'Share link' : label))}
      title={isDone ? 'Link copied' : (ariaLabel || (label === 'Share' ? 'Share link' : label))}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        triggerShare(getSharePayload());
      }}
      className={className}
    >
      {isDone ? <Check size={iconSize} className="text-emerald-500 shrink-0" /> : <Share2 size={iconSize} className="shrink-0" />}
      <span className={labelClassName}>{isDone ? copiedLabel : label}</span>
    </button>
  );
};

export default GalleryShareButton;
