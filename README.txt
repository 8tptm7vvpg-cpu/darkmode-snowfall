DARKMODE HOLIDAY 1.0
Open index.html to preview. Upload holiday.js to your site and add <script src="/holiday.js" defer></script> to your shared template. Adjust the path to match your hosting location.
Optional settings, placed BEFORE the script tag:
<script>
window.DarkmodeHoliday = {snow:true, lights:true, gravity:18, wind:9, density:1, zIndex:100, lightSpacing:30};
</script>
Gravity is in CSS pixels/sec², wind in CSS pixels/sec, density is a multiplier subject to device caps, spacing is CSS pixels. Set snow or lights false to disable either effect. Call window.DarkmodeHolidayRemove() to remove the overlay. Reduced motion preference disables snow and keeps lights steady. Existing stacking contexts above z-index 100 may cover the effect. No external dependencies. Inline configuration may require a CSP nonce or a separate configuration file on restrictive sites.
