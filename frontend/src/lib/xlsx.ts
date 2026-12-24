/**
 * Minimal .xlsx reader for imports: an .xlsx file is a ZIP archive of XML files.
 * Unzips with the browser's DecompressionStream (no library) and reads cell texts.
 * Nothing leaves the device: the file is read in the browser, only the result is sent.
 */

export interface Sheet {
  name: string;
  rows: string[][];
}

const decoder = new TextDecoder("utf-8");
/** A plan workbook is small; anything far bigger is not one */
const MAX_UNPACKED = 20 * 1024 * 1024;

async function inflateRaw(bytes: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([bytes as BlobPart]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/** Reads all files of a ZIP archive via its central directory */
async function unzip(buffer: ArrayBuffer): Promise<Map<string, Uint8Array>> {
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  let eocd = -1;
  for (let i = buffer.byteLength - 22; i >= Math.max(0, buffer.byteLength - 65557); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error("not_xlsx");
  const count = view.getUint16(eocd + 10, true);
  let offset = view.getUint32(eocd + 16, true);
  const files = new Map<string, Uint8Array>();
  let total = 0;
  for (let n = 0; n < count; n++) {
    if (offset + 46 > buffer.byteLength || view.getUint32(offset, true) !== 0x02014b50) throw new Error("not_xlsx");
    const method = view.getUint16(offset + 10, true);
    const compressedSize = view.getUint32(offset + 20, true);
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const commentLength = view.getUint16(offset + 32, true);
    const localOffset = view.getUint32(offset + 42, true);
    const name = decoder.decode(bytes.subarray(offset + 46, offset + 46 + nameLength));
    offset += 46 + nameLength + extraLength + commentLength;
    // Only the XML parts are needed (no pictures)
    if (!name.endsWith(".xml") && !name.endsWith(".rels")) continue;
    const localNameLength = view.getUint16(localOffset + 26, true);
    const localExtraLength = view.getUint16(localOffset + 28, true);
    const start = localOffset + 30 + localNameLength + localExtraLength;
    const data = bytes.subarray(start, start + compressedSize);
    const file = method === 0 ? data : method === 8 ? await inflateRaw(data) : null;
    if (!file) continue;
    total += file.byteLength;
    if (total > MAX_UNPACKED) throw new Error("not_xlsx");
    files.set(name, file);
  }
  return files;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const unescapeXml = (s: string): string =>
  s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, code: string) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n <= 0x10ffff ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[code] ?? m;
  });

/** All <t> texts inside a fragment (rich text runs are joined) */
const textOf = (xml: string): string => [...xml.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map((m) => unescapeXml(m[1])).join("");

/** "C12" → column index 2 */
function columnIndex(ref: string): number {
  let n = 0;
  for (const ch of ref.match(/^[A-Z]+/)![0]) n = n * 26 + (ch.charCodeAt(0) - 64);
  return n - 1;
}

export async function readXlsx(buffer: ArrayBuffer): Promise<Sheet[]> {
  const files = await unzip(buffer);
  const read = (path: string): string | null => (files.has(path) ? decoder.decode(files.get(path)) : null);

  const shared = [...(read("xl/sharedStrings.xml") ?? "").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => textOf(m[1]));
  const workbook = read("xl/workbook.xml");
  const rels = read("xl/_rels/workbook.xml.rels") ?? "";
  if (!workbook) throw new Error("not_xlsx");

  const targets = new Map(
    [...rels.matchAll(/<Relationship\b[^>]*>/g)].map(([tag]) => [tag.match(/Id="([^"]+)"/)?.[1], tag.match(/Target="([^"]+)"/)?.[1]])
  );

  const sheets: Sheet[] = [];
  for (const [tag] of workbook.matchAll(/<sheet\b[^>]*>/g)) {
    const name = unescapeXml(tag.match(/name="([^"]*)"/)?.[1] ?? "");
    const target = targets.get(tag.match(/r:id="([^"]+)"/)?.[1]);
    if (!target) continue;
    const xml = read(target.startsWith("/") ? target.slice(1) : `xl/${target}`);
    if (!xml) continue;

    const rows: string[][] = [];
    for (const [, attrs, body] of xml.matchAll(/<row\b([^>]*)>([\s\S]*?)<\/row>/g)) {
      const rowIndex = Number(attrs.match(/r="(\d+)"/)?.[1]) - 1;
      if (!(rowIndex >= 0 && rowIndex < 5000)) continue;
      const cells: string[] = [];
      for (const [, cellAttrs, cellBody = ""] of body.matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const ref = cellAttrs.match(/r="([A-Z]+\d+)"/)?.[1];
        if (!ref) continue;
        const column = columnIndex(ref);
        if (column > 100) continue;
        const type = cellAttrs.match(/t="(\w+)"/)?.[1];
        const value = cellBody.match(/<v>([\s\S]*?)<\/v>/)?.[1];
        let text = "";
        if (type === "s") text = shared[Number(value)] ?? "";
        else if (type === "inlineStr") text = textOf(cellBody);
        else if (value !== undefined) text = unescapeXml(value);
        cells[column] = text;
      }
      rows[rowIndex] = Array.from(cells, (c) => c ?? "");
    }
    sheets.push({ name, rows: Array.from(rows, (r) => r ?? []) });
  }
  return sheets;
}
