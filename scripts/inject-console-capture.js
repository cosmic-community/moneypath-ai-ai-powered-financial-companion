const fs = require('fs');
const path = require('path');

function injectConsoleCapture() {
  const outDir = path.join(process.cwd(), '.next', 'server', 'app');
  
  if (!fs.existsSync(outDir)) {
    console.log('Build directory not found, skipping console capture injection');
    return;
  }
  
  const scriptTag = '<script src="/dashboard-console-capture.js"></script>';
  
  function processDirectory(dir) {
    const items = fs.readdirSync(dir);
    
    items.forEach(item => {
      const itemPath = path.join(dir, item);
      const stat = fs.statSync(itemPath);
      
      if (stat.isDirectory()) {
        processDirectory(itemPath);
      } else if (item.endsWith('.html')) {
        let content = fs.readFileSync(itemPath, 'utf8');
        
        if (!content.includes('dashboard-console-capture.js')) {
          content = content.replace('</head>', `${scriptTag}</head>`);
          fs.writeFileSync(itemPath, content, 'utf8');
          console.log(`Injected console capture into ${itemPath}`);
        }
      }
    });
  }
  
  processDirectory(outDir);
  console.log('Console capture injection complete');
}

injectConsoleCapture();