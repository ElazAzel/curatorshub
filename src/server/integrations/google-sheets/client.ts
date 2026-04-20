export type SheetRow = Record<string, string | number | boolean | null>;

export type SheetClientConfig = {
  spreadsheetId: string;
  clientEmail: string;
  privateKey: string;
};

export class GoogleSheetsClient {
  constructor(private readonly config: SheetClientConfig) {}

  async readTab(_tabName: string): Promise<SheetRow[]> {
    void this.config;
    throw new Error("Google Sheets adapter is not configured in the mock MVP.");
  }

  async appendRow(_tabName: string, _row: SheetRow): Promise<void> {
    void this.config;
    throw new Error("Google Sheets adapter is not configured in the mock MVP.");
  }

  async updateRow(_tabName: string, _rowId: string, _row: SheetRow): Promise<void> {
    void this.config;
    throw new Error("Google Sheets adapter is not configured in the mock MVP.");
  }
}
