import type { SVGProps } from 'react';

interface Props {
  muted: boolean;
  onToggle: () => void;
}

const icon: SVGProps<SVGSVGElement> = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

/** Fixed, low-profile audio toggle that matches the terminal styling. */
export default function SoundToggle({ muted, onToggle }: Props) {
  return (
    <button
      type="button"
      className="sound-toggle"
      data-hot
      onClick={onToggle}
      aria-pressed={!muted}
      aria-label={muted ? 'Enable interface sound' : 'Mute interface sound'}
      title={muted ? 'sound off' : 'sound on'}
    >
      {muted ? (
        <svg {...icon} width="15" height="15">
          <path d="M11 5 6 9H2v6h4l5 4V5Z" />
          <line x1="22" y1="9" x2="16" y2="15" />
          <line x1="16" y1="9" x2="22" y2="15" />
        </svg>
      ) : (
        <svg {...icon} width="15" height="15">
          <path d="M11 5 6 9H2v6h4l5 4V5Z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </svg>
      )}
      <span>{muted ? 'snd_off' : 'snd_on'}</span>
    </button>
  );
}
