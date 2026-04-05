$(function () {
  $(".open").click(function () {
    if ($(".open").hasClass("open")) {
      $(".open").addClass("close").removeClass("open");
      $(".menu").css("top", "0");
      $(".sns").addClass("gray");
    } else if ($(".close").hasClass("close")) {
      $(".close").addClass("open").removeClass("close");
      $(".menu").css("top", "-100%");
      $(".sns").removeClass("gray");
    }
  });
  $(".hamburger").click(function () {
    $(this).toggleClass("on");
  });
  $(".menu>ul>li").mouseenter(function () {
    $(".menu>ul>li").removeClass("on");
    $(this).addClass("on");
    var activeTab = $(this).find("a").attr("href");
    $(activeTab).fadeIn();
    return false;
  });
  $(".top").click(function () {
    $("html, body").animate({
      scrollTop: 0
    }, 400);
    return false;
  })
});





//메뉴를 클릭했을 때 스크롤 되면서 이동
$(function () {
  $(".sub_menu a").click(function () {
    var id = $(this).attr("href");
    var target = $(id).offset().top;
    $("html, body").animate({
      scrollTop: target
    }, 1000);
  });


  $(window).scroll(function () {
    var ht1 = $("#menu1").offset().top-200;
    var ht2 = $("#menu2").offset().top-200;
    var ht3 = $("#menu3").offset().top-200;
    var ht4 = $("#menu4").offset().top-200;
    var ht5 = $("footer").offset().top-200;
    var scTop = $(window).scrollTop();

    if (scTop >= ht1 && scTop < ht2) {
      $(".sub_menu>div>ul li").removeClass();
      $("#haird").addClass("on");
      $(".sub_con>section").removeClass("on");
      $("#menu1").addClass("on");
    }
    else if (scTop >= ht2 && scTop < ht3) {
      $(".sub_menu>div>ul li").removeClass();
      $("#head").addClass("on");
      $(".sub_con>section").removeClass("on");
      $("#menu2").addClass("on");
    }
    else if (scTop >= ht3 && scTop < ht4) {
      $(".sub_menu>div>ul li").removeClass();
      $("#hair").addClass("on");
      $(".sub_con>section").removeClass("on");
      $("#menu3").addClass("on");
    }
    else if (scTop >= ht4 && scTop < ht5) {
      $(".sub_menu>div>ul li").removeClass();
      $("#makeup").addClass("on");
      $(".sub_con>section").removeClass("on");
      $("#menu4").addClass("on");
    }
    else {
      $(".sub_menu>div>ul li").removeClass();
      $(".sub_con>section").removeClass("on");
    }

  });
});





// 스크롤 하면 로고 사라지기
$(window).scroll(function () {
  if ($(this).scrollTop() >= 300) {
    $("header>h1").addClass("color");
  } else {
    $("header>h1").removeClass("color");
  }
});



var swiper = new Swiper('.swiper-container', {
  spaceBetween: 30,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
});
