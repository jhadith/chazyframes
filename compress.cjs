/**
 * ============================================================================
 * SCRIPT DE COMPRESIÓN DE IMÁGENES (OPCIONAL)
 * ============================================================================
 * 
 * NOTA PARA FUTUROS DESARROLLADORES:
 * NO necesitas ejecutar este archivo para correr el proyecto.
 * Para iniciar el proyecto normalmente, solo usa: npm run dev
 * 
 * ¿Para qué sirve esto?
 * Si en el futuro agregas NUEVAS fotos muy pesadas (.jpg, .png) a la carpeta
 * `src/assets`, puedes usar este script para convertirlas automáticamente a
 * formato .webp súper ligero y optimizado.
 * 
 * ¿Cómo usarlo?
 * 1. Abre la terminal en la raíz del proyecto.
 * 2. Instala la librería necesaria (solo se instala localmente, no afecta package.json):
 *    npm install sharp --no-save
 * 3. Ejecuta el script:
 *    node compress.cjs
 * 4. Actualiza las rutas en `src/assets/images.js` para usar las nuevas .webp
 * ============================================================================
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'src', 'assets');

async function compressImages() {
  console.log('Iniciando compresión de imágenes pesadas...');
  const files = fs.readdirSync(inputDir);
  
  for (const file of files) {
    if (file.match(/\.(jpg|jpeg|png)$/i)) {
      const inputPath = path.join(inputDir, file);
      const ext = path.extname(file);
      const basename = path.basename(file, ext);
      const outputPath = path.join(inputDir, `${basename}.webp`);
      
      const stats = fs.statSync(inputPath);
      // Solo comprimir si es mayor a 500KB
      if (stats.size > 500 * 1024) {
        console.log(`Comprimiendo: ${file} (${(stats.size / 1024 / 1024).toFixed(2)} MB)...`);
        try {
          await sharp(inputPath)
            .resize({ width: 1200, withoutEnlargement: true })
            .webp({ quality: 75 })
            .toFile(outputPath);
          
          console.log(`✅ ¡Éxito! Creado ${basename}.webp`);
        } catch (err) {
          console.error(`Error comprimiendo ${file}:`, err);
        }
      }
    }
  }
  console.log('¡Compresión finalizada!');
}

compressImages();
