export const PRODUCT_IMAGE_MAPPING: Record<string, string> = {
  "Minty Corduroy T-Rex": "https://images.unsplash.com/photo-1615485244983-99e195b44135",
  "Classic Yarn-Hair Ragdoll": "https://images.unsplash.com/photo-1543163521-1bf539c55dd2",
  "Sleepy Star Pillow": "https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0",
  "Velvet Octopus": "https://images.unsplash.com/photo-1562040506-a9b32cb51b94",
  "Heritage Wooden Top": "https://images.unsplash.com/photo-1531693251400-38df35776dc7",
  "Tin Wind-Up Car": "https://images.unsplash.com/photo-1527666466760-f6a7a2fa331b",
  "Pastel Building Blocks (50pc)": "https://images.unsplash.com/photo-1587654780291-39c940c174a7",
  "Retro Yo-Yo": "https://images.unsplash.com/photo-1516550135131-fe3dcb0bcd8f",
  "The Starter Grab Bag": "https://images.unsplash.com/photo-1589133375839-4467ec67edcc",
  "Assorted Plush Sack (5 Items)": "https://images.unsplash.com/photo-1558236714-d1ae453ec9a4",
  "The Nostalgia Crate": "https://images.unsplash.com/photo-1533561052604-c3deb6d8ea64",
  "Randomized Retro Mini-Figures": "https://images.unsplash.com/photo-1566576721346-d4a3b4eaad21",
  "Ultimate Toy Chest Bundle": "https://images.unsplash.com/photo-1558060370-d644479cb6f7",
  "Blind Box: Tiny Builders": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48",
  "Wholesale Plush Pack (10 Random)": "https://images.unsplash.com/photo-1559454403-b8fb88521f11",

};

export const getProductImage = (name: string, fallback: string) => {
  return PRODUCT_IMAGE_MAPPING[name] || fallback;
};
