import * as stylex from '@stylexjs/stylex';

// Every colour resolves through `color-scheme` on <html>: the OS preference by default,
// or the `.light` / `.dark` class the appearance menu applies (see globals.css).
export const colors = stylex.defineVars({
  surface: 'light-dark(#FAFDFC, #0D1918)',
  raised: 'light-dark(#FFFFFF, #152725)',
  ink: 'light-dark(#112322, #EDF9F6)',
  inkMuted: 'light-dark(#536B65, #A8C2BC)',
  inkFaint: 'light-dark(#A3A9B5, #5E6473)',
  line: 'light-dark(#DDE1E7, #2A2E37)',
  control: 'light-dark(#E9F1EE, #213733)',
  download: 'light-dark(#188679, #63D3BF)',
  upload: 'light-dark(#14665F, #8BCDBE)'
});

export const fonts = stylex.defineVars({
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei UI", sans-serif',
  condensed: 'Arial, sans-serif'
});
