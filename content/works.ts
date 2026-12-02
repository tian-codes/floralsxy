export type Work = {
  image: string;
  caption: string;
};

// Newest first: add new works to the top of this list.
// Images live in public/works/.
export const works: Work[] = [
  { image: "/works/placeholder-4.svg", caption: "(x)" },
  { image: "/works/160426.jpg", caption: "(230426)" },
  { image: "/works/230426 - Copy.jpg", caption: "(160426)" },
  { image: "/works/081125.jpg", caption: "(081125)" },
];
