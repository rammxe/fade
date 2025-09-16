$(function () {
  // .panel 클래스 안에 있는 li 요소의 개수를 total 변수에 저장
  let total = $(".panel li").length;
  console.log(total); // 총 li 개수를 콘솔에 출력

  $(".navi li:nth-child(2) span:last-child").text(total);

  // 슬라이드 인덱스 변수 i를 0으로 초기화 (첫 번째 패널을 가리킴)
  let i = 0;

  let stop; // 전역변수는 함수를 호출하기 전에 사용

  start(); //자동 슬라이드 시작

  function fade() {
    $(".panel li").fadeOut();

    $(".panel li").eq(i).fadeIn();

    $(".navi li:nth-child(2) span:first-child").text(i + 1);
    console.log(i);

    let bar = 25 * (i + 1);
    $(".bar > div").animate({ width: `${bar}%` });

    //   공통되는 문장으로 함수로 분리하여 지정
  }

  function start() {
    //자동 슬라이드 시작 함수
    stop = setInterval(function () {
      if (i == total - 1) {
        i = 0; /*=하나는 오른쪽에 있는 걸 왼쪽에 집어넣으라는 뜻*/

        // i가 마지막 패널 인덱스(total - 1 (3일때는))일 때는 다시 0으로 초기화하여 첫 번째 패널로 돌아감
      } else {
        i++;
      }
      fade();
      // 마지막이 아니면 i를 1 증가시켜 다음 패널로 이동
    }, 2000);
    // 2초(2000ms)마다 아래 함수 반복 실행
  }

  //.next 버튼 클릭
  $(".next").on("click", function () {
    clearInterval(stop); // 자동으로 슬라이드 멈춤
    if (i == total - 1) {
      i = 0;
    } else {
      i++;
    }
    fade();
    //수동으로 화면 전환
    start(); //다시 자동 시작
  });

  //.prev버튼 클릭
  $(".prev").on("click", function () {
    clearInterval(stop); //자동 슬라이드 멈춤
    if (i == 0) {
      i = total - 1; //첫번째면 마지막으로
    } else {
      i--;
    }
    fade(); //수동으로 화면 전환
    start(); //다시 자동 시작
  });

  //.navi li클릭 시 해당 슬라이드로 이동
  $(".navi li:nth-child(2)").on("click", function () {
    clearInterval(stop); //자동 슬라이드 멈춤
    i = $(this).index(); //클릭한 네비의 인덱스 가져오기
    fade(); //해당 슬라이드 보여주기
    start(); //다시 자동 시작
  });
});
