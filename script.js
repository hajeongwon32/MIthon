document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("school-form");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // 폼의 기본 제출 동작을 막음

    // 폼에서 모든 입력 값을 가져옴
    const schoolName = document.getElementById("school-name").value.trim();
    const grade = document.getElementById("grade").value;
    const classNumber = document.getElementById("class-number").value.trim();
    const studentNumber = document
      .getElementById("student-number")
      .value.trim();
    const userName = document.getElementById("user-name").value.trim();

    // 간단한 유효성 검사
    if (
      !schoolName ||
      grade === "" ||
      !classNumber ||
      !studentNumber ||
      !userName
    ) {
      alert("모든 항목을 올바르게 입력해주세요.");
      return;
    }

    // 사용자 정보를 하나의 객체로 만듦
    const userData = {
      school: schoolName,
      grade: parseInt(grade),
      class: parseInt(classNumber),
      number: parseInt(studentNumber),
      name: userName,
    };

    // 객체를 JSON 문자열로 변환하여 localStorage에 저장
    localStorage.setItem("currentUser", JSON.stringify(userData));

    // 메인 페이지(main.html)로 이동
    window.location.href = "main.html";
  });
});
