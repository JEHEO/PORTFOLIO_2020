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


});

