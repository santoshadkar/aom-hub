// Sets the theme before the first paint. Keep the key in step with src/lib/theme.ts.
// A separate file, because the security policy forbids scripts inside the page.
try {
  var t = JSON.parse(localStorage.getItem('aom-hub:theme'))
} catch (e) {}
if (t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches))
  document.documentElement.classList.add('dark')
