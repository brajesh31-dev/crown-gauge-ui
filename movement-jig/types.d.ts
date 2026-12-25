export {};
declare global {
 type CrownGaugeMovementPart='mainplate'|'bridge'|'rotor';
 interface CrownGaugeMovementJig extends HTMLElement {
  value:number; readonly installed:CrownGaugeMovementPart[]; disabled:boolean;
 }
 interface HTMLElementTagNameMap {'cg-movement-jig':CrownGaugeMovementJig}
}
