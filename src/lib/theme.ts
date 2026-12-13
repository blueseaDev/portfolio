/**
 * Day and night themes, chosen by the time in Uzbekistan (Tashkent), whatever the
 * visitor's own time zone:
 * - night, 20:00–07:00: the dark theme;
 * - day, 07:00–20:00: the light theme.
 *
 * Uzbekistan is UTC+5 all year (no daylight saving), so the hour is worked out from UTC
 * directly. The script runs in <head> before the first paint, so the page never flashes
 * the wrong theme. It puts `dark` or `light` on <html>, re-checks every minute and when
 * the tab comes back into view, and fires a `themechange` event on window when it
 * switches (the ripple background listens for it).
 */
export const UZ_UTC_OFFSET = 5;
export const DAY_STARTS = 7;
export const NIGHT_STARTS = 20;

export const THEME_COLORS = { dark: "#131313", light: "#f4f3ee" } as const;

export const themeScript = `(function(){
var d=document.documentElement;
d.classList.add('js');
function apply(){
  var h=(new Date().getUTCHours()+${UZ_UTC_OFFSET})%24;
  var t=(h>=${NIGHT_STARTS}||h<${DAY_STARTS})?'dark':'light';
  var m=document.querySelector('meta[name="theme-color"]');
  if(m)m.setAttribute('content',t==='dark'?'${THEME_COLORS.dark}':'${THEME_COLORS.light}');
  if(d.classList.contains(t))return;
  d.classList.remove('dark','light');
  d.classList.add(t);
  d.style.colorScheme=t;
  window.dispatchEvent(new Event('themechange'));
}
apply();
setInterval(apply,60000);
document.addEventListener('DOMContentLoaded',apply);
document.addEventListener('visibilitychange',function(){if(!document.hidden)apply();});
})();`;
