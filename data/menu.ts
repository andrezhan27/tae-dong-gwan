import type { Language } from "./translations";

type LocalizedText = Record<Language, string>;

export type MenuItemData = {
  id: string;
  number: string;
  category: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  tone: "red" | "gold" | "wood" | "cream" | "charcoal";
};

export const menuItems: MenuItemData[] = [
  {
    id: "tae-dong-gwan",
    number: "01",
    category: { pt: "Especialidade", en: "Signature" },
    title: { pt: "Tae Dong Gwan", en: "Tae Dong Gwan" },
    description: {
      pt: "Caldo sedoso, frango crocante, ovo cremoso e um toque de picante que fica na memória.",
      en: "Silky broth, crisp chicken, a soft egg and a touch of heat that stays with you.",
    },
    image: "/images/menu/food-ramen.png",
    imageAlt: { pt: "Taça de ramen Tae Dong Gwan", en: "Bowl of Tae Dong Gwan ramen" },
    tone: "red",
  },
  {
    id: "fishball-ramen",
    number: "02",
    category: { pt: "Do mar", en: "From the sea" },
    title: { pt: "Ramen Fishball", en: "Fishball Ramen" },
    description: {
      pt: "Um ramen leve e aromático com fishballs, vegetais frescos e caldo cheio de umami.",
      en: "A light, aromatic ramen with fishballs, fresh vegetables and an umami-rich broth.",
    },
    image: "/images/menu/food-ramen-fishball.png",
    imageAlt: { pt: "Ramen com fishballs", en: "Ramen with fishballs" },
    tone: "gold",
  },
  {
    id: "tofu-ramen",
    number: "03",
    category: { pt: "Plant based", en: "Plant based" },
    title: { pt: "Ramen Tofu", en: "Tofu Ramen" },
    description: {
      pt: "Tofu dourado, caldo vegetal profundo e toppings frescos num ramen sem compromissos.",
      en: "Golden tofu, a deep vegetable broth and fresh toppings in a ramen without compromise.",
    },
    image: "/images/menu/food-ramen-tofu.png",
    imageAlt: { pt: "Ramen vegetariano com tofu", en: "Vegetarian tofu ramen" },
    tone: "charcoal",
  },
  {
    id: "bao",
    number: "04",
    category: { pt: "Para partilhar", en: "To share" },
    title: { pt: "Bao Crocante", en: "Crispy Bao" },
    description: {
      pt: "Pão macio ao vapor, frango crocante, folhas verdes e molho rico com amendoim.",
      en: "Soft steamed bun, crisp chicken, greens and a rich peanut-flecked sauce.",
    },
    image: "/images/menu/food-bao.png",
    imageAlt: { pt: "Bao de frango crocante", en: "Crispy chicken bao" },
    tone: "wood",
  },
  {
    id: "siumai",
    number: "05",
    category: { pt: "Pequenos pratos", en: "Small plates" },
    title: { pt: "Siu Mai", en: "Siu Mai" },
    description: {
      pt: "Dumplings delicados a vapor, servidos no bambu com soja para mergulhar.",
      en: "Delicate steamed dumplings, served in bamboo with soy for dipping.",
    },
    image: "/images/menu/food-siumai.png",
    imageAlt: { pt: "Cesto de siu mai ao vapor", en: "Basket of steamed siu mai" },
    tone: "cream",
  },
];
