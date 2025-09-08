import { useState } from "react";
import HienThiGiaTri from "./HienThiGiaTri";
export default function Bai1() {
  const [so, setSo] = useState(0);

  return (
    <div>
      <h2>Bài 1: Ứng dụng Đếm số</h2>
      <HienThiGiaTri giaTri={so} />
      <button onClick={() => setSo(so - 1)}>-</button>
      <button onClick={() => setSo(so + 1)}>+</button>
    </div>
  );
}
