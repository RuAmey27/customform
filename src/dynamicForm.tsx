import * as React from "react";
import {
  Input,
  Dropdown,
  Option,
  Textarea,
  Label
} from "@fluentui/react-components";

import { FormField } from "./formParser";

interface Props {
  config: FormField[];
  values: any;
  onChange: (vals: any) => void;
}

export default function DynamicForm({ config, values, onChange }: Props) {
  const update = (name: string, value: any) => {
    onChange({ ...values, [name]: value });
  };

  return (
    <div>
      {config.map((field) => (
        <div key={field.name} style={{ marginBottom: 16 }}>
          <Label>{field.label}</Label>

          {field.type === "text" && (
            <Input
              value={values[field.name] || ""}
              onChange={(e) => update(field.name, e.target.value)}
            />
          )}

          {field.type === "number" && (
            <Input
              type="number"
              min={field.min}
              max={field.max}
              value={values[field.name] || ""}
              onChange={(e) => update(field.name, e.target.value)}
            />
          )}

          {field.type === "textarea" && (
            <Textarea
              rows={4}
              value={values[field.name] || ""}
              onChange={(e) => update(field.name, e.target.value)}
            />
          )}

          {field.type === "dropdown" && (
            <Dropdown
              onOptionSelect={(e, data) => update(field.name, data.optionValue)}
            >
              {field.options?.map((opt) => (
                <Option key={opt} value={opt}>
                  {opt}
                </Option>
              ))}
            </Dropdown>
          )}
        </div>
      ))}
    </div>
  );
}
