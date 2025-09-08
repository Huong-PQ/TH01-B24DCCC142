import { useState } from "react";
import BoxMau from "./BoxMau";

export default function Bai3() {
  const [mau, setMau] = useState("red");

  return (
    <>
        <h2>Bài 3: Ứng dụng đổi màu nền</h2>
        <div>
            <button onClick={() => setMau("red")}>red</button>
            <button onClick={() => setMau("green")}>green</button>
            <button onClick={() => setMau("blue")}>blue</button>
            <button onClick={() => setMau("yellow")}>yellow</button>
        <BoxMau mau={mau} />
        </div>
    </>
  );
}
