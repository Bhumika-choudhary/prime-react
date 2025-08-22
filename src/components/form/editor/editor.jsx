import { Editor } from 'primereact/editor';
import { useState } from 'react';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";
import 'primeicons/primeicons.css';

export default function EditorComponent() {
    const [text, setText] = useState("");


       // ✅ Custom header template
    const header = (
        <div style={{ textAlign: 'center', padding: '4px' }}>
            <strong>My Custom Editor Header</strong>
        </div>
    );

    return (
        <div>

            <h3>Basic</h3>

            <Editor
                value={text} 
                onTextChange={(e) => setText(e.htmlValue)} 
                style={{ height: '320px' }}
            />
              
            <h3>Read only</h3>
            <Editor 
            value="Always bet on Prime!" 
            readOnly style={{ height: '320px' }}
             />

             <h3>Template</h3>
         <Editor 
         value={text}
          onTextChange={(e) => setText(e.htmlValue)} 
          headerTemplate={header} 
          style={{ height: '320px' }} />
         
        </div>
    )
}
