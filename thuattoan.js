// thuattoan.js

function ketQuaTX(tong) {
  return tong >= 11 ? "Tài" : "Xỉu";
}

export function duDoanTheoLichSu(lichSu) {
  if (!lichSu || lichSu.length < 3) {
    return { duDoan: "Chưa đủ dữ liệu", doTinCay: "0%" };
  }

  const tx = lichSu.map(x => (x.Tong >= 11 ? "T" : "X"));
  const n = tx.length;

  // 1️⃣ Cầu bệt
  const cauBet = (() => {
    let dem = 1, cuoi = tx[n - 1];
    for (let i = n - 2; i >= 0; i--) {
      if (tx[i] === tx[i + 1]) dem++;
      else break;
    }
    return { dem, cuoi };
  })();

  if (cauBet.dem >= 5) {
    const duDoan = cauBet.cuoi === "T" ? "Tài" : "Xỉu";
    return { duDoan, doTinCay: "90%" };
  }

  // 2️⃣ Cầu xen kẽ
  if (n >= 6) {
    let ok = true;
    for (let i = n - 6; i < n - 1; i++) {
      if (tx[i] === tx[i + 1]) ok = false;
    }
    if (ok) {
      const next = tx[n - 1] === "T" ? "Xỉu" : "Tài";
      return { duDoan: next, doTinCay: "80%" };
    }
  }

  // 3️⃣ Chu kỳ lặp
  for (let len = 2; len <= 4; len++) {
    if (n >= len * 2) {
      const a = tx.slice(n - len * 2, n - len);
      const b = tx.slice(n - len, n);
      if (a.join("") === b.join("")) {
        const duDoan = b[0] === "T" ? "Tài" : "Xỉu";
        return { duDoan, doTinCay: "85%" };
      }
    }
  }

  // 4️⃣ Thống kê tổng quát
  const demT = tx.filter(x => x === "T").length;
  const demX = tx.filter(x => x === "X").length;
  const duDoan = demT > demX ? "Xỉu" : "Tài";
  const doTinCay = ((Math.max(demT, demX) / n) * 100).toFixed(1) + "%";

  return { duDoan, doTinCay };
}
