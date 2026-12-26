export interface LapReading { total: number; split: number }
export interface ChronographValue { elapsed:number; running:boolean; laps:LapReading[] }
export declare class ChronographStation extends HTMLElement {
  value:ChronographValue;
  readonly elapsed:number;
  readonly running:boolean;
  disabled:boolean;
  start():boolean;
  pause():boolean;
  lap():boolean;
  reset():boolean;
}
declare global { interface HTMLElementTagNameMap { 'cg-chronograph-station':ChronographStation } }
