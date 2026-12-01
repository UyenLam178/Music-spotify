const base = { width: "1em", height: "1em", viewBox: "0 0 24 24", fill: "currentColor" };

export const IconHome = (p) => (
  <svg {...base} {...p}>
    <path d="M12.5 3.5a1 1 0 0 0-1 0L3 9.6V21a1 1 0 0 0 1 1h5.5v-6.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V22H20a1 1 0 0 0 1-1V9.6z" />
  </svg>
);
export const IconSearch = (p) => (
  <svg {...base} {...p}>
    <path d="M10.5 3a7.5 7.5 0 1 0 4.65 13.4l5 5 1.4-1.4-5-5A7.5 7.5 0 0 0 10.5 3m0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11" />
  </svg>
);
export const IconLibrary = (p) => (
  <svg {...base} {...p}>
    <path d="M3 22V2h4v20zm7 0V2h4v20zM17 2v20l4-2V4z" />
  </svg>
);
export const IconPlus = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3a1 1 0 0 1 1 1v7h7a1 1 0 1 1 0 2h-7v7a1 1 0 1 1-2 0v-7H4a1 1 0 1 1 0-2h7V4a1 1 0 0 1 1-1" />
  </svg>
);
export const IconPlay = (p) => (
  <svg {...base} {...p}>
    <path d="M7 4.5v15l13-7.5z" />
  </svg>
);
export const IconPause = (p) => (
  <svg {...base} {...p}>
    <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
  </svg>
);
export const IconSkipNext = (p) => (
  <svg {...base} {...p}>
    <path d="M6 5v14l10-7zM18 5h2v14h-2z" />
  </svg>
);
export const IconSkipPrev = (p) => (
  <svg {...base} {...p}>
    <path d="M18 5v14L8 12zM4 5h2v14H4z" />
  </svg>
);
export const IconShuffle = (p) => (
  <svg {...base} {...p}>
    <path d="M17 3l4 4-4 4v-3h-3.6l-3 3L7 7.6 9.6 5H14V3zm0 18l4-4-4-4v3h-4.4l-3 3L7 16.6 9.6 14H14v3z" />
  </svg>
);
export const IconRepeat = (p) => (
  <svg {...base} {...p}>
    <path d="M7 7h10v3l4-4-4-4v3H5v6h2zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2z" />
  </svg>
);
export const IconVolume = (p) => (
  <svg {...base} {...p}>
    <path d="M3 9v6h4l5 5V4L7 9zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4M14 3.2v2.06a7 7 0 0 1 0 13.48v2.06a9 9 0 0 0 0-17.6" />
  </svg>
);
export const IconVolumeMute = (p) => (
  <svg {...base} {...p}>
    <path d="M3 9v6h4l5 5V4L7 9zm14.7-2.3-1.4-1.4L14 7.6 11.7 5.3l-1.4 1.4L12.6 9 10.3 11.3l1.4 1.4L14 10.4l2.3 2.3 1.4-1.4L15.4 9z" />
  </svg>
);
export const IconHeart = ({ filled, ...p }) => (
  <svg {...base} {...p} fill={filled ? "var(--color-green)" : "none"} stroke="currentColor" strokeWidth={filled ? 0 : 2}>
    <path strokeLinejoin="round" d="M12 20.5 10.7 19.3C5.9 15 3 12.3 3 8.9 3 6.2 5.1 4 7.8 4c1.5 0 3 .7 4.2 1.9C13.2 4.7 14.7 4 16.2 4 18.9 4 21 6.2 21 8.9c0 3.4-2.9 6.1-7.7 10.4z" />
  </svg>
);
export const IconMore = (p) => (
  <svg {...base} {...p}>
    <path d="M6 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4m6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4m6 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4" />
  </svg>
);
export const IconClock = (p) => (
  <svg {...base} {...p}>
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m1 10.4 4 2.4-.8 1.3-4.7-2.8V6h1.5z" />
  </svg>
);
export const IconUser = (p) => (
  <svg {...base} {...p}>
    <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10m0 2c-4.4 0-9 2.2-9 5v3h18v-3c0-2.8-4.6-5-9-5" />
  </svg>
);
export const IconLogout = (p) => (
  <svg {...base} {...p}>
    <path d="M10 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-8v-2h7V5h-7zm-.3 14.3L4.4 12l5.3-5.3 1.4 1.4L8.8 11H16v2H8.8l2.3 2.9z" />
  </svg>
);
export const IconChevronDown = (p) => (
  <svg {...base} {...p}>
    <path d="M7 10l5 5 5-5z" />
  </svg>
);
export const IconX = (p) => (
  <svg {...base} {...p}>
    <path d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4 17.6 5 12 10.6z" />
  </svg>
);
export const IconUpload = (p) => (
  <svg {...base} {...p}>
    <path d="M11 16V7.8L8.4 10.4 7 9l5-5 5 5-1.4 1.4L13 7.8V16zM5 18h14v2H5z" />
  </svg>
);
export const IconCheck = (p) => (
  <svg {...base} {...p}>
    <path d="M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6L20.1 8.4 18.7 7z" />
  </svg>
);

export const IconLyrics = (p) => (
  <svg {...base} {...p}>
    <path d="M4 5h16v2H4zm0 4h10v2H4zm0 4h16v2H4zm0 4h10v2H4z" />
  </svg>
);
export const IconHistory = (p) => (
  <svg {...base} {...p}>
    <path d="M13 3a9 9 0 0 0-9 9H1l3.9 3.9L9 12H6a7 7 0 1 1 2.05 4.95l-1.42 1.42A9 9 0 1 0 13 3m-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8z" />
  </svg>
);
export const IconHeadphones = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3a9 9 0 0 0-9 9v7a2 2 0 0 0 2 2h2v-8H5v-1a7 7 0 0 1 14 0v1h-2v8h2a2 2 0 0 0 2-2v-7a9 9 0 0 0-9-9" />
  </svg>
);

export const IconQueue = (p) => (
  <svg {...base} {...p}>
    <path d="M3 6h12v2H3zm0 4h12v2H3zm0 4h8v2H3zm13 0h2v3h3v2h-3v3h-2v-3h-3v-2h3z" />
  </svg>
);
export const IconShare = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3 7.5 7.5l1.4 1.4L11 6.8V15h2V6.8l2.1 2.1 1.4-1.4zM5 11v9h14v-9h-2v7H7v-7z" />
  </svg>
);
export const IconInfo = (p) => (
  <svg {...base} {...p}>
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16m-1 6v7h2v-7zm0-3v2h2V7z" />
  </svg>
);
export const IconNowPlaying = (p) => (
  <svg {...base} {...p}>
    <path d="M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m1 2v12h10V6zm12 0v12h4V6zm-9 3h4v4H7z" />
  </svg>
);

export const IconEdit = (p) => (
  <svg {...base} {...p}>
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z" />
  </svg>
);
export const IconTrash = (p) => (
  <svg {...base} {...p}>
    <path d="M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z" />
  </svg>
);
export const IconImage = (p) => (
  <svg {...base} {...p}>
    <path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5z" />
  </svg>
);
export const IconFeed = (p) => (
  <svg {...base} {...p}>
    <path d="M4 4h13a1 1 0 0 1 1 1v3h2a1 1 0 0 1 1 1v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V5a1 1 0 0 1 1-1zm2 4v2h8V8zm0 4v2h8v-2z" />
  </svg>
);
