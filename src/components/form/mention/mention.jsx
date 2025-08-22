import { useState, useEffect } from "react";
import { Mention } from "primereact/mention";
import { CustomerService } from "./customerservice"; // adjust path if needed

export default function BasicDemo() {
    const [value, setValue] = useState("");
    const [customers, setCustomers] = useState([]);
    const [suggestions, setSuggestions] = useState([]);

    useEffect(() => {
        CustomerService.getCustomersSmall().then((data) => {
            data.forEach(
                (d) =>
                    (d["nickname"] =
                        `${d.name.replace(/\s+/g, "").toLowerCase()}_${d.id}`)
            );
            setCustomers(data);
        });
    }, []);

    const onSearch = (event) => {
        setTimeout(() => {
            const query = event.query;
            let filteredSuggestions;

            if (!query.trim().length) {
                filteredSuggestions = [...customers];
            } else {
                filteredSuggestions = customers.filter((customer) =>
                    customer.nickname
                        .toLowerCase()
                        .startsWith(query.toLowerCase())
                );
            }

            setSuggestions(filteredSuggestions);
        }, 250);
    };

    const itemTemplate = (suggestion) => {
        const src =
            "https://primefaces.org/cdn/primereact/images/avatar/" +
            suggestion.representative.image;

        return (
            <div className="flex align-items-center">
                <img alt={suggestion.name} src={src} width="32" />
                <span className="flex flex-column ml-2">
                    {suggestion.name}
                    <small
                        style={{
                            fontSize: ".75rem",
                            color: "var(--text-color-secondary)",
                        }}
                    >
                        @{suggestion.nickname}
                    </small>
                </span>
            </div>
        );
    };

    return (
        <div className="card flex justify-content-center">
            <Mention
                value={value}
                onChange={(e) => setValue(e.target.value)}
                suggestions={suggestions}
                onSearch={onSearch}
                field="nickname"
                placeholder="Enter @ to mention people"
                rows={5}
                cols={40}
                itemTemplate={itemTemplate}
            />
        </div>
    );
}
