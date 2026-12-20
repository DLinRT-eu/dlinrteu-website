import { createReadStream } from 'node:fs';
import { createGunzip } from 'node:zlib';
import { createInterface } from 'node:readline';
import type { DatalakeUdiRecord } from '../src/utils/eudamedMatch';

export const EUDAMED_BULK_URL = 'https://api.datalake.sante.service.ec.europa.eu/eudamed-udi-full/?api-version=v1.0&format=json';

/** Stream the complete gzip snapshot; retain only trusted manufacturer/Basic UDI records. */
export async function readEudamedBulk(file: string, srns: Set<string>, basicUdis: Set<string>): Promise<{ scanned: number; records: DatalakeUdiRecord[] }> {
  const input = createReadStream(file);
  const gzip = createGunzip();
  input.on('error', error => gzip.destroy(error));
  const lines = createInterface({ input: input.pipe(gzip), crlfDelay: Infinity });
  const records: DatalakeUdiRecord[] = [];
  let scanned = 0;
  for await (const line of lines) {
    if (!line.trim()) continue;
    const record = JSON.parse(line) as DatalakeUdiRecord;
    scanned++;
    if (srns.has(record.MF_SRN ?? '') || basicUdis.has(record.BASIC_UDI ?? '')) records.push(record);
  }
  if (!scanned) throw new Error('Empty EUDAMED device snapshot');
  return { scanned, records };
}
