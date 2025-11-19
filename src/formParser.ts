import { XMLParser } from "fast-xml-parser";

export interface FormField {
  type: string;
  name: string;
  label: string;
  min?: number;
  max?: number;
  options?: string[];
}

export default function parseFormXML(xml: string): FormField[] {
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "" });
  const json = parser.parse(xml);
  const fields = json.form.field || [];

  return fields.map((f: any) => ({
    type: f.type,
    name: f.name,
    label: f.label,
    min: f.min ? parseInt(f.min) : undefined,
    max: f.max ? parseInt(f.max) : undefined,
    options: f.option ? f.option.map((o: any) => o.value) : []
  }));
}
