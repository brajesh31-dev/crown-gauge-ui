export type PlacementZone='tray'|'left'|'right';
export type MassPlacements=Record<'w1'|'w2'|'w3'|'w5',PlacementZone>;
export interface PanMasses {left:number;right:number}
export interface BalanceEventDetail {placements:MassPlacements;masses:PanMasses}
export declare class BalanceStation extends HTMLElement {value:MassPlacements;readonly masses:PanMasses;disabled:boolean}
declare global {interface HTMLElementTagNameMap {'cg-balance-station':BalanceStation}}
