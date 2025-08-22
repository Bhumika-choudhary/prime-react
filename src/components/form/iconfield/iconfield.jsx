import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { InputText } from "primereact/inputtext";

export default function BasicDemo() {
  return (
    <>
      <div className="flex flex-col gap-4 p-4 max-w-sm">
        <IconField iconPosition="left">
          <InputIcon className="pi pi-search"> </InputIcon>
          <InputText placeholder="Search" />
        </IconField>

        <IconField iconPosition="left">
          <InputIcon className="pi pi-spin pi-spinner"> </InputIcon>
          <InputText placeholder="Loading.." />
        </IconField>
      </div>
    </>
  );
}
