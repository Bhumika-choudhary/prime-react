import { useState } from "react";
import { ColorPicker } from "primereact/colorpicker";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

export default function ColorPickerDemo() {
  const [color, setColor] = useState(null);
   const [colorHEX, setColorHEX] = useState('6466f1');
    const [colorRGB, setColorRGB] = useState({ r: 100, g: 102, b: 241 });
    const [colorHSB, setColorHSB] = useState({ h: 239, s: 59, b: 95 });



  return (
    <>

    {/* basic colorpicker  */}

      <div className="card flex flex-column align-items-center gap-3 p-4">
        <h3>Pick a Color</h3>
        <ColorPicker 
        value={color} 
        onChange={(e) => setColor(e.value)}
         />        
      </div>
     

     {/* format color picker  */}

      <h3>Format</h3>

        <div className="card flex flex-wrap gap-3">
            <div className="flex-1 flex flex-column align-items-center">
                <label htmlFor="cp-hex" className="font-bold block mb-2">
                    HEX
                </label>
                <ColorPicker inputId="cp-hex" format="hex" value={colorHEX} onChange={(e) => setColorHEX(e.value)} className="mb-3" />
                <span>{colorHEX}</span>
            </div>
            <div className="flex-1 flex flex-column align-items-center">
                <label htmlFor="cp-rgb" className="font-bold block mb-2">
                    RGB
                </label>
                <ColorPicker inputId="cp-rgb" format="rgb" value={colorRGB} onChange={(e) => setColorRGB(e.value)} className="mb-3" />
                <span>{JSON.stringify(colorRGB)}</span>
            </div>
            <div className="flex-1 flex flex-column align-items-center">
                <label htmlFor="cp-hsb" className="font-bold block mb-2">
                    HSB
                </label>
                <ColorPicker inputId="cp-hsb" format="hsb" value={colorHSB} onChange={(e) => setColorHSB(e.value)} className="mb-3" />
                <span>{JSON.stringify(colorHSB)}</span>
            </div>
        </div>  

    </>
  );
}
