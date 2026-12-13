type TrademarkSymbol = "™" | "®";

export const brand: {
  name: string;
  mark: TrademarkSymbol;
  descriptor: string;
  parent: string;
} = {
  name: "PABI",
  mark: "™",
  descriptor: "Photography & Film",
  parent: "Droneslicer",
};

export const brandTitle = `${brand.name}${brand.mark}`;
