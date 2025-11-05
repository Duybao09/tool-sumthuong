import express from "express";
import axios from "axios";
import { duDoanTheoLichSu } from "./thuattoan.js";

const app = express();
const PORT = process.env.PORT || 10000;

let ketQuaMoiNhat = null;

async function layLichSu() {
  try {
    const res = await axios.get("https://taixiu.gsum01.com/api/luckydice/GetSoiCau");
    if (res.data && Array.isArray(res.data) && res.data.length > 0) {
      const data = res.data;
      const phien = data[0].Phien;
      const tong = data[0].Tong;
      const ketQua = tong >= 11 ? "Tài" : "Xỉu";

      const { duDoan, doTinCay } = duDoanTheoLichSu(data);

      ketQuaMoiNhat = {
        id: "duybao0921",
        Phien: phien,
        phien_hien_tai: phien + 1,
        Xuc_xac_1: data[0].XucXac1,
        Xuc_xac_2: data[0].XucXac2,
        Xuc_xac_3: data[0].XucXac3,
        Tong: tong,
        Ket_qua: ketQua,
        Du_doan: duDoan,
        Do_tin_cay: doTinCay,
        Giai_thich: "MUA TOOL DỰ ĐOÁN TX IB tele:duybao0921"
      };
    }
  } catch (err) {
    console.error("❌ Lỗi khi lấy dữ liệu:", err.message);
  }
}

app.get("/api/du-doan", (req, res) => {
  if (!ketQuaMoiNhat) {
    return res.json({ message: "Chưa có dữ liệu dự đoán." });
  }
  res.json(ketQuaMoiNhat);
});

setInterval(layLichSu, 10000);
layLichSu();

app.listen(PORT, () => console.log(`✅ Server đang chạy tại cổng ${PORT}`));