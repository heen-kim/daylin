document.addEventListener("DOMContentLoaded", function () {
	const tabBtns = document.querySelectorAll(".tab-btn");
	const tabContents = document.querySelectorAll(".tab-content");

	tabBtns.forEach((btn) => {
		btn.addEventListener("click", () => {
			// 1. 모든 버튼과 콘텐츠의 'active' 클래스 제거 (초기화)
			tabBtns.forEach((b) => b.classList.remove("active"));
			tabContents.forEach((c) => c.classList.remove("active"));

			// 2. 클릭된 버튼에 'active' 클래스 추가 (파란 글씨 & 밑줄)
			btn.classList.add("active");

			// 3. 버튼의 data-target 값과 일치하는 ID를 가진 콘텐츠를 보여줌
			const targetId = btn.getAttribute("data-target");
			document.getElementById(targetId).classList.add("active");
		});
	});
});
