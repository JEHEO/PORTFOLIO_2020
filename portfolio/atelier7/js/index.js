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


    $(".menu>ul>li").mouseenter(function(){
      $(".menu>ul>li").removeClass("on");
      $(this).addClass("on");
      
      
      var activeTab = $(this).find("a").attr("href");
      $(activeTab).fadeIn();
      return false;


  });


  $(".top").click(function(){
    $("html, body").animate({scrollTop:0},400);
    return false;
})

});