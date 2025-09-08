import Sv from "./Sv";

export default function Bai4() {
  const dsSinhVien = [
    { ten: "Nguyễn Văn A", tuoi: 20, lop: "CNTT1" },
    { ten: "Trần Thị B", tuoi: 21, lop: "CNTT2" },
    { ten: "Lê Văn C", tuoi: 22, lop: "CNTT3" },
  ];

  return (
    <>
      <h2>Bài 4: Danh sách sinh viên</h2>
      <Sv {...dsSinhVien[0]} />
      <Sv {...dsSinhVien[1]} />
      <Sv {...dsSinhVien[2]} />
    </>
  );
}
