$(document).ready(function () {

   function showError(selector, message) {
      $(selector).addClass('input-error').after(`<div class="error-text">${message}</div>`);
   }

	$('.contacts__form').on('submit', function (e) {
		e.preventDefault();

		let isValid = true;

		$('.error-text').remove();
		$('.contacts__form-input').removeClass('input-error');

		const fullName = $('input[name="fullname"]').val().trim();
		const phone = $('input[name="phone"]').val().trim();

      console.log(fullName, phone);
      

		if (fullName.length < 3) {
			showError('input[name="fullname"]', 'Введіть коректне ПІБ');
			isValid = false;
		}

		const phoneRegex = /^(\+380|0)\d{9}$/;

		if (!phoneRegex.test(phone)) {
			showError('input[name="phone"]', 'Введіть коректний номер телефону');
			isValid = false;
		}

		if (isValid) {
			alert('Форма успішно відправлена 🚀');
			this.reset();
		}
	});

	$('.slider__box').slick({
		prevArrow: '<img class="slider__arrow slider__arrow-left" src="assets/images/arrow-left.svg" alt="">',
		nextArrow: '<img class="slider__arrow slider__arrow-right" src="assets/images/arrow-right.svg" alt="">',
		responsive: [
			{
				breakpoint: 481,
				settings: {
					arrows: false
				}
			}
		]
	});

	$('.menu-btn').on('click', function () {
		$('.menu__list').toggleClass('active');
	});
});
