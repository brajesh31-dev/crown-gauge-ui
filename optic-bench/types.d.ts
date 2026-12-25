export type ObjectiveMagnification = 1 | 2 | 4;
export interface OpticPosition {
  magnification: ObjectiveMagnification;
  /** Integer, 0–100: horizontal image origin percentage. */
  x: number;
  /** Integer, 0–100: vertical image origin percentage. */
  y: number;
}
export interface OpticBenchEventMap {
  input: CustomEvent<OpticPosition>;
  change: CustomEvent<OpticPosition>;
}
export class OpticBench extends HTMLElement {
  static readonly formAssociated: true;
  get value(): OpticPosition;
  set value(value: Partial<OpticPosition>);
  get disabled(): boolean;
  set disabled(value: boolean);
  addEventListener<K extends keyof OpticBenchEventMap>(type:K, listener:(this:OpticBench,ev:OpticBenchEventMap[K])=>any, options?:boolean|AddEventListenerOptions): void;
  addEventListener(type:string,listener:EventListenerOrEventListenerObject,options?:boolean|AddEventListenerOptions):void;
}
declare global {
  interface HTMLElementTagNameMap { 'cg-optic-bench': OpticBench; }
}
