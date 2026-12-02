export type Work = {
  image: string;
  caption: string;
  description: string;
  materials?: string;
};

// Newest first: add new works to the top of this list.
// Images live in public/works/.
export const works: Work[] = [
  {
    image: "/works/placeholder-4.svg",
    caption: "(x)",
    description: "Placeholder description. Write a few sentences about this arrangement here.",
  },
  {
    image: "/works/160426.jpg",
    caption: "(230426)",
    description: "assignment two for exchange floral arrangement subject, high low composition, very tricky leaf wrapping",
    materials: "peach gladiolus, red carnations, cordyline, fern, ivy",
  },
  {
    image: "/works/230426 - Copy.jpg",
    caption: "(160426)",
    description: "assignment one for exchange floral arrangement subject, L shaped composition",
    materials: "purple stocks (紫罗兰 !), pink carnations, fern",
  },
  {
    image: "/works/081125.jpg",
    caption: "(081125)",
    description: "my first ever bouquet, for amy's 20th birthday!",
    materials: "pink stocks, brown wrap, hamster sticker prints",
  },
];
