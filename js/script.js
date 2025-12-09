const phoneInput = document.getElementById('phone');

document.addEventListener('DOMContentLoaded', function () {
	new Splide('.splide', {
		type: 'loop',
		perPage: 2,
		perMove: 1,
		autoplay: false,
		interval: 3000, // 3 seconds
		pauseOnHover: false,
		breakpoints: {
			1024: {
				perPage: 2,
			},
			640: {
				perPage: 1,
			},
		},
	}).mount();
});

document.getElementById('consultationForm').addEventListener('submit', function (e) {
	e.preventDefault();

	const name = document.getElementById('name').value;
	const phone = document.getElementById('phone').value;
	const company = document.getElementById('company').value;

	console.log('Yuborilmoqda:', { name, phone, company });

	alert("Rahmat! Sizning so'rovingiz qabul qilindi.");

	this.reset();
});
