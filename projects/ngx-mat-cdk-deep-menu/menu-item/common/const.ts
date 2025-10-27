export interface Menu {
  label: string;
  children?: Menu[];
  urlFragment?: string;
}
