import fs from 'fs';
import path from 'path';
import https from 'https';
import { execSync } from 'child_process';

const query = process.argv[2];
const quantity = parseInt(process.argv[3], 10);
const orientation = process.argv[4] || 'landscape';
const outputPrefix = process.argv[5];

if (!query || isNaN(quantity) || !outputPrefix) {
  console.error("Usage: node fetch-images.mjs <query> <quantity> <orientation> <outputPrefix>");
  process.exit(1);
}

// Resolution order:
// 1. process.env.PEXELS_API_KEY
// 2. ~/.psw/.env
// 3. ./.env.local

function getHomeDir() {
  return process.env.HOME || process.env.USERPROFILE || '/Users/caleb';
}

function parseEnvFile(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      const lines = content.split('\n');
      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#')) {
          const partIndex = trimmed.indexOf('=');
          if (partIndex !== -1) {
            const key = trimmed.substring(0, partIndex).trim();
            const val = trimmed.substring(partIndex + 1).trim().replace(/^['"]|['"]$/g, '');
            if (key === 'PEXELS_API_KEY') {
              return val;
            }
          }
        }
      }
    }
  } catch (err) {
    // Ignore error
  }
  return null;
}

let apiKey = process.env.PEXELS_API_KEY;

if (!apiKey) {
  const globalEnvPath = path.join(getHomeDir(), '.psw', '.env');
  apiKey = parseEnvFile(globalEnvPath);
}

if (!apiKey) {
  const localEnvPath = path.join(process.cwd(), '.env.local');
  apiKey = parseEnvFile(localEnvPath);
}

if (!apiKey) {
  console.error("=================================================================");
  console.error("CRITICAL ERROR: No PEXELS_API_KEY found.");
  console.error("Looked in:");
  console.error("  1. process.env.PEXELS_API_KEY");
  console.error("  2. ~/.psw/.env");
  console.error("  3. ./.env.local");
  console.error("Please configure your API key to continue image fetching.");
  console.error("=================================================================");
  process.exit(1);
}

// Function to fetch json from URL
function fetchJson(url, headers) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            reject(new Error("Failed to parse JSON: " + e.message));
          }
        } else {
          reject(new Error(`Request failed with status ${res.statusCode}: ${data}`));
        }
      });
    });
    req.on('error', reject);
  });
}

// Function to download image file
function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    // Ensure dir exists
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    const file = fs.createWriteStream(destPath);
    
    const req = https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        // Follow redirect
        downloadFile(res.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to download file, status: ${res.statusCode}`));
        return;
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    });
    req.on('error', (err) => {
      fs.unlink(destPath, () => {});
      reject(err);
    });
  });
}

async function run() {
  try {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${quantity}&orientation=${orientation}`;
    const headers = { 'Authorization': apiKey };
    
    console.log(`Searching Pexels for query: "${query}" (quantity: ${quantity}, orientation: ${orientation})...`);
    const results = await fetchJson(url, headers);
    
    if (!results.photos || results.photos.length === 0) {
      throw new Error(`No photos found for query "${query}"`);
    }
    
    const photosToDownload = results.photos.slice(0, quantity);
    
    for (let i = 0; i < photosToDownload.length; i++) {
      const photo = photosToDownload[i];
      const imageUrl = photo.src.large;
      
      let finalPath;
      if (quantity === 1) {
        finalPath = `${outputPrefix}.jpg`;
      } else {
        const indexStr = String(i + 1).padStart(2, '0');
        finalPath = `${outputPrefix}${indexStr}.jpg`;
      }
      
      console.log(`Downloading image ${i + 1}/${photosToDownload.length} to ${finalPath}...`);
      await downloadFile(imageUrl, finalPath);
      console.log(`Saved ${finalPath}`);
    }
    
    console.log("Success! Image fetching complete.");
  } catch (error) {
    console.error("Error in fetch-images:", error.message);
    process.exit(1);
  }
}

run();
