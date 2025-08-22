import { Checkbox } from "primereact/checkbox";
import { useState } from "react";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

export default function CheckboxDemo() {
  const [checked, setChecked] = useState(false);
  const [ingredients, setIngredients] = useState([]);

  const onIngredientsChange = (e) => {
    let selectedIngredients = [...ingredients];

    if (e.checked) {
      selectedIngredients.push(e.value);
    } else {
      selectedIngredients = selectedIngredients.filter(
        (val) => val !== e.value
      );
    }

    setIngredients(selectedIngredients);
  };

  return (
    <>
      <h3>Basic</h3>
      <div className="card flex align-items-center gap-2">
        <Checkbox
          inputId="binary"
          onChange={(e) => setChecked(e.checked)}
          checked={checked}
        />
      </div>

      <h3>Multiple checkboxes</h3>

      <div>
        <div className="flex align-items-center">
          <Checkbox
            inputId="ingredient1"
            name="pizza"
            value="Cheese"
            onChange={onIngredientsChange}
            checked={ingredients.includes("Cheese")}
          />
          <label htmlFor="ingredient1" className="ml-2">
            Cheese
          </label>
        </div>
        <div className="flex align-items-center">
          <Checkbox
            inputId="ingredient2"
            name="pizza"
            value="Mushroom"
            onChange={onIngredientsChange}
            checked={ingredients.includes("Mushroom")}
          />
          <label htmlFor="ingredient2" className="ml-2">
            Mushroom
          </label>
        </div>
        <div className="flex align-items-center">
          <Checkbox
            inputId="ingredient3"
            name="pizza"
            value="Pepper"
            onChange={onIngredientsChange}
            checked={ingredients.includes("Pepper")}
          />
          <label htmlFor="ingredient3" className="ml-2">
            Pepper
          </label>
        </div>
        <div className="flex align-items-center">
          <Checkbox
            inputId="ingredient4"
            name="pizza"
            value="Onion"
            onChange={onIngredientsChange}
            checked={ingredients.includes("Onion")}
          />
          <label htmlFor="ingredient4" className="ml-2">
            Onion
          </label>
        </div>
      </div>
    </>
  );
}
