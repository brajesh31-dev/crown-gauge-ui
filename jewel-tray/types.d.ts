export {};
declare global { interface CGJewelTray extends HTMLElement { value: ("ruby" | "gear" | "balance")[]; disabled: boolean; } interface HTMLElementTagNameMap { 'cg-jewel-tray': CGJewelTray; } }
