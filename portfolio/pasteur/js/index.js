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



// 메인 슬라이드
setInterval(function(){
    
  $(".con_btn li").eq(0).appendTo($(".con_btn"));
  $(".con_btn li").removeClass("on");
  $(".con_btn li").eq(0).addClass("on");


  $(".con_text").not(":animated").animate({"opacity":"0", "left":"-30px"},500 ,function(){
      $(".con_text li").eq(0).appendTo($(".con_text"));
      $(".con_text").animate({"opacity":"1", "left":"0px"},500);
  });

  $(".con_img").not(":animated").animate({"opacity":"0"},500 ,function(){
    $(".con_img li").eq(0).appendTo($(".con_img"));
    $(".con_img li").removeClass("on");
    $(".con_img li").eq(0).addClass("on");
    $(".con_img").animate({"opacity":"1"},500);
  });
}, 5000);



// notice 슬라이드 
$(function () {
  var elm = ".box";
  $(elm).each(function (index) {
      $(this).on("mousewheel", function (e) {
          e.preventDefault();
          var delta = 0;

          if (event.wheelDelta) {
              delta = event.wheelDelta;
          } 
          var moveTop = $(window).scrollTop();
          var elmSelecter = $(elm).eq(index);

          // 마우스휠을 위에서 아래로
          if (delta < 0) {
              if ($(elmSelecter).next() != undefined) {
                  try{
                      moveTop = $(elmSelecter).next().offset().top;
                  }catch(e){}
              }
          // 마우스휠을 아래에서 위로
          } else {
              if ($(elmSelecter).prev() != undefined) {
                  try{
                      moveTop = $(elmSelecter).prev().offset().top;
                  }catch(e){}
              }
          }
           
          // 화면 이동 0.8초(800)
          $("html,body").stop().animate({scrollTop: moveTop + 'px'}, 800);
      });
  });
});


// // 화면 이동시 dot 위치이동
$(window).on("scroll",function(){	
	
  var ht = $(window).height();
  var scroll = $(window).scrollTop()+20;
  
  if(scroll>=ht*0 && scroll< ht*1){
    $(".bg_dot>div").removeClass();
    $(".bg_dot>div").addClass(".page-1");
  }
  if(scroll>=ht*1 && scroll< ht*2){
    $(".bg_dot>div").removeClass();
    $(".bg_dot>div").addClass("page-2");
  }
  if(scroll>=ht*2 && scroll< ht*3){
    $(".bg_dot>div").removeClass();
    $(".bg_dot>div").addClass("page-3");
  }
 
});




$(function(){
  var intv = setInterval(function(){ nextAni();}, 4000);
      function nextAni() {
          $(".bannerFrame").not(":animated").animate({"margin-left":"-20%"}, 1000, function(){
              $(".bannerFrame li").eq(0).appendTo($(".bannerFrame"));
              $(".bannerFrame").css("margin-left", "0px");
              $(".bannerFrame li a").css({"transform":"scale(0.9)","opacity":"0.6"});
              $(".bannerFrame li:nth-child(3) a").css({"transform":"scale(1)","opacity":"1"});
          });
      }
      function prevAni() {
              $(".bannerFrame li").last().prependTo($(".bannerFrame"));
              $(".bannerFrame").not(":animated").animate({"margin-left":"0"}, 1000);
              $(".bannerFrame").css("margin-left", "-20%");
              $(".bannerFrame li a").css({"transform":"scale(0.9)","opacity":"0.6"});
              $(".bannerFrame li:nth-child(3) a").css({"transform":"scale(1)","opacity":"1"});
      }


      $(".next").click(function(){
          clearInterval(intv);
          nextAni();
          intv = setInterval(function() {nextAni();}, 4000);
      });
      $(".prev").click(function(){
          clearInterval(intv);
          prevAni();
          intv = setInterval(function() {nextAni();}, 4000);
      });
    });




    // $(function(){
    //   $('a[href*=#]:not([href=#])').click(function () {
    //       return false;
    //   });
    // });
    $(function(){
      $('a.not').click(function () {
          return false;
      });
    });
