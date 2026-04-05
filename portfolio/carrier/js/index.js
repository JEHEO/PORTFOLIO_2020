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



    var intv = setInterval(function () {
        nextAni();}, 4500);
    // clearInterval(intv);
    function nextAni() {
        $(".ad_frame").not(":animated").animate({
            "margin-top": "-40px"
        }, 500, function () {
            $(".ad_frame li").eq(0).appendTo($(".ad_frame"));
            $(".ad_frame").css("margin-top", "0px");
        });
    }

    function prevAni() {
        $(".ad_frame li:last-child").prependTo($(".ad_frame"));
        $(".ad_frame").css("margin-top", "-40px");
        $(".ad_frame").not(":animated").animate({"margin-top": "0"}, 500);
    }




    $(".open_modal1").click(function(){
        $("#modal1").fadeIn();
    });
    $(".close_modal1").click(function(){
        $("#modal1").fadeOut();
    });
    $(".open_modal2").click(function(){
        $("#modal2").fadeIn();
    });
    $(".close_modal2").click(function(){
        $("#modal2").fadeOut();
    });



    $(".container>.content").hide();
    $(".container>.content:first").show();
    $(".tabs li:first").addClass("on");

    $(".tabs li").mouseenter(function(){
        $(".tabs li").removeClass("on");
        $(this).addClass("on");
        
        $(".content").hide();
        var activeTab = $(this).find("a").attr("href");
        $(activeTab).fadeIn();
        return false;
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


});

