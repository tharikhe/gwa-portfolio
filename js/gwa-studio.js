/**
 * GWA Studio Custom JavaScript
 * Enhanced functionality and animations
 */

(function($) {
    'use strict';

    // Initialize when document is ready
    $(document).ready(function() {
        // Initialize custom animations
        initCustomAnimations();
        
        // Initialize scroll effects
        initScrollEffects();
        
        // Initialize portfolio filtering
        initPortfolioFiltering();
        
        // Initialize contact form
        initContactForm();
        
        // Initialize WhatsApp button
        initWhatsAppButton();
        
        // Initialize service hover effects
        initServiceHoverEffects();
        
        // Initialize logo theme switching
        initLogoThemeSwitching();
    });

    // Initialize custom animations
    function initCustomAnimations() {
        // Add custom animation classes
        $('.scroll-animate').each(function() {
            var $element = $(this);
            var animationDelay = $element.data('animate-delay') || 0;
            
            if (isElementInViewport($element)) {
                setTimeout(function() {
                    $element.addClass('animate__active');
                }, animationDelay);
            }
        });
    }

    // Initialize scroll effects
    function initScrollEffects() {
        $(window).on('scroll', function() {
            $('.scroll-animate').each(function() {
                var $element = $(this);
                
                if (isElementInViewport($element) && !$element.hasClass('animate__active')) {
                    var animationDelay = $element.data('animate-delay') || 0;
                    
                    setTimeout(function() {
                        $element.addClass('animate__active');
                    }, animationDelay);
                }
            });
            
            // Header sticky effect
            if ($(window).scrollTop() > 100) {
                $('.header').addClass('sticky');
            } else {
                $('.header').removeClass('sticky');
            }
        });
    }

    // Initialize portfolio filtering
    function initPortfolioFiltering() {
        // Initialize Isotope
        var $grid = $('.works-items').isotope({
            itemSelector: '.works-col',
            layoutMode: 'fitRows',
            percentPosition: true
        });
        
        $('.filter-links a').on('click', function(e) {
            e.preventDefault();
            
            var filterValue = $(this).data('href');
            
            // Update active class
            $('.filter-links a').removeClass('active');
            $(this).addClass('active');
            
            // Filter items
            $grid.isotope({ filter: filterValue });
            
            // Trigger animations for visible items
            setTimeout(function() {
                $(filterValue).find('.scroll-animate').addClass('animate__active');
            }, 300);
        });
    }

    // Initialize contact form
    function initContactForm() {
        if ($('#cform').length) {
            $('#cform').validate({
                rules: {
                    name: {
                        required: true
                    },
                    email: {
                        required: true,
                        email: true
                    },
                    subject: {
                        required: true
                    },
                    message: {
                        required: true
                    }
                },
                messages: {
                    name: {
                        required: "Please enter your name"
                    },
                    email: {
                        required: "Please enter your email address",
                        email: "Please enter a valid email address"
                    },
                    subject: {
                        required: "Please enter a subject"
                    },
                    message: {
                        required: "Please enter your message"
                    }
                },
                errorElement: "div",
                errorClass: "error",
                errorPlacement: function(error, element) {
                    error.insertAfter(element);
                },
                submitHandler: function(form) {
                    // Show loading state
                    var $submitBtn = $(form).find('button[type="submit"]');
                    var originalText = $submitBtn.find('span').text();
                    $submitBtn.find('span').text('Sending...');
                    $submitBtn.prop('disabled', true);
                    
                    // Simulate form submission (in a real implementation, you would send the data to your server)
                    setTimeout(function() {
                        // Hide form and show success message
                        $('#cform').fadeOut(function() {
                            $('.alert-success').fadeIn();
                        });
                        
                        // Reset button state
                        $submitBtn.find('span').text(originalText);
                        $submitBtn.prop('disabled', false);
                    }, 1500);
                    
                    return false;
                }
            });
        }
    }

    // Initialize WhatsApp button
    function initWhatsAppButton() {
        // Add hover effect to WhatsApp button
        $('.whatsapp-float').hover(
            function() {
                $(this).addClass('whatsapp-hover');
            },
            function() {
                $(this).removeClass('whatsapp-hover');
            }
        );
        
        // Add click tracking (if you want to track clicks)
        $('.whatsapp-float').on('click', function() {
            // In a real implementation, you could add analytics tracking here
            console.log('WhatsApp button clicked');
        });
    }

    // Initialize service hover effects
    function initServiceHoverEffects() {
        $('.services-item').hover(
            function() {
                $(this).addClass('service-hover');
            },
            function() {
                $(this).removeClass('service-hover');
            }
        );
    }

    // Initialize theme switcher for logos
    function initLogoThemeSwitching() {
        $('.switcher-btn').on('click', function(e) {
            e.preventDefault();
            
            // Toggle theme
            $('body').toggleClass('dark-skin light-skin');
            
            // Update logo visibility based on theme
            if ($('body').hasClass('dark-skin')) {
                $('.logo-light').hide();
                $('.logo-dark').show();
            } else {
                $('.logo-dark').hide();
                $('.logo-light').show();
            }
        });
    }

    // Check if element is in viewport
    function isElementInViewport(el) {
        var elementTop = $(el).offset().top;
        var elementBottom = elementTop + $(el).outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();
        
        return elementBottom > viewportTop && elementTop < viewportBottom;
    }

    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        
        var target = $($(this).attr('href'));
        
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });

    // Initialize Swiper sliders
    function initSwiper() {
        // Services slider
        if ($('.js-services').length) {
            var swiperServices = new Swiper('.js-services', {
                slidesPerView: 3,
                spaceBetween: 30,
                loop: false,
                speed: 800,
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true
                },
                breakpoints: {
                    320: {
                        slidesPerView: 1,
                        spaceBetween: 20
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 20
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 30
                    }
                }
            });
        }
        
        // Testimonials slider
        if ($('.js-testimonials').length) {
            var swiperTestimonials = new Swiper('.js-testimonials', {
                slidesPerView: 3,
                spaceBetween: 30,
                loop: false,
                speed: 800,
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true
                },
                breakpoints: {
                    320: {
                        slidesPerView: 1,
                        spaceBetween: 20
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 20
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 30
                    }
                }
            });
        }
    }

    // Initialize when window loads
    $(window).on('load', function() {
        // Initialize Swiper sliders
        initSwiper();
        
        // Hide preloader
        $('.preloader').addClass('loaded');
        $('.preloader .centrize').fadeOut();
        
        // Trigger initial animations
        setTimeout(function() {
            $('.scroll-animate').each(function() {
                var $element = $(this);
                if (isElementInViewport($element)) {
                    $element.addClass('animate__active');
                }
            });
        }, 300);
    });

})(jQuery);