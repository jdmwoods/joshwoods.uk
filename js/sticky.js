$(function(){
   var header = $('.header');
   var stickyHeaderTop = header.offset().top;
          
   var logoWrap = $('.logo-wrap');

   function placeLogo(){
      // Keep the logo level with the header: scrolls with the page, then sticks at 0
      logoWrap.css({top: Math.max(0, stickyHeaderTop - $(window).scrollTop()) + 'px'});
   }
   placeLogo();

   $(window).scroll(function(){
      placeLogo();
      if ($(window).scrollTop() > stickyHeaderTop) {
        header.css({position: 'fixed', top: '0px'});
      } else {
        header.css({position: 'relative', top: '0px'});
      }
   });
});
