const btn = document.getElementById("btnTinh");

btn.addEventListener("click", function () {
    let canNangInput = document.getElementById("canNang").value.trim();
    let chieuCaoInput = document.getElementById("chieuCao").value.trim();
    let result = document.getElementById("result");

    if (!canNangInput || !chieuCaoInput) {
        result.innerHTML = "Vui lòng nhập đủ cân nặng và chiều cao";
        return;
    }

    let canNang = Number.parseFloat(canNangInput.replace(",", "."));
    let chieuCao = Number.parseFloat(chieuCaoInput.replace(",", "."));

    if (isNaN(canNang) || isNaN(chieuCao) || canNang <= 0 || chieuCao <= 0) {
        result.innerHTML = "Vui lòng nhập số hợp lệ!";
        return;
    }

    // nếu người dùng nhập chiều cao tính bằng cm, chuyển sang m
    if (chieuCao > 3) {
        chieuCao = chieuCao / 100;
    }

    let bmi = canNang / (chieuCao * chieuCao);
    let phanLoai = "";

    if (bmi < 18.5) {
        phanLoai = "Thiếu cân";
    } else if (bmi < 24.9) {
        phanLoai = "Bình thường";
    } else if (bmi < 29.9) {
        phanLoai = "Thừa cân";
    } else {
        phanLoai = "Béo phì";
    }

    result.innerHTML = `BMI: ${bmi.toFixed(2)} - ${phanLoai}`;
});