import { CURRENCY_SYMBOL, LOCALIZATION } from "./constants";

export const formatPrice = (price: string | number) => {
  const numericPrice = typeof price === "string" ? parseFloat(price) : price;
  return `${CURRENCY_SYMBOL}${numericPrice.toLocaleString(LOCALIZATION)}`;
};
