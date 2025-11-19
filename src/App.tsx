import * as React from "react";
import { Button } from "@fluentui/react-components";
import parseFormXML from "./formParser";
import DynamicForm from "./dynamicForm";

const sampleXML = `
<form>
  <field type="text" name="firstName" label="First Name" />
  <field type="number" name="age" label="Age" min="18" max="65" />
  <field type="dropdown" name="gender" label="Gender">
    <option value="male" />
    <option value="female" />
    <option value="other" />
  </field>
  <field type="textarea" name="bio" label="Biography" />
</form>
`;

export default function App() {
  const [config] = React.useState(() => parseFormXML(sampleXML));
  const [values, setValues] = React.useState<any>({});

  return (
    <div style={{ padding: 20, maxWidth: 500 }}>
      <h2>Dynamic Form</h2>
      <DynamicForm config={config} values={values} onChange={setValues} />
      <br />
      <Button appearance="primary" onClick={() => alert(JSON.stringify(values, null, 2))}>
        Submit
      </Button>
    </div>
  );
}
