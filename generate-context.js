import fs from 'fs';
import path from 'path';

// --- CONFIGURACIÓN PARA NESTJS ---
// Apuntamos directamente a la carpeta src donde vive la lógica
const TARGET_DIR = './src'; 
const OUTPUT_FILE = 'contexto_nestjs.txt';

// Ignoramos la carpeta dist (código compilado) y otras innecesarias
const IGNORED_DIRS = ['node_modules', '.git', 'dist', 'coverage', 'public'];
const IGNORED_EXTS = [
  '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico',
  '.woff', '.woff2', '.ttf', '.eot',
  '.mp4', '.webm', '.pdf', '.zip', '.tar', '.gz'
];

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function (file) {
    const fullPath = path.join(dirPath, file);
    
    if (fs.statSync(fullPath).isDirectory()) {
      if (!IGNORED_DIRS.includes(file)) {
        arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
      }
    } else {
      const ext = path.extname(file).toLowerCase();
      // Omitimos extensiones ignoradas y los archivos de testing de NestJS
      if (!IGNORED_EXTS.includes(ext) && !file.endsWith('.spec.ts')) {
        arrayOfFiles.push(fullPath);
      }
    }
  });

  return arrayOfFiles;
}

function generateContext() {
  console.log('🔍 Escaneando archivos del backend NestJS...');
  const files = getAllFiles(TARGET_DIR);
  
  let outputContent = '# Contexto del Proyecto NestJS\n\n';
  outputContent += `Total de archivos procesados: ${files.length}\n\n`;
  outputContent += '## Estructura de Archivos Escaneados:\n';
  
  files.forEach(file => {
    outputContent += `- ${file}\n`;
  });
  
  outputContent += '\n## Contenido de Archivos:\n\n';

  files.forEach((file) => {
    try {
      const content = fs.readFileSync(file, 'utf8');
      outputContent += `\n\n// ==========================================\n`;
      outputContent += `// ARCHIVO: ${file}\n`;
      outputContent += `// ==========================================\n\n`;
      outputContent += content;
    } catch (error) {
      console.error(`⚠️ Error leyendo el archivo ${file}:`, error.message);
    }
  });

  fs.writeFileSync(OUTPUT_FILE, outputContent, 'utf8');
  console.log(`✅ ¡Contexto generado exitosamente en: ${OUTPUT_FILE}!`);
}

generateContext();