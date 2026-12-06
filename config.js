// The one place that controls every Download button on the site.
// Before the first public release, downloadUrl is empty and the buttons point at the releases page.
// LAUNCH SWITCH: once `scripts/release.sh` has published the first release, uncomment the DMG line.
window.HANDSOFF = {
  downloadUrl: "",
  // downloadUrl: "https://github.com/Ayobamiu/handsoff-releases/releases/latest/download/HandsOff.dmg",
  fallbackUrl: "https://github.com/Ayobamiu/handsoff-releases/releases",
  label: "",
  note: ""
};
