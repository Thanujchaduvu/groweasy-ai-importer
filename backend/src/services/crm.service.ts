import { parseCSV } from "./csv.service";
import { createBatches } from "../utils/batch";
import { processBatch } from "./ai.service";
import { CRMRecord } from "../types/crm";

export async function processCSV(filePath: string) {
  const rows = await parseCSV(filePath);

  const batches = createBatches(rows, 20);

  const records: CRMRecord[] = [];

  for (const batch of batches) {
    const result = await processBatch(batch);
    records.push(...result);
  }

  return {
    totalRows: rows.length,
    totalImported: records.length,
    totalSkipped: rows.length - records.length,
    records,
  };
}