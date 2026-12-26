export type Specimen = 'empty' | 'shim' | 'spacer' | 'collar';
export interface HeldReading { specimen: Exclude<Specimen,'empty'>; reading: number; }
export interface MicrometerValue { gap: number; specimen: Specimen; captured: HeldReading | null; }
export declare class MicrometerBench extends HTMLElement {
  value: MicrometerValue;
  disabled: boolean;
}
declare global { interface HTMLElementTagNameMap { 'cg-micrometer-bench': MicrometerBench; } }
