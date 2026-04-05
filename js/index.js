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
  
  
  // // 화면 이동시 class on
  $(window).on("scroll",function(){	
      
    var ht = $(window).height();
    var scroll = $(window).scrollTop()+20;
    
    if(scroll>=ht*0 && scroll< ht*1){
      $(".contents>section").removeClass("on");
      $(".main").addClass("on");
    }
    if(scroll>=ht*1 && scroll< ht*2){
      $(".contents>section").removeClass("on");
      $(".about").addClass("on");
      $(".gnb li").removeClass("on");
      $(".gnb li.about").addClass("on");
    }
    else if (scroll>=ht*2 && scroll< ht*3){
      $(".contents>section").removeClass("on");
      $(".portfolio").addClass("on");
      $(".gnb li").removeClass("on");
      $(".gnb li.portfolio").addClass("on");
    }
    else if (scroll>=ht*3 && scroll< ht*4){
      $(".contents>section").removeClass("on");
      $(".contact").addClass("on");
      $(".gnb li").removeClass("on");
      $(".gnb li.contact").addClass("on");
    }
    else {
        $(".gnb li").removeClass("on");

    }
  });




  //메뉴를 클릭했을 때 스크롤 되면서 이동
$(function () {
    $(".gnb a").click(function (e) {
      e.preventDefault();
      var id = $(this).attr("href");
      var target = $(id).offset().top;
      $("html, body").animate({
        scrollTop: target
      }, 500);
    });
  });
  




$(function () {
    $(".about>.icon>ul>li").mouseenter(function () {
        $(".about>.icon>ul>li").removeClass("on")
        $(this).addClass("on")
    });
    $(".about>.icon>ul>li").mouseleave(function () {
        $(".about>.icon>ul>li").removeClass("on")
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



$(function(){
  $(".email").mouseenter(function(){
    $(".ufo").addClass("on")
  });
  $(".email").mouseleave(function(){
    $(".ufo").removeClass("on")
  });
});




var swiper = new Swiper('.swiper-container', {
  spaceBetween: 30,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
});
