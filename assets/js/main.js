function hienThongBao() {
        alert("Chào mừng bạn đến với website tư vấn pháp luật!");
    }

function thayDoiNoiDung() {
    document.getElementById("thong-bao-js").textContent =
        "Website chia sẻ kiến thức pháp luật về hôn nhân, đất đai, dân sự và thừa kế.";
}


async function kiemTraBieuMau(event) {
    event.preventDefault();

    const form = document.getElementById("form-tu-van");
    const soDienThoai = document
        .getElementById("so-dien-thoai")
        .value.trim();

    const thongBao = document.getElementById("thong-bao-form");
    const mauSoDienThoai = /^0[0-9]{9}$/;

    function hienThiThongBao(noiDung, thanhCong) {
        thongBao.textContent = noiDung;
        thongBao.style.backgroundColor = thanhCong
            ? "#d1e7dd"
            : "#f8d7da";
        thongBao.style.color = thanhCong
            ? "#0f5132"
            : "#842029";
        thongBao.style.padding = "15px";
        thongBao.style.borderRadius = "8px";
    }

    // Kiểm tra số điện thoại
    if (!mauSoDienThoai.test(soDienThoai)) {
        hienThiThongBao(
            "Số điện thoại không hợp lệ. Vui lòng nhập đúng 10 chữ số.",
            false
        );
        return false;
    }

    // Kiểm tra các trường bắt buộc
    if (!form.checkValidity()) {
        form.reportValidity();
        return false;
    }

    const nutGui = form.querySelector('[type="submit"]');

    if (nutGui) nutGui.disabled = true;

    hienThiThongBao("Đang gửi yêu cầu, vui lòng chờ...", true);

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Formspree không chấp nhận yêu cầu.");
        }

        hienThiThongBao(
            "Gửi yêu cầu thành công! Chúng tôi đã nhận được thông tin.",
            true
        );

        form.reset();

    } catch (error) {
        console.error("Lỗi gửi biểu mẫu:", error);

        hienThiThongBao(
            "Không gửi được yêu cầu. Vui lòng thử lại sau.",
            false
        );
    } finally {
        if (nutGui) nutGui.disabled = false;
    }

    return false;
}

function lamMoiBieuMau() {
    // Xóa toàn bộ dữ liệu đã nhập
    document.getElementById("form-tu-van").reset();

    // Xóa thông báo cũ
    let thongBao = document.getElementById("thong-bao-form");

    thongBao.textContent = "";
    thongBao.style.padding = "0";
}

function boDauTiengViet(chuoi) {
    return chuoi
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d");
}


let linhVucDangChon = "tat-ca";

function locTheoLinhVuc(linhVuc) {
    linhVucDangChon = linhVuc;

    let cacNut = document.querySelectorAll(
        ".bo-loc-linh-vuc button"
    );

    cacNut.forEach(function(nut) {
        nut.classList.remove("dang-chon");
    });

    let nutDuocChon = Array.from(cacNut).find(function(nut) {
        return nut.getAttribute("onclick") ===
            "locTheoLinhVuc('" + linhVuc + "')";
    });

    if (nutDuocChon) {
        nutDuocChon.classList.add("dang-chon");
    }

    timKiemBaiViet();
}

function timKiemBaiViet() {sessionStorage.setItem(
    "tu-khoa-tim-kiem",
    document.getElementById("o-tim-kiem").value
);

sessionStorage.setItem(
    "linh-vuc-da-chon",
    linhVucDangChon
);
    let tuKhoa = document.getElementById("o-tim-kiem").value.trim();

    tuKhoa = boDauTiengViet(tuKhoa);

    let danhSach = document.querySelectorAll(
        ".danh-sach-bai-viet .bai-viet"
    );

    let soBaiTimThay = 0;

    danhSach.forEach(function(baiViet) {
        let noiDung = boDauTiengViet(baiViet.textContent);

        let linhVuc = baiViet.getAttribute("data-linh-vuc");

        let dungTuKhoa = noiDung.includes(tuKhoa);

        let dungLinhVuc =
            linhVucDangChon === "tat-ca" ||
            linhVuc === linhVucDangChon;

        if (dungTuKhoa && dungLinhVuc) {
            baiViet.style.display = "";
            soBaiTimThay++;
        } else {
            baiViet.style.display = "none";
        }
    });
    let thongBao = document.getElementById("so-bai-tim-thay");

if (thongBao) {
    thongBao.textContent = "Tìm thấy " + soBaiTimThay + " bài viết";
}

    let ketQua = document.getElementById("ket-qua-tim-kiem");


if (ketQua) {
    if (soBaiTimThay === 0) {
        ketQua.textContent = "Không tìm thấy bài viết phù hợp.";
    } else {
        ketQua.textContent = "Tìm thấy " + soBaiTimThay + " bài viết.";
    }
}

}

function xoaTimKiem() {
    document.getElementById("o-tim-kiem").value = "";

    locTheoLinhVuc("tat-ca");
}

function khoiPhucTimKiem() {
    let tuKhoaDaLuu = sessionStorage.getItem(
        "tu-khoa-tim-kiem"
    );

    let linhVucDaLuu = sessionStorage.getItem(
        "linh-vuc-da-chon"
    );

    if (tuKhoaDaLuu !== null) {
        document.getElementById("o-tim-kiem").value =
            tuKhoaDaLuu;
    }

    if (linhVucDaLuu !== null) {
        locTheoLinhVuc(linhVucDaLuu);
    } else {
        timKiemBaiViet();
    }
}

window.addEventListener("DOMContentLoaded", khoiPhucTimKiem);

function batTatMenu() {
    let menu = document.getElementById("menu-chinh");
    let nut = document.getElementById("nut-menu");

    let dangMo = menu.classList.toggle("menu-mo");

    nut.setAttribute("aria-expanded", dangMo);

    if (dangMo) {
        nut.textContent = "ĐÓNG MENU";
        nut.setAttribute("aria-label", "Đóng menu điều hướng");
    } else {
        nut.textContent = "MENU";
        nut.setAttribute("aria-label", "Mở menu điều hướng");
    }
}


function kiemTraViTriCuon() {
    let nut = document.getElementById("nut-len-dau-trang");

    if (window.scrollY > 300) {
        nut.classList.add("hien-nut");
    } else {
        nut.classList.remove("hien-nut");
    }
}

function lenDauTrang() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

window.addEventListener("scroll", kiemTraViTriCuon);

window.addEventListener(
    "DOMContentLoaded",
    kiemTraViTriCuon
);
// BAI 72 - XAC DINH MENU DANG DUOC CHON
function capNhatMenuDangChon() {
    const links = document.querySelectorAll("#menu-chinh a");

    const hienTai = new URL(window.location.href);

    const chuanHoa = path => path.replace(/\/index\.html$/, "/");

    const duongDan = chuanHoa(hienTai.pathname);

    const viTri = hienTai.hash ||
        (duongDan.endsWith("/") ? "#trang-chu" : "");

    links.forEach(link => {
        const dich = new URL(link.href);

        const dangChon =
            dich.origin === hienTai.origin &&
            chuanHoa(dich.pathname) === duongDan &&
            dich.hash === viTri;

        link.classList.toggle("active", dangChon);

        if (dangChon) {
            link.setAttribute("aria-current",
                dich.hash ? "location" : "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("DOMContentLoaded", capNhatMenuDangChon);
window.addEventListener("hashchange", capNhatMenuDangChon);

// BAI 72 - TU DONG DONG MENU TREN DIEN THOAI
document.addEventListener("DOMContentLoaded", function () {
    const menu = document.getElementById("menu-chinh");
    const nut = document.getElementById("nut-menu");

    if (!menu || !nut) return;

    menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (
                menu.classList.contains("menu-mo") &&
                getComputedStyle(nut).display !== "none"
            ) {
                batTatMenu();
            }
        });
    });
});
