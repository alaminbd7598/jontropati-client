const photo = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;

export const HERO_PHOTO = photo("1583024011792-b165975b52f5", 1600, 1100);

export const CATEGORY_PHOTOS: Record<string, string> = {
  "Construction Equipment": photo("1575281923032-f40d94ef6160", 800, 600),
  "Photography Equipment": photo("1616423640778-28d1b53229bd", 800, 600),
  "Vehicles & Transportation": photo("1587813369290-091c9d432daf", 800, 600),
  "Agriculture Equipment": photo("1565647952915-9644fcd446a4", 800, 600),
  Electronics: photo("1625297671662-f073f2a91528", 800, 600),
  "Event Equipment": photo("1573055418049-c8e0b7e3403b", 800, 600),
};
