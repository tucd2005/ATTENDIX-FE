export const translateRoles = (role: string) => {
    switch (role) {
        case "student":
            return "Hojc sinh";
        case "teacher":
            return " giang vien";
        case "superAdmin":
            return " quan tri vien";
        default:
            break
    }
};

export const getColorByRole = (role: string) => {
    switch (role) {
        case "student":
            return "cyan";// xanh nhạt
        case "teacher":
            return "blue";// xanh trung
        case " superAdmin":
            return "purple"; // xanh đậm
        default:
            return "#CFD8DC"// xám nhạt cho role chưa xác định
    }
}