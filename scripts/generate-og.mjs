import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const width = 1200;
const height = 630;

const photo = await sharp(path.join(root, "public/images/hero-smile.jpg"))
  .resize(470, height, { fit: "cover", position: "top" })
  .modulate({ saturation: 0.8, brightness: 1.02 })
  .toBuffer();

const background = Buffer.from(`
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop stop-color="#fbfefd"/>
      <stop offset=".52" stop-color="#eef8f6"/>
      <stop offset="1" stop-color="#f8fbfa"/>
    </linearGradient>
    <linearGradient id="fade" x1="720" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
      <stop stop-color="#eef8f6"/>
      <stop offset="1" stop-color="#eef8f6" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#e4c897"/>
      <stop offset="1" stop-color="#c29850"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  <g opacity=".4">
    <path d="M0 96h1200M0 192h1200M0 288h1200M0 384h1200M0 480h1200M0 576h1200" stroke="#d2ebe7" stroke-width="1"/>
    <path d="M96 0v630M192 0v630M288 0v630M384 0v630M480 0v630M576 0v630M672 0v630M768 0v630M864 0v630M960 0v630M1056 0v630" stroke="#d2ebe7" stroke-width="1"/>
  </g>
  <circle cx="980" cy="90" r="240" fill="#ccebe8" opacity=".35"/>
  <circle cx="1040" cy="580" r="200" fill="#efdcb9" opacity=".28"/>
  <rect x="760" y="0" width="180" height="630" fill="url(#fade)"/>
  <rect x="752" y="80" width="2" height="470" fill="url(#gold)" opacity=".75"/>
  <g transform="translate(76 66)">
    <rect width="54" height="54" rx="15" fill="#eef8f6" stroke="#0a2b2c" stroke-opacity=".08"/>
    <path d="M27 8 45 18.5l-4 24L27 50l-14-7.5-4-24L27 8Z" fill="none" stroke="#164a49" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M27 8 45 18.5 27 29 9 18.5 27 8Z" fill="#164a49" fill-opacity=".1" stroke="#164a49" stroke-width="1" stroke-linejoin="round"/>
    <path d="M27 18c.5 4.8 2.2 6.5 7 7-4.8.5-6.5 2.2-7 7-.5-4.8-2.2-6.5-7-7 4.8-.5 6.5-2.2 7-7Z" fill="url(#gold)"/>
  </g>
  <text x="148" y="91" font-family="Helvetica Neue, Arial, sans-serif" font-size="23" font-weight="600" letter-spacing="7" fill="#0a2b2c">CRYSTAL</text>
  <text x="148" y="111" font-family="Helvetica Neue, Arial, sans-serif" font-size="9" font-weight="500" letter-spacing="4" fill="#0a2b2c" opacity=".52">DENTAL &amp; DERMA CLINICS</text>

  <text x="74" y="235" font-family="Helvetica Neue, Arial, sans-serif" font-size="17" font-weight="600" letter-spacing="4" fill="#20706d">AL KHOBAR · SAUDI ARABIA</text>
  <text x="72" y="310" font-family="Helvetica Neue, Arial, sans-serif" font-size="60" font-weight="600" letter-spacing="-3.5" fill="#0a2b2c">Your healthiest,</text>
  <text x="72" y="372" font-family="Helvetica Neue, Arial, sans-serif" font-size="60" font-weight="600" letter-spacing="-3.5" fill="#20706d">most confident smile</text>
  <text x="72" y="434" font-family="Helvetica Neue, Arial, sans-serif" font-size="60" font-weight="600" letter-spacing="-3.5" fill="#0a2b2c">starts here.</text>
  <path d="M74 460c110-7 230-8 338 0" stroke="#d4ae6e" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <text x="74" y="510" font-family="Helvetica Neue, Arial, sans-serif" font-size="19" fill="#0a2b2c" opacity=".58">Premium dental &amp; dermatology care in the heart of Al Khobar.</text>

  <g transform="translate(74 550)">
    <rect width="468" height="44" rx="22" fill="#ffffff" fill-opacity=".7" stroke="#0a2b2c" stroke-opacity=".07"/>
    <text x="20" y="28" font-family="Helvetica Neue, Arial, sans-serif" font-size="17" font-weight="600" fill="#0a2b2c">4.1</text>
    <g transform="translate(58 15)" fill="#c29850">
      <path d="M6 0 7.5 4.5H12L8.4 7.2 9.7 12 6 9.2 2.3 12 3.6 7.2 0 4.5h4.5L6 0Z"/>
      <path d="M23 0 24.5 4.5H29L25.4 7.2 26.7 12 23 9.2 19.3 12 20.6 7.2 17 4.5h4.5L23 0Z"/>
      <path d="M40 0 41.5 4.5H46L42.4 7.2 43.7 12 40 9.2 36.3 12 37.6 7.2 34 4.5h4.5L40 0Z"/>
      <path d="M57 0 58.5 4.5H63L59.4 7.2 60.7 12 57 9.2 53.3 12 54.6 7.2 51 4.5h4.5L57 0Z"/>
      <path d="M74 0 75.5 4.5H80L76.4 7.2 77.7 12 74 9.2 70.3 12 71.6 7.2 68 4.5h4.5L74 0Z" fill-opacity=".28"/>
    </g>
    <text x="143" y="28" font-family="Helvetica Neue, Arial, sans-serif" font-size="14" fill="#0a2b2c" opacity=".5">4.1 / 5 · 711 Google reviews</text>
    <rect x="398" y="12" width="1" height="20" fill="#0a2b2c" opacity=".1"/>
    <text x="414" y="28" font-family="Helvetica Neue, Arial, sans-serif" font-size="13" font-weight="600" fill="#164a49">Book now</text>
  </g>
</svg>
`);

await sharp(background)
  .composite([
    { input: photo, left: 730, top: 0 },
    {
      input: Buffer.from(`
        <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
          <rect x="730" y="0" width="470" height="630" fill="#0a2b2c" fill-opacity=".08"/>
          <rect x="730" y="0" width="470" height="630" fill="url(#fade2)"/>
          <defs>
            <linearGradient id="fade2" x1="730" y1="0" x2="960" y2="0" gradientUnits="userSpaceOnUse">
              <stop stop-color="#eef8f6"/>
              <stop offset="1" stop-color="#eef8f6" stop-opacity="0"/>
            </linearGradient>
          </defs>
        </svg>
      `),
      left: 0,
      top: 0,
    },
  ])
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(path.join(root, "public/images/og-image.jpg"));

console.log("Created public/images/og-image.jpg");
