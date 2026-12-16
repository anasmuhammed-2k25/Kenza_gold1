const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, '../c:/Users/MSI/OneDrive/Documents/My works/Kenza-Gold/frontend/src/App.css');
// Handle paths correctly
const actualPath = 'c:/Users/MSI/OneDrive/Documents/My works/Kenza-Gold/frontend/src/App.css';

let css = fs.readFileSync(actualPath, 'utf8');

// Global Dark Mode Replacements in CSS
css = css.replace(/background:\s*rgba\(255,\s*255,\s*255/g, 'background: rgba(5, 5, 5');
css = css.replace(/background-color:\s*rgba\(255,\s*255,\s*255/g, 'background-color: rgba(5, 5, 5');
css = css.replace(/background:\s*#fff/ig, 'background: #050505');
css = css.replace(/background-color:\s*#fff/ig, 'background-color: #050505');
css = css.replace(/background:\s*#ffffff/ig, 'background: #050505');
css = css.replace(/background:\s*#f8f9fa/ig, 'background: #050505');
css = css.replace(/background-color:\s*#f9f9f9/ig, 'background-color: #0a0a0a');
css = css.replace(/background:\s*#f1f1f1/ig, 'background: #0a0a0a');

// Remove borders and shadows that look bad in editorial styles
css = css.replace(/box-shadow:.*?;/g, 'box-shadow: none;');
css = css.replace(/border-radius:.*?;/g, 'border-radius: 0;');

// Swap variables
css = css.replace(/var\(--bg-pure\)/g, 'var(--primary-color)');
css = css.replace(/var\(--bg-soft\)/g, 'var(--primary-color)');
css = css.replace(/var\(--text-dark\)/g, 'var(--text-dark)'); // text-dark is actually white now
css = css.replace(/var\(--border-color\)/g, 'rgba(255,255,255,0.15)');

// Font weight thining
css = css.replace(/font-weight:\s*600/g, 'font-weight: 400');
css = css.replace(/font-weight:\s*700/g, 'font-weight: 400');

// Inject some top-level elegant heading overrides
const headerFix = `
h1, h2, h3, h4, .logo-text {
  font-family: 'Cinzel', serif !important;
  text-transform: uppercase;
  letter-spacing: 4px;
  font-weight: 300 !important;
}

.nav-links a, .btn-primary, .btn-secondary, button {
  font-family: 'Inter', sans-serif;
  letter-spacing: 2px;
  font-weight: 300;
  text-transform: uppercase;
  font-size: 0.8rem;
}
`;

css = headerFix + css;

fs.writeFileSync(actualPath, css);
console.log('Successfully overhauled App.css for Editorial mode!');
