$(function(){
    $(".fa-search").click(function(){
        $("header>div>.serch").css({"top":"0"});
        $("#s_close").css({"display":"block"});
    });
    $(".fa-times").click(function(){
        $("header>div>.serch").css({"top":"-50px"});
        $("#s_close").css({"display":"none"});
    });

    $(".gnb>ul>li").mouseenter(function(){
        $(".drop_bg").slideDown(200);
    });
    $(".gnb>ul").mouseleave(function(){
        $(".drop_bg").slideUp(200);
    });




    $("#m_gnb>ul>li>a").click(function(){
        if($(this).attr("class") != "active"){
            $("#m_gnb .side_menu").slideUp();
            $(this).next().slideToggle();
            $("#m_gnb>ul>li>a").removeClass("active");
            $(this).addClass("active");
        }else{
            $(this).next().slideToggle();
        }
    });



    $("header>div>.bars").click(function(){
        $("#m_gnb").css("right","0")
    });
    $("#m_gnb>.close .fa-times").click(function(){
        $("#m_gnb").css("right","-50%")
    });


    $("header>div>.bars").mouseenter(function(){
        $("header>div>.bars p").addClass("bar")
    });
    $("header>div>.bars").mouseleave(function(){
        $("header>div>.bars p").removeClass("bar")
    });



    $(".aside_menu").mouseenter(function(){
        $(".aside_menu li").addClass("aside")
        $(".aside_menu li").removeClass("aside_back")
    });
    $(".aside_menu").mouseleave(function(){
        $(".aside_menu li").removeClass("aside")
        $(".aside_menu li").addClass("aside_back")
    });




    var elm = ".box";
    $(elm).each(function (index) {
        // 개별적으로 Wheel 이벤트 적용
        $(this).on("mousewheel", function (e) {
            e.preventDefault();
            var delta = 0;
            if (event.wheelDelta) {
                delta = event.wheelDelta / 120;
            } 

            var moveLeft = $(window).scrollLeft();
            var elmSelecter = $(elm).eq(index);
            // 마우스휠을 위에서 아래로
            if (delta < 0) {
                if ($(elmSelecter).next() != undefined) {
                    try{
                        moveLeft = $(elmSelecter).next().offset().left;
                    }catch(e){}
                }
            // 마우스휠을 아래에서 위로
            } else {
                if ($(elmSelecter).prev() != undefined) {
                    try{
                        moveLeft = $(elmSelecter).prev().offset().left;
                    }catch(e){}
                }
            }
             
            // 화면 이동 0.8초(800)
            $("html,body").stop().animate({scrollLeft: moveLeft + 'px'},800);

            $(window).resize(function(){
                $(".boxwrap").css({marginLeft: -1 * elmSelecter * $(".box").width()});
            });



        });

    });

    $(".open_modal").click(function(){
        $(".modal").fadeIn();
    });
    $(".close_modal").click(function(){
        $(".modal").fadeOut();
    });






    $("#box5").on("mousemove",function(e){		
	
		//변수 posX에 마우스 커서의 x축 위치 저장
		var posX = e.pageX;
		//변수 posY에 마우스 커서의 y축 위치 저장
		var posY = e.pageY;
		
				$(".wind_img").css({"bottom":20-(posY/10) });
	
	});




    $(".container>.content").hide();
    $(".container>.content:first").show();
    $(".tabs li:first").addClass("on");

    $(".tabs li").click(function(){
        $(".tabs li").removeClass("on");
        $(this).addClass("on");
        
        $(".content").hide();
        var activeTab = $(this).find("a").attr("href");
        $(activeTab).fadeIn();
        return false;
    });







    
});



$(window).scroll(function () {



    var $window = $(window),
        $body = $('.box_bg'),
        $box = $('.boxwrap > .box'),
        scroll = $window.scrollLeft() + ($window.width() / 2);

    $box.each(function () {
      var $this = $(this);

      if ($this.position().left <= scroll && $this.position().left + $this.width() > scroll) {

        $body.removeClass(function (index, css) {
          return (css.match(/(^|\s)color-\S+/g) || []).join(' ');
        });

        $body.addClass('color-' + $(this).data('color'));
        $(".box").removeClass("on")
        $(this).addClass("on")    
    }




    });

  }).scroll();
