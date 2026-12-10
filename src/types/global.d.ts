declare module "dotted-map" {
  interface DottedMapOptions {
    height?: number;
    width?: number;
    grid?: "vertical" | "diagonal";
    region?: { lat: { min: number; max: number }; lng: { min: number; max: number } };
  }
  interface SvgOptions {
    shape?: "circle" | "hexagon";
    color?: string;
    backgroundColor?: string;
    radius?: number;
  }
  export default class DottedMap {
    constructor(options?: DottedMapOptions);
    getSVG(options?: SvgOptions): string;
  }
}
