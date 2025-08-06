import '../css/main.css'

document.addEventListener('DOMContentLoaded', () => {
	console.log('99999', window.innerWidth)

	document.querySelectorAll('.custom-card').forEach(card => {
		const img = card.querySelector('.custom-card__image img')
		const link = card.querySelector('.custom-card__title')
		const variantBtns = card.querySelectorAll('.custom-card__variants--item')
		const currentVariantBtn = card.querySelector(
			'.custom-card__variants--item.is-active'
		)

		let mainUrl = currentVariantBtn.dataset.imgUrl
		let secondaryUrl = currentVariantBtn.dataset.secondaryImgUrl
		let pageUrl = currentVariantBtn.dataset.variantUrl

		if (link && pageUrl) link.href = pageUrl

		variantBtns.forEach(button => {
			button.addEventListener('click', () => {
				variantBtns.forEach(btn => btn.classList.remove('is-active'))
				button.classList.add('is-active')

				mainUrl = button.dataset.imgUrl
				secondaryUrl = button.dataset.secondaryImgUrl
				pageUrl = button.dataset.variantUrl

				if (img && mainUrl) img.src = mainUrl
				if (link && pageUrl) link.href = pageUrl
			})
		})

		if (img) {
			img.addEventListener('mouseenter', () => (img.src = secondaryUrl))
			img.addEventListener('mouseleave', () => (img.src = mainUrl))
		}
	})
})
