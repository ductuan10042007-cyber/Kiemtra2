let name = "Quý,Nam,Lan,Hùng,Nam";

let students = name.split(", ");
console.log(students);
students.reverse();
console.log(students);
if (students.includes("Lan")) {
    console.log("Lan tồn tại trong mảng");
} else {
    console.log("Lan không tồn tại trong mảng");
}
let index = students.indexOf("Nam");
console.log("Vị trí đầu tiên của Nam là:", index);

