// 1. DOM 요소 선택
const slideWrapper = document.querySelector(".slidewrapper");
const slideContainer = document.querySelector(".slidecontainer");
const slides = document.querySelectorAll(".slidecontainer li");
const prevBtn = document.querySelector(".slidewrapper button.prev");
const nextBtn = document.querySelector(".slidewrapper button.next");

// 2. 슬라이드 상태 제어 변수
let currentIndex = 0;
const totalSlides = slides.length; // 현재 3개 (john doe, jane, tomas)

// 3. CSS에 선언된 너비 동적 제어 (선택 사항이지만 유지보수에 좋습니다)
// CSS에서 width: 300%로 잡으셨던 것을 슬라이드 개수가 늘어나도 대응되게 스크립트로 보완합니다.
slideContainer.style.width = `${totalSlides * 100}%`;

// 4. 슬라이드 이동 함수
function updateSlidePosition() {
  // 현재 인덱스에 맞춰 X축으로 이동시킵니다.
  // 각 li가 부모 대비 100%를 차지하므로, 이동 공식은 (현재인덱스 * -100 / 전체개수)가 됩니다.
  const movePercentage = -(currentIndex * (100 / totalSlides));
  slideContainer.style.transform = `translateX(${movePercentage}%)`;
}

// 5. 다음(Next) 버튼 이벤트
nextBtn.addEventListener("click", () => {
  currentIndex++;
  // 마지막 슬라이드에서 다음을 누르면 처음(0)으로 돌아감
  if (currentIndex >= totalSlides) {
    currentIndex = 0;
  }
  updateSlidePosition();
});

// 6. 이전(Prev) 버튼 이벤트
prevBtn.addEventListener("click", () => {
  currentIndex--;
  // 첫 번째 슬라이드에서 이전을 누르면 마지막 슬라이드로 이동
  if (currentIndex < 0) {
    currentIndex = totalSlides - 1;
  }
  updateSlidePosition();
});
// ==========================================================================
// [포트폴리오 슬라이드] 좌우 이동 및 페이지네이션 연동
// ==========================================================================

// 1. DOM 요소 선택 (포트폴리오 전용 클래스 구별)
const pfContainer = document.querySelector(".portfolio-slides");
const pfSlides = document.querySelectorAll(".portfolio-item");
const pfPrevBtn = document.querySelector(".pf-prev");
const pfNextBtn = document.querySelector(".pf-next");
const pfPagination = document.querySelector(".pf-pagination");

// 2. 상태 관리 변수
let pfCurrentIndex = 0;
const pfTotalSlides = pfSlides.length;

// 3. 초기 세팅 함수 실행
initPortfolioSlider();

function initPortfolioSlider() {
  if (!pfContainer || pfTotalSlides === 0) return;

  // 전체 너비 설정 (슬라이드 개수 기준 400%)
  pfContainer.style.width = `${pfTotalSlides * 100}%`;

  // li 요소마다 너비가 온전히 박스 크기를 먹도록 유연하게 확보
  pfSlides.forEach(slide => {
    slide.style.width = "100%";
    slide.style.flexShrink = "0";
  });

  // 페이지네이션 페이저 생성
  createPaginationDots();

  // 첫 상태 업데이트
  updatePortfolioPosition();
}

// 4. 슬라이드 개수만큼 동적으로 페이저 생성하는 함수
function createPaginationDots() {
  for (let i = 0; i < pfTotalSlides; i++) {
    const dot = document.createElement("button");
    dot.setAttribute("type", "button");
    dot.classList.add("pager");
    if (i === 0) dot.classList.add("active"); // 첫 번째 활성화

    // 💡 핵심: 페이저 버튼을 누르면 해당 인덱스로 슬라이드 이동
    dot.addEventListener("click", () => {
      pfCurrentIndex = i;
      updatePortfolioPosition();
    });

    pfPagination.appendChild(dot);
  }
}

// 5. 슬라이드 이동 및 페이저 활성화 클래스 갱신 함수
function updatePortfolioPosition() {
  // 슬라이드 이동
  const movePercentage = -(pfCurrentIndex * (100 / pfTotalSlides));
  pfContainer.style.transform = `translateX(${movePercentage}%)`;

  // 페이저 활성화 클래스(active) 토글
  const dots = pfPagination.querySelectorAll(".pager");
  dots.forEach((dot, index) => {
    if (index === pfCurrentIndex) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

// 6. 다음 버튼 이벤트
pfNextBtn.addEventListener("click", () => {
  pfCurrentIndex++;
  if (pfCurrentIndex >= pfTotalSlides) {
    pfCurrentIndex = 0; // 처음으로 순환
  }
  updatePortfolioPosition();
});

// 7. 이전 버튼 이벤트
pfPrevBtn.addEventListener("click", () => {
  pfCurrentIndex--;
  if (pfCurrentIndex < 0) {
    pfCurrentIndex = pfTotalSlides - 1; // 마지막으로 순환
  }
  updatePortfolioPosition();
});
