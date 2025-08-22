import { useState } from "react";
import { RadioButton } from "primereact/radiobutton";

export default function GroupDemo() {
    // 🍕 For Pizza Ingredients
    const [ingredient, setIngredient] = useState("");

    // 📂 For Categories
    const categories = [
        { name: "Accounting", key: "A" },
        { name: "Marketing", key: "M" },
        { name: "Production", key: "P" },
        { name: "Research", key: "R" },
    ];
    const [selectedCategory, setSelectedCategory] = useState(categories[1]); // default: Marketing

    return (
        <div className="card flex flex-column gap-5 justify-content-center">

            {/*  Pizza Ingredients Group */}
            <div>
                <h3>Pizza Ingredients</h3>
                <div className="flex flex-wrap gap-3">
                    <div className="flex align-items-center">
                        <RadioButton
                            inputId="ingredient1"
                            name="pizza"
                            value="Cheese"
                            onChange={(e) => setIngredient(e.value)}
                            checked={ingredient === "Cheese"}
                        />
                        <label htmlFor="ingredient1" className="ml-2">
                            Cheese
                        </label>
                    </div>
                    <div className="flex align-items-center">
                        <RadioButton
                            inputId="ingredient2"
                            name="pizza"
                            value="Mushroom"
                            onChange={(e) => setIngredient(e.value)}
                            checked={ingredient === "Mushroom"}
                        />
                        <label htmlFor="ingredient2" className="ml-2">
                            Mushroom
                        </label>
                    </div>
                    <div className="flex align-items-center">
                        <RadioButton
                            inputId="ingredient3"
                            name="pizza"
                            value="Pepper"
                            onChange={(e) => setIngredient(e.value)}
                            checked={ingredient === "Pepper"}
                        />
                        <label htmlFor="ingredient3" className="ml-2">
                            Pepper
                        </label>
                    </div>
                    <div className="flex align-items-center">
                        <RadioButton
                            inputId="ingredient4"
                            name="pizza"
                            value="Onion"
                            onChange={(e) => setIngredient(e.value)}
                            checked={ingredient === "Onion"}
                        />
                        <label htmlFor="ingredient4" className="ml-2">
                            Onion
                        </label>
                    </div>
                </div>
                <p className="mt-3">Selected Ingredient: <b>{ingredient || "None"}</b></p>
            </div>




            {/* 📂 Categories Group */}
            <div>
                <h3>Categories</h3>
                <div className="flex flex-column gap-3">
                    {categories.map((category) => (
                        <div
                            key={category.key}
                            className="flex align-items-center"
                        >
                            <RadioButton
                                inputId={category.key}
                                name="category"
                                value={category}
                                onChange={(e) => setSelectedCategory(e.value)}
                                checked={selectedCategory.key === category.key}
                            />
                            <label htmlFor={category.key} className="ml-2">
                                {category.name}
                            </label>
                        </div>
                    ))}
                </div>
                <p className="mt-3">
                    Selected Category: <b>{selectedCategory.name}</b>
                </p>
            </div>
        </div>
    );
}
