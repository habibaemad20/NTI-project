$(document).ready(function(){

  // Feature carousel
  $('.feature-carousel').owlCarousel({
      loop:true,
      margin:20,
      nav:true,
      autoplay: true,  
      dots:false, 
      responsive:{
          0:{ items:1 },
          992:{ items:3 }
      }
  });

  // كل الاويل التانية عدا feature
  $('.owl-carousel').not('.feature-carousel').not('.recommended-carousel').owlCarousel({
      loop:true,
      margin:20,
      nav:true,
      autoplay: true,  
      responsive:{
          0:{ items:1 },
          600:{ items:3 },
          1000:{ items:5 }
      }
  });

  // Recommended carousel بس
  $('.recommended-carousel').owlCarousel({
      loop: true,
      margin: 20,
      nav: true,
      autoplay: true,
      autoplayTimeout: 3000,
      dots: false,
      responsive: {
          0: { items: 1 },
          576: { items: 2 },
          // 750: { items: 3 },
          // 992: { items: 4 }, 
          1200: { items: 4 }
      }
  });

  // Slick slider1
  $('.slider').slick({
    slidesToShow: 7,      
    slidesToScroll: 1,     
    arrows: true,   
    dots: false,  
    autoplay: true,   
    autoplaySpeed: 3000,   
    responsive: [         
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 992,  settings: { slidesToShow: 3 } },
      { breakpoint: 768,  settings: { slidesToShow: 2 } },
      { breakpoint: 480,  settings: { slidesToShow: 1 } },
    ]
  });

  // Slick slider2
  $('.slider2').slick({
    slidesToShow: 5,      
    slidesToScroll: 1,     
    arrows: true,   
    dots: false,  
    autoplay: true,   
    autoplaySpeed: 3000,   
    responsive: [         
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 992,  settings: { slidesToShow: 3 } },
      { breakpoint: 768,  settings: { slidesToShow: 2 } },
      { breakpoint: 480,  settings: { slidesToShow: 1 } },
    ]
  });

});
