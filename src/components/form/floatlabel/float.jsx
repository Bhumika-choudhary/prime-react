import { useState } from 'react';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";
import 'primeicons/primeicons.css';
import { FloatLabel } from 'primereact/floatlabel';
import { InputText } from "primereact/inputtext";

export default function FloatLabelComponent() {
    const [value, setValue] = useState('');

    return (
        <div className="card flex justify-content-center">
            <FloatLabel>
                <InputText 
                    id="username" 
                    value={value} 
                    onChange={(e) => setValue(e.target.value)} 
                />
                <label htmlFor="username">Username</label>
            </FloatLabel>
            
        </div>
    );
}
