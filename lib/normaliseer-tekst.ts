/**
 * Normaliseert tekstcontent voor publicatie (checklist F1).
 * Verwijdert onzichtbare tekens en zet afwijkende spaties om naar gewone spaties.
 * Alleen op content toepassen, niet op sjabloon-markup met bewuste &nbsp;.
 */
export function normaliseerTekst(s: string): string {
  return s
    .replace(/[​‌‍⁠﻿­]/g, "")
    .replace(/[     ]/g, " ")
    .replace(/ {2,}/g, " ")
    .trim();
}
