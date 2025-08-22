import { useState } from "react";
import { Rating } from "primereact/rating";

export default function BasicDemo() {
  const [value, setValue] = useState(null);

  //   for without cancel
  const [value1, setValue1] = useState(null);

  //   for Template
  const [value2, setValue2] = useState(null);

  return (
    <div className="card flex justify-content-center">
      <h3>Basic</h3>
      <Rating value={value} onChange={(e) => setValue(e.value)} /> <br />
      {/* without cancelling  */}
      <h3>Without cancelling</h3>
      <Rating
        value={value1}
        onChange={(e) => setValue1(e.value)}
        cancel={false}
      />
      {/* template  */}
      <h3>Tamplate</h3>
      <Rating
        value={value2}
        onChange={(e) => setValue2(e.value)}
        cancelIcon={
          <img
            src="src/components/images/274c.png"
            alt="custom-cancel-image"
            width="25px"
            height="25px"
          />
        }
        onIcon={
          <img
            src="src/components/images/img1.webp"
            alt="custom-image-active"
            width="35px"
            height="35px"
          />
        }
        offIcon={
          <img
            src="src/components/images/images2.png"
            alt="custom-image"
            width="35px"
            height="35px"
          />
        }
      />
    </div>
  );
}
