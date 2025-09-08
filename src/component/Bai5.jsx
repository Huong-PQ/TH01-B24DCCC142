import { useState, useEffect } from "react";
import HienThiThoiGian from "./HienThiThoiGian";

export default function Bai5() {
  const [thoiGian, setThoiGian] = useState("");

  useEffect(() => {
    setInterval(() => {
      setThoiGian(new Date().toLocaleTimeString());
    }, 1000);
  }, []);

  return (
    <div>
      <h2>Bài 5: Đồng hồ</h2>
      <HienThiThoiGian thoiGian={thoiGian} />
    </div>
  );
}
