document.addEventListener("DOMContentLoaded", () => {
  // 1. localStorage에서 저장된 사용자 정보를 불러옵니다.
  const userDataJSON = localStorage.getItem("currentUser");

  // 정보가 없으면 로그인 페이지로 돌려보냅니다.
  if (!userDataJSON) {
    alert("로그인 정보가 없습니다. 다시 로그인 해주세요.");
    window.location.href = "index.html";
    return;
  }

  // JSON 문자열을 다시 객체로 변환합니다.
  const userData = JSON.parse(userDataJSON);

  // 객체에서 각 데이터를 추출합니다. (class는 예약어이므로 classNum으로 받음)
  const { school, grade, class: classNum, number: studentNum, name } = userData;

  // 표시할 문자열을 조합합니다.
  const fullSchoolInfo = `${school} ${grade}학년 ${classNum}반`;

  // 2. HTML 요소에 데이터를 삽입합니다.

  // a) 환영 메시지
  const welcomeElement = document.getElementById("welcome-message");
  welcomeElement.innerHTML = `환영합니다! <span class="user-name">${fullSchoolInfo} ${name}님</span>`;

  // b) 프로필 카드
  document.getElementById("profile-name").textContent = name;
  document.getElementById("profile-school-info").textContent = fullSchoolInfo;

  // c) 학급 인원 명단 (동적 생성)
  const rosterList = document.getElementById("class-roster");
  rosterList.innerHTML = ""; // 기존 목록 비우기

  // 현재 사용자 항목 (활성화된 상태로)
  const userRosterItem = document.createElement("li");
  userRosterItem.className = "active";
  // 번호를 2자리로 (예: 1반 1번 -> 1101)
  const userRosterCode = `${grade}${classNum}${String(studentNum).padStart(
    2,
    "0"
  )}`;
  userRosterItem.textContent = `${userRosterCode} ${name}`;
  rosterList.appendChild(userRosterItem);

  // 가짜 학급 인원 데이터 (7명까지)
  const dummyNames = [
    "김미림",
    "윤미림",
    "박미림",
    "송미림",
    "장미림",
    "최미림",
  ];
  let rosterCount = 0;

  for (let i = 1; i <= 7; i++) {
    if (i === studentNum) continue; // 본인은 이미 추가했으므로 건너뜀

    if (rosterCount < 6) {
      const dummyItem = document.createElement("li");
      const rosterNumber = String(i).padStart(2, "0");
      const dummyName = dummyNames[rosterCount] || `미림${i}`;

      dummyItem.textContent = `${grade}${classNum}${rosterNumber} ${dummyName}`;
      rosterList.appendChild(dummyItem);
      rosterCount++;
    }
  }

  // 3. (보너스) 추천/비추천 버튼 기능
  const actionButtons = document.querySelectorAll(".action-btn");
  actionButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.target.classList.toggle("active");
      // 여기에 실제 추천/비추천 로직을 추가할 수 있습니다.
    });
  });
});
