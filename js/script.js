$(document).on('click', 'a[href="#"]', function(e){
    e.preventDefault();
})

// svg 길이 구하기 (alert 혹은 console을 이용해서 path의 길이 1564 구하기)
$(function(){
    $('.svgAni').find('path').each(function(i, path){
        const length = path.getTotalLength();
        // alert(length);
        // console.log(length);
    })
});
// alert( ): 화면에 ( )에 대한 수치를 띄워준다.
// console.log( ): 개발자도구 - console 에 ( )에 대한 수치를 표기한다.



// scrolla.js
$(function() {
	$('.animate').scrolla({
		mobile: true, //모바일버전시 활성화
		once: false //스크롤시 딱 한 번만 하고싶을땐 true
	});    
}); 

// menuWrap
$(function(){
    $('.menuOpen button.open').on('click',function(){
        $('.menuOpen .menuWrap').addClass('on');
    });
    $('.menuOpen .menuWrap .close').on('click',function(){
        $('.menuOpen .menuWrap').removeClass('on');
    });
})

$(window).on('scroll resize', function(){
    let scrollPos = $(document).scrollTop();
    // console.log(scrollPos);
    bgColor();

    function bgColor(){
        if (scrollPos > 1400){$('body').addClass('on')}
        else {$('body').removeClass('on')}
        if (scrollPos > 2700){$('body').removeClass('on')}
    }
})


