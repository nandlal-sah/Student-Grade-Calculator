function calculateGrade() {
    let total = 0;

    for (let i = 1; i <= 5; i++) {
        let mark = Number(document.getElementById("sub" + i).value);
        total += mark;
    }

    let average = total / 5;
    let grade;

    if (average >= 90) {
        grade = "A+";
    } else if (average >= 80) {
        grade = "A";
    } else if (average >= 70) {
        grade = "B";
    } else if (average >= 60) {
        grade = "C";
    } else if (average >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    let status = average >= 40 ? "PASS" : "FAIL";

    document.getElementById("result").innerHTML =
        "<strong>Total:</strong> " + total + "/500<br>" +
        "<strong>Average:</strong> " + average.toFixed(2) + "%<br>" +
        "<strong>Grade:</strong> " + grade + "<br>" +
        "<strong>Status:</strong> " + status;
}