import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SUPPORTED_LANGS } from '../src/routeManifest.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const messagesDir = path.join(rootDir, 'messages');
const srcDir = path.join(rootDir, 'src');

const SKIP_SRC_CHECK = process.argv.includes('--json-only');

const TECHNICAL_KEYS = new Set([
  '_meta.locale',
  '_meta.reviewed',
  'common.brandName',
  'common.badgeBg',
  'common.rtlTag',
  'editor.pxUnit',
  'features.apiEmailPh',
  'features.videoEmailPh',
  'pricing.currencyInr',
  'pricing.currencyUsd',
]);

const TECHNICAL_KEY_SUFFIXES = ['.slug', '.href', '.highlight'];

const ALLOWED_SAME_AS_EN = new Set([
  'Tveezal BG',
  'BG',
  'VIP',
  'VIP Basic',
  'VIP Plus',
  'VIP Pro',
  'VIP Pro Studio',
  'Starter',
  'Pro',
  'Business',
  'API Starter',
  'API Growth',
  'API Scale',
  'Free',
  'Telegram',
  'Telegram Bot',
  'Blog',
  'Original',
  'Contact',
  'Menu',
  'Logo',
  'Logos',
  'Amazon',
  'Flipkart',
  'Shopify',
  'Meesho',
  '100% HD',
  'JPG, JPEG, PNG, WEBP',
  'JPG, PNG, WEBP',
  'Amazon • Flipkart • Shopify • Meesho',
  'Amazon • Flipkart • Shopify',
  'Amazon Seller Central',
  '35 × 45 mm',
  '2 × 2 in (51 × 51 mm)',
  '35 × 45 mm / 25 × 35 mm',
  '1:1 (800 × 800 px)',
  'Passport Blue (#0066CC)',
  'Transparent PNG Maker',
  'Tveezal BG REST API',
]);

const COMPACT_SCRIPT_LANGS = new Set(['ja', 'ko', 'zh-CN', 'zh-TW', 'th']);

type LeafEntry = {
  path: string;
  value: unknown;
};

function flattenLeaves(obj: unknown, prefix = ''): LeafEntry[] {
  if (Array.isArray(obj)) {
    const out: LeafEntry[] = [];
    obj.forEach((item, idx) => {
      out.push(...flattenLeaves(item, `${prefix}[${idx}]`));
    });
    return out;
  }
  if (obj !== null && typeof obj === 'object') {
    const out: LeafEntry[] = [];
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      const next = prefix ? `${prefix}.${k}` : k;
      out.push(...flattenLeaves(v, next));
    }
    return out;
  }
  return [{ path: prefix, value: obj }];
}

function extractPlaceholders(text: string): string[] {
  const vars = new Set<string>();
  const icuRegex = /\{([a-zA-Z0-9_]+)\s*,\s*plural\s*,/g;
  let m: RegExpExecArray | null;
  while ((m = icuRegex.exec(text)) !== null) {
    vars.add(m[1]);
  }
  const simpleRegex = /\{([a-zA-Z0-9_]+)\}/g;
  while ((m = simpleRegex.exec(text)) !== null) {
    vars.add(m[1]);
  }
  return Array.from(vars).sort();
}

function isTechnicalKey(keyPath: string): boolean {
  if (TECHNICAL_KEYS.has(keyPath)) return true;
  return TECHNICAL_KEY_SUFFIXES.some((s) => keyPath.endsWith(s));
}

function normalizeForCompare(keyPath: string): string {
  return keyPath.replace(/\[\d+\]/g, '[]');
}

function scanTsxHardcodedStrings(): { file: string; line: number; text: string }[] {
  const violations: { file: string; line: number; text: string }[] = [];
  const tsxFiles: string[] = [];

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.name.endsWith('.tsx')) {
        tsxFiles.push(full);
      }
    }
  }
  walk(srcDir);

  const attrRegex = /\b(?:placeholder|aria-label|alt|title)="([^"{][^"]*)"/g;
  const jsxTextRegex = />\s*([A-Za-z][A-Za-z0-9 ,.!?:;'"()\-/&₹$+%#*]{2,})\s*</g;

  for (const file of tsxFiles) {
    const rel = path.relative(rootDir, file);
    const lines = fs.readFileSync(file, 'utf8').split('\n');
    lines.forEach((rawLine, index) => {
      const line = rawLine.trim();
      if (!line || line.startsWith('//') || line.startsWith('/*') || line.startsWith('*') || line.startsWith('import ')) {
        return;
      }

      let m: RegExpExecArray | null;
      attrRegex.lastIndex = 0;
      while ((m = attrRegex.exec(line)) !== null) {
        const val = m[1].trim();
        if (val && !['Tveezal BG', 'BG', '#0066CC', '#FFFFFF'].includes(val)) {
          violations.push({ file: rel, line: index + 1, text: `attr="${val}"` });
        }
      }

      if (line.includes('<svg') || line.includes('type ') || line.includes('interface ') || line.includes('=>')) {
        return;
      }

      jsxTextRegex.lastIndex = 0;
      while ((m = jsxTextRegex.exec(line)) !== null) {
        const val = m[1].trim();
        if (
          !val ||
          val === 'Tveezal BG' ||
          val === 'BG' ||
          val === 'VIP' ||
          val === '#FFFFFF' ||
          val === '#0066CC' ||
          val === '@EMOTCH' ||
          val === '@TveezalBgBot' ||
          val === 'support@tveezal.com' ||
          val === 'Ctrl+V' ||
          val === 'tveezalbg.vercel.app' ||
          /^[₹$]\d/.test(val)
        ) {
          continue;
        }
        violations.push({ file: rel, line: index + 1, text: `>${val}<` });
      }
    });
  }

  return violations;
}

function run() {
  const enPath = path.join(messagesDir, 'en.json');
  if (!fs.existsSync(enPath)) {
    console.error('FATAL: messages/en.json does not exist.');
    process.exit(1);
  }

  const enJson = JSON.parse(fs.readFileSync(enPath, 'utf8'));
  const enLeaves = flattenLeaves(enJson);
  const enMap = new Map<string, unknown>();
  for (const item of enLeaves) {
    enMap.set(item.path, item.value);
  }

  let hasFailures = false;
  const summaryRows: Array<{
    locale: string;
    totalKeys: number;
    missing: number;
    extra: number;
    empty: number;
    untranslated: number;
    placeholderErrs: number;
    seoErrs: number;
    status: string;
  }> = [];

  for (const locale of SUPPORTED_LANGS) {
    const filePath = path.join(messagesDir, `${locale}.json`);
    if (!fs.existsSync(filePath)) {
      hasFailures = true;
      summaryRows.push({
        locale,
        totalKeys: 0,
        missing: enMap.size,
        extra: 0,
        empty: 0,
        untranslated: 0,
        placeholderErrs: 0,
        seoErrs: 0,
        status: 'MISSING FILE',
      });
      continue;
    }

    const localeJson = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const localeLeaves = flattenLeaves(localeJson);
    const localeMap = new Map<string, unknown>();
    for (const item of localeLeaves) {
      localeMap.set(item.path, item.value);
    }

    const missingKeys: string[] = [];
    const extraKeys: string[] = [];
    const emptyKeys: string[] = [];
    const untranslatedKeys: string[] = [];
    const placeholderErrKeys: string[] = [];
    const seoErrKeys: string[] = [];

    if (localeJson?._meta?.locale !== locale) {
      hasFailures = true;
      seoErrKeys.push(`_meta.locale expected ${locale}, got ${localeJson?._meta?.locale}`);
    }

    for (const [k, enVal] of enMap.entries()) {
      if (!localeMap.has(k)) {
        missingKeys.push(k);
        continue;
      }
      const locVal = localeMap.get(k);

      if (typeof enVal === 'string') {
        if (typeof locVal !== 'string' || locVal.trim().length === 0) {
          emptyKeys.push(k);
          continue;
        }

        const enVars = extractPlaceholders(enVal);
        const locVars = extractPlaceholders(locVal);
        if (JSON.stringify(enVars) !== JSON.stringify(locVars)) {
          placeholderErrKeys.push(`${k} (expected ${enVars.join(',')}, got ${locVars.join(',')})`);
        }

        if (
          locale !== 'en' &&
          !isTechnicalKey(k) &&
          !isTechnicalKey(normalizeForCompare(k)) &&
          locVal.trim() === enVal.trim() &&
          !ALLOWED_SAME_AS_EN.has(enVal.trim())
        ) {
          untranslatedKeys.push(k);
        }

        if (k.startsWith('meta.') && k.endsWith('.title')) {
          if (locVal.length >= 60) {
            seoErrKeys.push(`${k} too long (${locVal.length} chars >= 60)`);
          }
        }
        if (k.startsWith('meta.') && k.endsWith('.metaDescription')) {
          const minLen = COMPACT_SCRIPT_LANGS.has(locale) ? 90 : 140;
          if (locVal.length < minLen || locVal.length > 165) {
            seoErrKeys.push(`${k} length=${locVal.length} (target ${minLen}-160)`);
          }
        }
      }
    }

    for (const k of localeMap.keys()) {
      if (!enMap.has(k)) {
        extraKeys.push(k);
      }
    }

    const errors =
      missingKeys.length +
      extraKeys.length +
      emptyKeys.length +
      untranslatedKeys.length +
      placeholderErrKeys.length +
      seoErrKeys.length;

    if (errors > 0) {
      hasFailures = true;
      console.error(`\n[${locale}] FAILED (${errors} issues):`);
      if (missingKeys.length) console.error('  Missing keys:', missingKeys.slice(0, 10));
      if (extraKeys.length) console.error('  Extra keys:', extraKeys.slice(0, 10));
      if (emptyKeys.length) console.error('  Empty values:', emptyKeys.slice(0, 10));
      if (untranslatedKeys.length) console.error('  Untranslated (equals en):', untranslatedKeys.slice(0, 10));
      if (placeholderErrKeys.length) console.error('  Placeholder mismatch:', placeholderErrKeys.slice(0, 10));
      if (seoErrKeys.length) console.error('  SEO/Meta errors:', seoErrKeys.slice(0, 10));
    }

    summaryRows.push({
      locale,
      totalKeys: localeMap.size,
      missing: missingKeys.length,
      extra: extraKeys.length,
      empty: emptyKeys.length,
      untranslated: untranslatedKeys.length,
      placeholderErrs: placeholderErrKeys.length,
      seoErrs: seoErrKeys.length,
      status: errors === 0 ? 'PASS' : 'FAIL',
    });
  }

  console.log('\n=== Tveezal BG i18n Audit Summary (24 Locales) ===');
  console.table(summaryRows);

  if (!SKIP_SRC_CHECK) {
    const tsxViolations = scanTsxHardcodedStrings();
    if (tsxViolations.length > 0) {
      hasFailures = true;
      console.error(`\nHardcoded UI strings detected in src/**/*.tsx (${tsxViolations.length}):`);
      tsxViolations.slice(0, 25).forEach((v) => {
        console.error(`  ${v.file}:${v.line} -> ${v.text}`);
      });
    } else {
      console.log('TSX Hardcoded UI String Check: PASS (0 violations)');
    }
  }

  if (hasFailures) {
    process.exit(1);
  }
  console.log('All i18n checks PASSED cleanly.');
}

run();
