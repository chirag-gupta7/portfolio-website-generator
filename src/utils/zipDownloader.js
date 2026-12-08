import JSZip from 'jszip';

// Dynamic import for file-saver to handle SSR compatibility
const getSaveAs = async () => {
  if (typeof window !== 'undefined') {
    const { saveAs } = await import('file-saver');
    return saveAs;
  }
  return null;
};

export async function downloadAsZip(files, fileName = 'portfolio-website') {
  const zip = new JSZip();
  
  // Create directories
  const imagesFolder = zip.folder('images');
  
  // Process files
  for (const [filePath, content] of Object.entries(files)) {
    if (filePath.startsWith('images/')) {
      // Handle images
      const imageName = filePath.replace('images/', '');
      if (content.startsWith('data:')) {
        // Base64 encoded image
        const base64Data = content.split(',')[1];
        imagesFolder.file(imageName, base64Data, { base64: true });
      } else {
        // Regular file content
        imagesFolder.file(imageName, content);
      }
    } else {
      // Handle regular files (HTML, CSS, JS, etc.)
      zip.file(filePath, content);
    }
  }
  
  try {
    // Generate ZIP file
    const zipBlob = await zip.generateAsync({ 
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: {
        level: 9
      }
    });
    
    // Download the file using dynamic import
    const saveAs = await getSaveAs();
    if (saveAs) {
      saveAs(zipBlob, `${fileName}.zip`);
    } else {
      console.error('File download not available in server environment');
      throw new Error('File download not available');
    }
    
    return true;
  } catch (error) {
    console.error('Error generating ZIP file:', error);
    throw new Error('Failed to generate ZIP file');
  }
}

export function validateFiles(files) {
  const requiredFiles = ['index.html', 'styles.css', 'script.js'];
  const missingFiles = requiredFiles.filter(file => !files[file]);
  
  if (missingFiles.length > 0) {
    throw new Error(`Missing required files: ${missingFiles.join(', ')}`);
  }
  
  // Validate HTML structure
  if (!files['index.html'].includes('<!DOCTYPE html>')) {
    throw new Error('Invalid HTML structure');
  }
  
  return true;
}

export function estimateZipSize(files) {
  let totalSize = 0;
  
  for (const [filePath, content] of Object.entries(files)) {
    if (typeof content === 'string') {
      totalSize += new Blob([content]).size;
    } else if (content instanceof Blob) {
      totalSize += content.size;
    }
  }
  
  // Estimate compression ratio (approximately 60% compression)
  return Math.round(totalSize * 0.4);
}