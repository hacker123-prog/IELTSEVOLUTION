const { exec } = require('child_process');

console.log('Running bundle analysis (source-map-explorer) if source maps are present...');
exec('npx source-map-explorer "build/static/js/*.js"', (err, stdout, stderr) => {
  if (err) {
    console.warn('Bundle analysis could not run (no source maps or explorer missing).');
    // Print stderr for debugging when present
    if (stderr) console.error(stderr);
    process.exit(0);
  }
  console.log(stdout);
});