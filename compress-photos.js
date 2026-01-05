#!/usr/bin/env node

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const PHOTOS_DIR = path.join(__dirname, 'src/assets/photos');
const BACKUP_DIR = path.join(__dirname, 'src/assets/photos_original');
const TARGET_WIDTH = 1200; // Max width in pixels
const QUALITY = 85; // JPEG quality (1-100)

async function compressPhotos() {
  console.log('🖼️  Starting photo compression...\n');

  // Create backup directory
  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    console.log('✅ Created backup directory\n');
  }

  // Get all jpg files
  const files = fs.readdirSync(PHOTOS_DIR)
    .filter(file => file.toLowerCase().endsWith('.jpg') || file.toLowerCase().endsWith('.jpeg'));

  console.log(`📸 Found ${files.length} photos to compress\n`);

  let totalOriginalSize = 0;
  let totalCompressedSize = 0;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const originalPath = path.join(PHOTOS_DIR, file);
    const backupPath = path.join(BACKUP_DIR, file);
    const tempPath = path.join(PHOTOS_DIR, `temp_${file}`);

    try {
      // Get original size
      const originalStats = fs.statSync(originalPath);
      const originalSizeMB = (originalStats.size / (1024 * 1024)).toFixed(2);
      totalOriginalSize += originalStats.size;

      // Backup original
      if (!fs.existsSync(backupPath)) {
        fs.copyFileSync(originalPath, backupPath);
      }

      // Compress image
      await sharp(originalPath)
        .resize(TARGET_WIDTH, null, {
          fit: 'inside',
          withoutEnlargement: true,
        })
        .jpeg({ quality: QUALITY, mozjpeg: true })
        .toFile(tempPath);

      // Get compressed size
      const compressedStats = fs.statSync(tempPath);
      const compressedSizeMB = (compressedStats.size / (1024 * 1024)).toFixed(2);
      totalCompressedSize += compressedStats.size;

      // Replace original with compressed
      fs.unlinkSync(originalPath);
      fs.renameSync(tempPath, originalPath);

      const reduction = (((originalStats.size - compressedStats.size) / originalStats.size) * 100).toFixed(1);

      console.log(`[${i + 1}/${files.length}] ${file}`);
      console.log(`   ${originalSizeMB} MB → ${compressedSizeMB} MB (${reduction}% reduction)\n`);

    } catch (error) {
      console.error(`❌ Error compressing ${file}:`, error.message);
      // Clean up temp file if it exists
      if (fs.existsSync(tempPath)) {
        fs.unlinkSync(tempPath);
      }
    }
  }

  const totalOriginalMB = (totalOriginalSize / (1024 * 1024)).toFixed(2);
  const totalCompressedMB = (totalCompressedSize / (1024 * 1024)).toFixed(2);
  const totalReduction = (((totalOriginalSize - totalCompressedSize) / totalOriginalSize) * 100).toFixed(1);

  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✅ COMPRESSION COMPLETE!\n');
  console.log(`📊 Total Size:`);
  console.log(`   Before: ${totalOriginalMB} MB`);
  console.log(`   After:  ${totalCompressedMB} MB`);
  console.log(`   Saved:  ${(totalOriginalSize - totalCompressedSize) / (1024 * 1024)} MB (${totalReduction}% reduction)`);
  console.log('\n📁 Original photos backed up to: src/assets/photos_original/');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
}

compressPhotos().catch(error => {
  console.error('❌ Compression failed:', error);
  process.exit(1);
});
