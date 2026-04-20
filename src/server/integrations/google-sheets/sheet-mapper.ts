import { z } from "zod";

import type { SheetRow } from "@/server/integrations/google-sheets/client";

export class SheetMapper<T> {
  constructor(private readonly schema: z.ZodType<T>) {}

  fromRows(rows: SheetRow[]): T[] {
    return rows.map((row) => this.schema.parse(row));
  }

  toRow(value: T): SheetRow {
    return this.schema.parse(value) as unknown as SheetRow;
  }
}
