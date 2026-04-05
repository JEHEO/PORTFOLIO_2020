// 스크롤시 header 변경
$(window).scroll(function () {
    if ($(this).scrollTop() >= 50) {
        $("header").addClass("scroll");
    } else {
        $("header").removeClass("scroll");
    }
});


// 사이트맵 모달
$(function () {
    $(".bars").click(function () {
        $(".sitemap").fadeIn()
    });
    $(".cancel").click(function () {
        $(".sitemap").fadeOut()
    });
});


// 공지사항 슬라이드
$(function () {
    var intv = setInterval(function () {
        nextAni();
    }, 5000);

    function nextAni() {
        $(".noticeFrame").not(":animated").animate({
            "margin-left": "-50%"
        }, 800, function () {
            $(".noticeFrame li").eq(0).appendTo($(".noticeFrame"));
            $(".noticeFrame").css("margin-left", "0px");
        });
    }

    function prevAni() {
        $(".noticeFrame li").last().prependTo($(".noticeFrame"));
        $(".noticeFrame").not(":animated").animate({
            "margin-left": "0"
        }, 800);
        $(".noticeFrame").css("margin-left", "-50%");
    }


    $("#next").click(function () {
        clearInterval(intv);
        nextAni();
        intv = setInterval(function () {
            nextAni();
        }, 3500);
    });
    $("#prev").click(function () {
        clearInterval(intv);
        prevAni();
        intv = setInterval(function () {
            nextAni();
        }, 3500);
    });
});


// 졸업생현황 슬라이드
$(function () {
    var intv = setInterval(function () {
        nextAni();
    }, 2500);

    function nextAni() {
        $(".talkFrame").not(":animated").animate({
            "margin-top": "-20%"
        }, 300, function () {
            $(".talkFrame li").eq(0).appendTo($(".talkFrame"));
            $(".talkFrame").css("margin-top", "0px");
        });
    }

    function prevAni() {
        $(".talkFrame li").last().prependTo($(".talkFrame"));
        $(".talkFrame").not(":animated").animate({
            "margin-top": "0"
        }, 300);
        $(".talkFrame").css("margin-top", "-20%");
    }
});


// 강사소개 모달
$(function () {
    $("#teacher1").click(function(){
        $("#teacher1-1").fadeIn();
    });
    $("#teacher2").click(function(){
        $("#teacher2-1").fadeIn();
    });
    $("#teacher3").click(function(){
        $("#teacher3-1").fadeIn();
    });
    $("#teacher4").click(function(){
        $("#teacher4-1").fadeIn();
    });
    $("#teacher5").click(function(){
        $("#teacher5-1").fadeIn();
    });
    $(".cancel").click(function () {
        $(".teacher_modal").fadeOut()
    });
});