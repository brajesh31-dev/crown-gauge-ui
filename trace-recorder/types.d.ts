export interface TraceSelection {index:number;reading:number|null}
export declare class TraceRecorder extends HTMLElement {value:number;samples:number[];readonly reading:number|null;disabled:boolean}
declare global {interface HTMLElementTagNameMap {'cg-trace-recorder':TraceRecorder}}
