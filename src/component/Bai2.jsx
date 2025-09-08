import { useState } from "react";
import DanhSachCongViec from "./DanhSachCongViec";

export default function Bai2() {
  const [congViec, setCongViec] = useState("");
  const [danhSach, setDanhSach] = useState([]);

  const themCongViec = () => {
    if (congViec.trim() === "") return;
    setDanhSach([...danhSach, congViec]);
    setCongViec("");
  };

  return (
    <div>
      <h2>Bài 2: Danh sách công việc</h2>
      <input
        value={congViec}
        onChange={(e) => setCongViec(e.target.value)}
        placeholder="Nhập công việc"
      />
      <button onClick={themCongViec}>Thêm</button>
      <ul>
        {danhSach.map((item, i) => (
          <DanhSachCongViec key={i} ten={item} />
        ))}
      </ul>
    </div>
  );
}
