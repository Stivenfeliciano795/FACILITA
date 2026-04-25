const fs = require('fs');

const filesToUpdate = [
  './backend/config/database.js',
  './backend/config/email.js',
  './backend/config/password.js',
  './backend/config/swagger.js',
  './backend/index.js',
  './backend/init-db.js',
  './frontend/index.html',
  './frontend/src/App.jsx',
  './frontend/src/pages/Checkout.jsx',
  './frontend/src/pages/Ofertas.jsx',
  './package.json',
  './frontend/package.json',
  './backend/package.json',
  './README.md',
  './IMPLEMENTATION_SUMMARY.md',
  './ARCHITECTURE.md',
  './ADMIN_GUIDE.md',
  './ADMIN_SETUP.md'
];

filesToUpdate.forEach(file => {
  if (fs.existsSync(file)) {
    let original = fs.readFileSync(file, 'utf8');
    let content = original;
    
    content = content.replace(/MAKETPLACE/g, 'Facilita Entregas');
    content = content.replace(/maketplace/g, 'facilita-entregas');
    content = content.replace(/Marketplace/g, 'Facilita Entregas');
    content = content.replace(/marketplace/g, 'facilita-entregas');

    if (content !== original) {
      fs.writeFileSync(file, content, 'utf8');
      console.log('Updated', file);
    }
  }
});

console.log('Done renaming.');
