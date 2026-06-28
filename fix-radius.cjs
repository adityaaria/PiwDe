const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else if (file.endsWith('.vue') || file.endsWith('.ts')) { 
      results.push(file);
    }
  });
  return results;
}

const files = walk('./src');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let original = content;
  
  // 1. downgrade old lg to md (since md is now 8px and lg is 12px)
  // We only want to replace rounded-lg if it was meant to be 8px.
  // We do it by simply replacing rounded-lg with rounded-md.
  content = content.replace(/rounded-lg/g, 'rounded-md');
  
  // 2. upgrade old xl (12px) to lg (now 12px)
  content = content.replace(/rounded-xl/g, 'rounded-lg');
  
  // 3. fix hardcoded [12px] to lg
  content = content.replace(/rounded-\[12px\]/g, 'rounded-lg');

  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log('Fixed:', file);
  }
});
