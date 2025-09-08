import { useState } from "react";
import "../App.css"
export default function Sv({ ten, tuoi, lop }) {
  const [hienChiTiet, setHienChiTiet] = useState(false);

  return (
    <div class="border"> 
      <h3>{ten}</h3>
      <button onClick={() => setHienChiTiet(!hienChiTiet)}>
        {hienChiTiet ? "Ẩn chi tiết" : "Xem chi tiết"}
      </button>

      {hienChiTiet && (
        <div>
          <p>Tuổi: {tuoi} - Lớp: {lop}</p>
          
        </div>
      )}
    </div>
  );
}
