// 모바일 메뉴
$(function () {

    $(".open").click(function () {
      if ($(".open").hasClass("open")) {
        $(".open").addClass("close").removeClass("open");
        $(".header_bottom").css("right", "0");
      } else if ($(".close").hasClass("close")) {
        $(".close").addClass("open").removeClass("close");
        $(".header_bottom").css("right", "-100%");
        $(".side_menu").slideUp();
      }
    });
  
    $(".hamburger").click(function () {
      $(this).toggleClass("on");
    });
  });
  
  // 메뉴 호버, 클릭
  $(function () {
    var mql = window.matchMedia("screen and (max-width: 700px)");
    mql.addListener(function (e) {
      if (e.matches) {
        $(".gnb>li").click(function () {
          $(this).children(".side_menu").slideToggle(200);
        });
      } else {}
    });
  });
  

  $(function(){
    $('a.not').click(function () {
        return false;
    });
  });
