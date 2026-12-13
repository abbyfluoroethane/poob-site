/**
 * Campaign creative. Billboards, posters, the share image and the marks are
 * drawn at build time from the same lines and tokens as the site.
 *
 * satori turns the layout into an SVG with the text as outlines, so the files
 * need no installed font. sharp turns the SVG into a PNG.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import QRCode from 'qrcode';
import satori from 'satori';
import sharp from 'sharp';

const SANS = 'Inter Tight';
const SERIF = 'Instrument Serif';

const BLACK = '#111110';
const OAT = '#FAFAF7';
const RUNWAY = '#FF5A1F';

export type Ground = 'oat' | 'black' | 'runway';

const grounds: Record<Ground, { bg: string; fg: string }> = {
  oat: { bg: OAT, fg: BLACK },
  black: { bg: BLACK, fg: OAT },
  // Text on Runway is always Founder Black.
  runway: { bg: RUNWAY, fg: BLACK },
};

/** One row of a headline. A row that starts with `~` is set in the serif italic. */
type Row = string;

export interface Creative {
  slug: string;
  /** The line as plain text, for alt text and file lists. */
  line: string;
  ground: Ground;
  /** Rows for the wide billboard. */
  wide: Row[];
  /** Rows for the tall poster. */
  tall: Row[];
}

export const creatives: Creative[] = [
  {
    slug: 'has-it',
    line: 'poob has it for you.',
    ground: 'oat',
    wide: ['poob has it', '~for you.'],
    tall: ['poob', 'has it', '~for you.'],
  },
  {
    slug: 'on-poob',
    line: "It's on poob.",
    ground: 'black',
    wide: ["It's on poob."],
    tall: ["It's", 'on', 'poob.'],
  },
  {
    slug: 'founder-mode',
    line: 'Go Founder Mode.',
    ground: 'runway',
    wide: ['~Go Founder Mode.'],
    tall: ['~Go', '~Founder', '~Mode.'],
  },
  {
    slug: 'ideas',
    line: 'Ideas are cheap. Founders are not.',
    ground: 'oat',
    wide: ['Ideas are cheap.', 'Founders are not.'],
    tall: ['Ideas', 'are cheap.', 'Founders', 'are not.'],
  },
  {
    slug: 'stop-hiring',
    line: 'Stop hiring. poob has it for you.',
    ground: 'black',
    wide: ['Stop hiring.', 'poob has it for you.'],
    tall: ['Stop', 'hiring.', 'poob has it', 'for you.'],
  },
  {
    slug: 'build',
    line: "You can just build things. it's on poob.",
    ground: 'oat',
    wide: ['You can just build things.', "~it's on poob."],
    tall: ['You can', 'just build', 'things.', "~it's on poob."],
  },
];

export const formats = {
  billboard: { width: 2400, height: 700, label: 'Billboard', size: '48 × 14 ft' },
  poster: { width: 1100, height: 1700, label: 'Poster', size: '11 × 17 in' },
} as const;

export type Format = keyof typeof formats;

/* ---------- satori plumbing ---------- */

type Style = Record<string, string | number>;
interface Node {
  type: string;
  props: { style?: Style; children?: Node | string | Array<Node | string>; [key: string]: unknown };
}

function el(type: string, style: Style, children?: Node['props']['children']): Node {
  // Sizes include the padding, as in the site CSS.
  return { type, props: { style: { boxSizing: 'border-box', ...style }, children } };
}

const fontFile = (pkg: string, file: string) =>
  readFile(path.join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files', file));

let fontCache: ReturnType<typeof loadFonts> | undefined;

async function loadFonts() {
  const [sans600, sans700, serif] = await Promise.all([
    fontFile('inter-tight', 'inter-tight-latin-600-normal.woff'),
    fontFile('inter-tight', 'inter-tight-latin-700-normal.woff'),
    fontFile('instrument-serif', 'instrument-serif-latin-400-italic.woff'),
  ]);
  return [
    { name: SANS, data: sans600, weight: 600 as const, style: 'normal' as const },
    { name: SANS, data: sans700, weight: 700 as const, style: 'normal' as const },
    { name: SERIF, data: serif, weight: 400 as const, style: 'italic' as const },
  ];
}

async function toSvg(node: Node, width: number, height: number): Promise<string> {
  fontCache ??= loadFonts();
  return satori(node as unknown as Parameters<typeof satori>[0], {
    width,
    height,
    fonts: await fontCache,
  });
}

/** Makes a PNG from an SVG. `scale` 2 gives twice the pixel size. */
export async function toPng(svg: string, scale = 1): Promise<Uint8Array<ArrayBuffer>> {
  const buffer = await sharp(Buffer.from(svg), { density: 72 * scale })
    .png({ compressionLevel: 9 })
    .toBuffer();
  return new Uint8Array(buffer);
}

/* ---------- parts ---------- */

const isSerif = (row: Row) => row.startsWith('~');
const text = (row: Row) => row.replace(/^~/, '');

/** An estimate of the row width in em. It is used to fit the type to the space. */
const widthInEm = (row: Row) => text(row).length * (isSerif(row) ? 0.4 : 0.46);

function fitSize(rows: Row[], availableWidth: number, max: number): number {
  const widest = Math.max(...rows.map((row) => widthInEm(row) * (isSerif(row) ? 1.1 : 1)));
  return Math.floor(Math.min(max, availableWidth / widest));
}

function headline(rows: Row[], size: number, color: string): Node {
  return el(
    'div',
    { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', color },
    rows.map((row) =>
      isSerif(row)
        ? el(
            'div',
            {
              fontFamily: SERIF,
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: size * 1.1,
              lineHeight: 0.92,
              letterSpacing: size * 1.1 * -0.03,
            },
            text(row),
          )
        : el(
            'div',
            {
              fontFamily: SANS,
              fontWeight: 700,
              fontSize: size,
              lineHeight: 0.98,
              letterSpacing: size * -0.055,
            },
            text(row),
          ),
    ),
  );
}

function wordmark(size: number, color: string, label = 'poob'): Node {
  return el(
    'div',
    {
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1,
      letterSpacing: size * -0.06,
      color,
    },
    label,
  );
}

/** The on switch. It is the poob mark. */
function switchNode(width: number, on = RUNWAY): Node {
  const height = (width * 52) / 92;
  const pad = (width * 5) / 92;
  return el(
    'div',
    {
      display: 'flex',
      justifyContent: 'flex-end',
      width,
      height,
      padding: pad,
      borderRadius: height,
      background: on,
    },
    el('div', { width: height - pad * 2, height: height - pad * 2, borderRadius: height, background: '#FFFFFF' }),
  );
}

function qrNode(url: string, size: number): Node {
  const qr = QRCode.create(url, { errorCorrectionLevel: 'M' });
  const count = qr.modules.size;
  let d = '';
  for (let y = 0; y < count; y++) {
    for (let x = 0; x < count; x++) {
      if (qr.modules.data[y * count + x]) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  const quiet = size * 0.1;
  // The tile is Oat Milk on each ground. It is the quiet zone of the code.
  return el(
    'div',
    { display: 'flex', padding: quiet, borderRadius: size * 0.08, background: OAT },
    {
      type: 'svg',
      props: {
        width: size - quiet * 2,
        height: size - quiet * 2,
        viewBox: `0 0 ${count} ${count}`,
        children: { type: 'path', props: { d, fill: BLACK } },
      },
    },
  );
}

/* ---------- formats ---------- */

export async function billboard(creative: Creative): Promise<string> {
  const { width, height } = formats.billboard;
  const { bg, fg } = grounds[creative.ground];
  const pad = 120;
  const side = 420;
  const size = fitSize(creative.wide, width - pad * 2 - side, creative.wide.length > 1 ? 232 : 320);

  return toSvg(
    el(
      'div',
      {
        display: 'flex',
        width,
        height,
        padding: pad,
        background: bg,
        alignItems: 'center',
        justifyContent: 'space-between',
      },
      [
        headline(creative.wide, size, fg),
        el(
          'div',
          { display: 'flex', height: '100%', alignItems: 'flex-end' },
          wordmark(88, fg, 'poob.sh'),
        ),
      ],
    ),
    width,
    height,
  );
}

export async function poster(creative: Creative, url: string): Promise<string> {
  const { width, height } = formats.poster;
  const { bg, fg } = grounds[creative.ground];
  const pad = 90;
  const size = fitSize(creative.tall, width - pad * 2, 290);

  return toSvg(
    el(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width,
        height,
        padding: pad,
        background: bg,
      },
      [
        headline(creative.tall, size, fg),
        el('div', { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }, [
          wordmark(110, fg, 'poob.sh'),
          qrNode(url, 230),
        ]),
      ],
    ),
    width,
    height,
  );
}

/** The share image, 1200 × 630. */
export async function shareImage(): Promise<string> {
  const width = 1200;
  const height = 630;
  return toSvg(
    el(
      'div',
      {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width,
        height,
        padding: 72,
        background: OAT,
      },
      [
        el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
          wordmark(56, BLACK),
          switchNode(110),
        ]),
        headline(['poob has it', '~for you.'], 178, BLACK),
      ],
    ),
    width,
    height,
  );
}

/** The wordmark as outlines on a clear ground. */
export async function wordmarkSvg(color: string): Promise<string> {
  const size = 400;
  return toSvg(
    el(
      'div',
      { display: 'flex', width: 960, height: 520, alignItems: 'center', justifyContent: 'center' },
      wordmark(size, color),
    ),
    960,
    520,
  );
}

/** The mark: the on switch. `tile` adds a square ground for app icons. */
export function markSvg(tile?: string): string {
  const pill =
    '<rect x="6" y="19" width="52" height="26" rx="13" fill="#FF5A1F"/><circle cx="45" cy="32" r="10" fill="#FFFFFF"/>';
  const ground = tile ? `<rect width="64" height="64" fill="${tile}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">${ground}${pill}</svg>`;
}

/** Makes a square PNG icon from the mark. */
export async function markPng(pixels: number, tile?: string): Promise<Uint8Array<ArrayBuffer>> {
  const buffer = await sharp(Buffer.from(markSvg(tile)), { density: (72 * pixels) / 64 })
    .resize(pixels, pixels)
    .png({ compressionLevel: 9 })
    .toBuffer();
  return new Uint8Array(buffer);
}
