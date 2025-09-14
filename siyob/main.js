document.addEventListener('DOMContentLoaded', function () {
	// Smooth scrolling for navigation links
	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function (e) {
			e.preventDefault()

			const targetId = this.getAttribute('href')
			const targetElement = document.querySelector(targetId)

			if (targetElement) {
				window.scrollTo({
					top: targetElement.offsetTop - 70,
					behavior: 'smooth',
				})
			}
		})
	})

	// Navbar background change on scroll
	window.addEventListener('scroll', function () {
		const navbar = document.querySelector('.navbar')
		if (window.scrollY > 50) {
			navbar.classList.add('navbar-scrolled')
		} else {
			navbar.classList.remove('navbar-scrolled')
		}
	})

	// Contact form submission with validation
	const contactForm = document.getElementById('contactForm')
	if (contactForm) {
		// Form validation
		const nameInput = document.getElementById('name')
		const phoneInput = document.getElementById('phone')
		const emailInput = document.getElementById('email')
		const messageInput = document.getElementById('message')
		const agreeCheckbox = document.getElementById('agree')

		// Phone number validation
		phoneInput.addEventListener('input', function() {
			let value = this.value.replace(/\D/g, '')
			if (value.startsWith('998')) {
				value = '+' + value
			} else if (value.startsWith('9')) {
				value = '+998' + value
			}
			this.value = value
		})

		// Real-time validation
		function validateField(field, validator) {
			const isValid = validator(field.value)
			field.classList.toggle('is-valid', isValid && field.value.length > 0)
			field.classList.toggle('is-invalid', !isValid && field.value.length > 0)
			return isValid
		}

		// Validation functions
		const validators = {
			name: (value) => value.length >= 2,
			phone: (value) => /^\+998[0-9]{9}$/.test(value),
			email: (value) => value === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
			message: (value) => value.length >= 10
		}

		// Add event listeners for validation
		Object.keys(validators).forEach(fieldName => {
			const field = document.getElementById(fieldName)
			if (field) {
				field.addEventListener('blur', () => {
					validateField(field, validators[fieldName])
				})
				field.addEventListener('input', () => {
					if (field.classList.contains('is-invalid')) {
						validateField(field, validators[fieldName])
					}
				})
			}
		})

		contactForm.addEventListener('submit', function (e) {
			e.preventDefault()
			
			// Validate all fields
			const isNameValid = validateField(nameInput, validators.name)
			const isPhoneValid = validateField(phoneInput, validators.phone)
			const isEmailValid = validateField(emailInput, validators.email)
			const isMessageValid = validateField(messageInput, validators.message)
			const isAgreed = agreeCheckbox.checked

			if (isNameValid && isPhoneValid && isEmailValid && isMessageValid && isAgreed) {
				// Show success message
				showNotification('Rahmat! Xabaringiz muvaffaqiyatli yuborildi. Tez orada sizga javob beramiz.', 'success')
			this.reset()
				// Remove validation classes
				document.querySelectorAll('.form-control').forEach(field => {
					field.classList.remove('is-valid', 'is-invalid')
				})
			} else {
				showNotification('Iltimos, barcha maydonlarni to\'g\'ri to\'ldiring va shartlarni qabul qiling.', 'error')
			}
		})
	}

	// Notification function
	function showNotification(message, type) {
		const notification = document.createElement('div')
		notification.className = `alert alert-${type === 'success' ? 'success' : 'danger'} alert-dismissible fade show position-fixed`
		notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;'
		notification.innerHTML = `
			${message}
			<button type="button" class="btn-close" data-bs-dismiss="alert"></button>
		`
		document.body.appendChild(notification)
		
		// Auto remove after 5 seconds
		setTimeout(() => {
			if (notification.parentNode) {
				notification.remove()
			}
		}, 5000)
	}

	// Product filtering functionality
	const filterButtons = document.querySelectorAll('.filter-btn')
	const productCards = document.querySelectorAll('.product-card')

	filterButtons.forEach(button => {
		button.addEventListener('click', function() {
			// Remove active class from all buttons
			filterButtons.forEach(btn => btn.classList.remove('active'))
			// Add active class to clicked button
			this.classList.add('active')

			const filterValue = this.getAttribute('data-filter')

			productCards.forEach(card => {
				if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
					card.style.display = 'block'
					card.style.animation = 'fadeIn 0.5s ease-in'
				} else {
					card.style.display = 'none'
				}
			})
		})
	})

	// Product data with prices and characteristics
	const productData = {
		'Pishloqli Set': {
			image: './images1/Cheese set.jpg',
			price: "35,000 so'm",
			characteristics: [
				'Pishloqli kotlet – 2 dona, ustida eritilgan pishloq bilan.',
				'Sabzavotli pyure – gulkaram yoki qovoqdan tayyorlangan.',
				'Coleslaw – karam va sabzi salati, mayonez/aralash sous bilan.',
				'Yaxna ko‘k choy – 0.5 L.',
			],
			description:
				"Sizga yumshoq, yoqimli ta'mli va to'yimli jo'ja boldir kerakmi? Bizda har bir donasi yangi, sog'lom va yuqori sifatli broyler jo'jalarining boldirlari mavjud!",
			benefits: 'Yuqori protein miqdori, temir va B vitaminlari boyligi',
		},
		'Snack box': {
			image: './images1/SnackBox.png',
			price: "30,000 so'm",
			characteristics: [
				'2 dona chicken strips – qarsildoq, oltin rangda qovurilgan.',
				'Fri kartoshka – issiq va tiniq qizargan.',
				'0.5L yaxna ichimlik – plastik shishada (masalan, kola, choy yoki sharbat).',
			],
			description:
				"Foydali – Temir, vitamin A va protein boyligi – sog'liq uchun ajoyib!",
			benefits:
				"Anemiya oldini olish, ko'z sog'ligini yaxshilash, immunitetni mustahkamlash",
		},
		'Kartoshka fri': {
			image: './images1/Fri.png',
			price: "15,000 so'm",
			characteristics: ['Klassik qarsildoq kartoshka'],
			description:
				'Siz yumshoq va mazali marinadlangan tovuq sonlarini qidiryapsizmi? Bizda har biri maxsus sous va ziravorlar bilan marinadlangan, yangi va sifatli tovuq sonlari mavjud!',
			benefits:
				"Tayyor pishirish, restoran ta'mi, oilaviy ziyofatlar uchun ideal",
		},
		'Oilaviy Set': {
			image: './images1/Family set.png',
			price: "70,000 so'm",
			characteristics: [
				'6 ta kotlet: tovuqli, pishloqli (har xil)',
				'2 xil garnir: kartoshka fri + yaltirab turgan, ko‘kat sepilgan grechka',
				'2 xil salat: coleslaw + yangi sabzavotli salat',
				'1 litr kompot',
			],
			description:
				'Yumshoq va mazali tovuq bedri - sizning oilangiz uchun ajoyib tanlov!',
			benefits: 'Parhez ovqatlar uchun ideal, yuqori protein, past kaloriya',
		},
		'Big box': {
			image: './images1/BigBox.png',
			price: "45,000 so'm",
			characteristics: [
				'1 dona Crispy chicken – oltin rangda, qarsildoq qovurilgan.',
				'1 dona burger – klassik, go‘shtli yoki tovuqli variantda.',
				'Fri kartoshka – qizargan, issiq.',
				'0.5L ichimlik – plastik shishada (cola, choy yoki sharbat).',
			],
			description:
				"Protein va temir boyligi bilan to'ldirilgan tovuq yurak - sog'liq uchun foydali!",
			benefits: 'Yurak-qon tomir tizimini mustahkamlash, energiya berish',
		},
		'Kartoshka pyure': {
			image: './images1/Mashed.png',
			price: "10,000 so'm",
			characteristics: [
				'Yumshoq, kremday silliq kartoshka pyuresi',
				'Ustidan quyilgan iliq, quyuq gravy sousi (go‘sht suvi asosida)',
				// 'Restoran sifatida',
				// 'Tayyor pishirish',
			],
			description:
				"Maxsus marinad bilan tayyorlangan okorochka - yangi ta'm va mazali!",
			benefits: "Restoran ta'mi uyda, maxsus retsept, oilaviy ziyofatlar uchun",
		},
		'Fitness Set': {
			image: './images1/Fisness set.png',
			price: "35,000 so'm",
			characteristics: [
				'Tovuqli parhez kotlet – 2 dona, yog‘siz, soddaroq usulda pishirilgan.',
				'Grechka yoki jigarrang guruch – murakkab uglevod manbai.',
				'Ismaloq yoki brokkoli salati – ko‘katlar asosida, vitaminlarga boy.',
				'Limonli suv – tetiklashtiruvchi, 0.5 l plastik idishda.',
			],
			description:
				"Yumshoq va yog'siz tovuq file - parhez ovqatlar uchun ideal!",
			benefits: "Ozish uchun ideal, yuqori protein, past yog' miqdori",
		},
		'Family bucket': {
			image: './images1/FamilyBucket.jpg',
			price: "150,000 so'm",
			characteristics: [
				'8 dona crispy chicken – oltin rangda, qarsildoq.',
				'2 quti fri – katta porsiyada, qizarib pishgan.',
				'2 quti salat – coleslaw yoki yangi sabzavotli variantlar.',
				' dona 1L ichimlik – plastik shishalarda (cola, choy yoki sharbat).',
			],
			description:
				"Protein boyligi bilan to'ldirilgan tovuq serdechka - sog'liq uchun foydali!",
			benefits:
				"Immunitetni mustahkamlash, energiya berish, sog'liqni yaxshilash",
		},
		'Qarsildoq tovuq': {
			image: './images1/crispy.jpg',
			price: "60,000 so'm/5 dona",
			characteristics: [
				"qarsildoq qovurilgan tovuq filesi bo'laklari",
				// "Restoran ta'mi",
				// 'Maxsus tayyorlangan',
				// "Yangi ta'm",
			],
			description:
				"Maxsus KFC retseptida tayyorlangan tovuq - restoran ta'mi uyda!",
			benefits:
				"Restoran ta'mi, maxsus marinad, oilaviy ziyofatlar uchun ajoyib",
		},
		'Tovuq qanotlari': {
			image: './images/Krilishki-Siyob.jpg',
			price: "42,000 so'm/kg",
			characteristics: [
				'Yumshoq',
				'Mazali',
				'Oilaviy ziyofatlar uchun',
				'Oson pishirish',
			],
			description:
				'Yumshoq va mazali tovuq qanotlari - oilaviy ziyofatlar uchun ajoyib!',
			benefits: "Oilaviy ziyofatlar uchun ideal, oson pishirish, mazali ta'm",
		},
		'Twister roll': {
			image: './images1/twister.png',
			price: "40,000 so'm",
			characteristics: [
				'Twister roll – lavash ichida tovuq go‘shti, sabzavot va sous bilan.',
				'Fri – qarsildoq kartoshka.',
				'0.5L ichimlik – plastik shishada (cola, choy yoki sharbat).',
			],
			description:
				"Protein va mineral boyligi bilan to'ldirilgan tovuq sangdon!",
			benefits:
				"Sog'liqni yaxshilash, energiya berish, immunitetni mustahkamlash",
		},
		Coleslaw: {
			image: './images1/Coleslaw.png',
			price: "15,000 so'm",
			characteristics: [
				'Coleslaw — mayda to‘g‘ralgan karam va sabzi aralashmasi, odatda mayonez yoki yengil sous bilan tayyorlanadigan salat.',
			],
			description: "Maxsus o'tkir sous bilan marinadlangan tovuq mahsulotlari!",
			benefits: "Yangi ta'm, o'tkir sevuvchilar uchun, maxsus marinad",
		},
		'Butun tovuq': {
			image: './images/tovuq.jpg',
			price: "80,000 so'm/dona",
			characteristics: [
				"To'liq butun",
				'Oilaviy ziyofatlar uchun',
				"Yangi va sog'lom",
				'Yuqori sifatli',
			],
			description:
				"To'liq butun tovuq - oilaviy ziyofatlar uchun ideal tanlov!",
			benefits: "Oilaviy ziyofatlar uchun ideal, to'liq mahsulot, yuqori sifat",
		},
		'Spicy chicken': {
			image: './images1/Spicy.png',
			price: "65,000 so'm/5 dona",
			characteristics: ['Achchiq sousda marinadlangan, qovurilgan tovuq'],
			description: 'Maxsus tayyorlangan tovuq tushka - restoran sifatida!',
			benefits:
				'Restoran sifatida, maxsus tayyorlangan, oilaviy ziyofatlar uchun',
		},
		'Parhez tovuq': {
			image: './images/Tovuq-parhez-Siyob.jpg',
			price: "68,000 so'm/kg",
			characteristics: [
				'Parhez uchun',
				"Yog'siz",
				'Yuqori protein',
				'Ozish uchun ideal',
			],
			description:
				'Ozish va parhez uchun maxsus tayyorlangan tovuq mahsulotlari!',
			benefits:
				'Ozish uchun ideal, parhez ovqatlar, yuqori protein, past kaloriya',
		},
		'Tovuq ichaklari': {
			image: './images/Tovuq-goshti-tanlash.jpg',
			price: "32,000 so'm/kg",
			characteristics: [
				'Protein boy',
				'Mazali',
				"Sog'liq uchun foydali",
				'Oson hazm',
			],
			description:
				"Protein boyligi bilan to'ldirilgan tovuq ichaklari - mazali va foydali!",
			benefits: "Protein boyligi, sog'liq uchun foydali, mazali ta'm",
		},
		'Chesnochniy sous': {
			image: './images1/smetanaga.jpg',
			price: "15,000 so'm",
			characteristics: [
				'Yog’da oq sedana bilan qovurilgan chesnokni snetanaga aralashtirib ukrop sepilib tayyorlanadigan sous',
			],
			description:
				"Maxsus marinad bilan tayyorlangan tovuq qanotlari - yangi ta'm!",
			benefits: "Tayyor pishirish, yangi ta'm, oilaviy ziyofatlar uchun ideal",
		},
		'Tovuq oyoqlari': {
			image: './images/Golen-Siyob.jpg',
			price: "28,000 so'm/kg",
			characteristics: [
				'Yumshoq',
				'Mazali',
				"An'anaviy taomlar",
				'Oson pishirish',
			],
			description:
				"Yumshoq va mazali tovuq oyoqlari - an'anaviy taomlar uchun!",
			benefits: "An'anaviy taomlar, oson pishirish, mazali ta'm",
		},
		'Tovuq katlet': {
			image: './images1/kotlet.png',
			price: "20,000 so'm/4 dona",
			characteristics: [
				'Parhezbop, yengil va oqsilga boy',

			],
			description:
				'Tovuq mahsulotlari bilan birga ishlatish uchun maxsus tayyorlangan sous!',
			benefits: "Yangi ta'm, restoran sifatida, maxsus retsept",
		},
		"Tovuq o'pkasi": {
			image: './images/Jigar-Siyob.jpg',
			price: "34,000 so'm/kg",
			characteristics: [
				'Protein boy',
				"Sog'liq uchun foydali",
				'Mazali',
				'Oson hazm',
			],
			description:
				"Protein boyligi bilan to'ldirilgan tovuq o'pkasi - sog'liq uchun foydali!",
			benefits: "Sog'liq uchun foydali, protein boyligi, energiya berish",
		},
	}

	// Modal functionality
	const productModal = new bootstrap.Modal(document.getElementById('productModal'))

	// Add click event listeners to product cards
	productCards.forEach(card => {
		card.addEventListener('click', function() {
			const productTitle = this.querySelector('.card-title').textContent
			const productInfo = productData[productTitle]
			
			if (productInfo) {
				// Update modal content
				document.getElementById('modalImage').src = productInfo.image
				document.getElementById('modalTitle').textContent = productTitle
				document.getElementById('modalPrice').textContent = productInfo.price
				// document.getElementById('modalDescription').textContent = productInfo.description
				// document.getElementById('modalBenefits').textContent = productInfo.benefits
				
				// Update characteristics list
				const characteristicsList = document.getElementById('modalCharacteristics')
				characteristicsList.innerHTML = ''
				productInfo.characteristics.forEach(char => {
					const li = document.createElement('li')
					li.innerHTML = `<i class="fas fa-check text-success me-2"></i>${char}`
					characteristicsList.appendChild(li)
				})
				
				// Show modal
				productModal.show()
			}
		})
	})

	// Advice filtering functionality
	const adviceFilterButtons = document.querySelectorAll('.advice-filter')
	const adviceCards = document.querySelectorAll('.advice-card')

	adviceFilterButtons.forEach(button => {
		button.addEventListener('click', function() {
			// Remove active class from all buttons
			adviceFilterButtons.forEach(btn => btn.classList.remove('active'))
			// Add active class to clicked button
			this.classList.add('active')

			const filterValue = this.getAttribute('data-category')

			adviceCards.forEach(card => {
				if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
					card.style.display = 'block'
					card.style.animation = 'slideInUp 0.6s ease-out'
				} else {
					card.style.display = 'none'
				}
			})
		})
	})

	// Load more advice function
	window.loadMoreAdvice = function() {
		// This function can be expanded to load more advice articles
		alert('Ko\'proq maslahatlar tez orada qo\'shiladi!')
	}


	// Show advice modal function
	window.showAdviceModal = function(type) {
		const adviceContent = {
			health: {
				title: 'Tovuq go\'shtining sog\'liq uchun foydalari',
				content: `
					<h5>Asosiy foydalar:</h5>
					<ul>
						<li><strong>Yuqori protein miqdori:</strong> 100g tovuq go\'shtida 25-30g protein mavjud</li>
						<li><strong>Vitamin B kompleksi:</strong> B6, B12, niacin va riboflavin boyligi</li>
						<li><strong>Mineral boyligi:</strong> Temir, fosfor, selen va sink</li>
						<li><strong>Past yog\' miqdori:</strong> Parhez ovqatlar uchun ideal</li>
						<li><strong>Oson hazm:</strong> Boshqa go\'sht turlariga nisbatan osonroq hazm bo\'ladi</li>
					</ul>
					<h5>Sog\'liq uchun foydalari:</h5>
					<ul>
						<li>Mushak massasini oshirish</li>
						<li>Immunitetni mustahkamlash</li>
						<li>Yurak-qon tomir tizimini yaxshilash</li>
						<li>Anemiya oldini olish</li>
						<li>Ko\'z sog\'ligini yaxshilash</li>
					</ul>
				`
			},
			marinad: {
				title: 'Tovuq go\'shtini marinadlashning sirlari',
				content: `
					<h5>Asosiy marinad retsepti:</h5>
					<ul>
						<li><strong>Asosiy ingredientlar:</strong> Yogurt, limon sharbati, sarimsoq, ziravorlar</li>
						<li><strong>Vaqt:</strong> Kamida 2 soat, eng yaxshi natija uchun 4-6 soat</li>
						<li><strong>Harorat:</strong> Sovuq joyda saqlash kerak</li>
					</ul>
					<h5>Maxsus retseptlar:</h5>
					<ul>
						<li><strong>O\'tkir marinad:</strong> Qalampir, sarimsoq, limon</li>
						<li><strong>Shirin marinad:</strong> Asal, soya sousi, sarimsoq</li>
						<li><strong>Italyan marinad:</strong> Zaytun moyi, oregano, sarimsoq</li>
					</ul>
					<h5>Maslahatlar:</h5>
					<ul>
						<li>Marinadlangan go\'shtni pishirishdan oldin marinaddan tozalang</li>
						<li>Ishlatilgan marinadni qayta ishlatmaslik kerak</li>
						<li>Marinadlash vaqtini haddan oshirmaslik kerak</li>
					</ul>
				`
			},
			calories: {
				title: 'Tovuq go\'shtidagi kaloriya miqdori',
				content: `
					<h5>100g tovuq go\'shti uchun kaloriya:</h5>
					<ul>
						<li><strong>Tovuq ko\'kragi (yog\'siz):</strong> 165 kaloriya</li>
						<li><strong>Tovuq soni:</strong> 185 kaloriya</li>
						<li><strong>Tovuq qanoti:</strong> 203 kaloriya</li>
						<li><strong>Tovuq bedri:</strong> 155 kaloriya</li>
						<li><strong>Tovuq oyoqlari:</strong> 215 kaloriya</li>
					</ul>
					<h5>Parhez uchun maslahatlar:</h5>
					<ul>
						<li>Eng kam kaloriya: tovuq ko\'kragi (yog\'siz)</li>
						<li>Eng ko\'p protein: tovuq ko\'kragi</li>
						<li>Eng kam yog\': tovuq ko\'kragi va soni</li>
						<li>Ozish uchun ideal: tovuq ko\'kragi va bedri</li>
					</ul>
					<h5>Kunlik ehtiyoj:</h5>
					<ul>
						<li>Kattalar uchun: 150-200g tovuq go\'shti</li>
						<li>Bolalar uchun: 100-150g tovuq go\'shti</li>
						<li>Parhezda: 200-250g tovuq go\'shti</li>
					</ul>
				`
			}
		}

		const advice = adviceContent[type]
		if (advice) {
			// Create and show advice modal
			const modalHtml = `
				<div class="modal fade" id="adviceModal" tabindex="-1">
					<div class="modal-dialog modal-lg">
						<div class="modal-content">
							<div class="modal-header bg-primary text-white">
								<h5 class="modal-title">${advice.title}</h5>
								<button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
							</div>
							<div class="modal-body">
								${advice.content}
							</div>
							<div class="modal-footer">
								<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Yopish</button>
							</div>
						</div>
					</div>
				</div>
			`
			
			// Remove existing modal if any
			const existingModal = document.getElementById('adviceModal')
			if (existingModal) {
				existingModal.remove()
			}
			
			// Add new modal to body
			document.body.insertAdjacentHTML('beforeend', modalHtml)
			
			// Show modal
			const adviceModal = new bootstrap.Modal(document.getElementById('adviceModal'))
			adviceModal.show()
		}
	}
})
