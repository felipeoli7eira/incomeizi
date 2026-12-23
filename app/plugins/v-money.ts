export const moneySettings = {
  decimal: ',',
  thousands: '.',
  precision: 2,
  masked: true
}

export default defineNuxtPlugin(nuxtApp => {
  nuxtApp.vueApp.directive('money', {
    mounted(element: HTMLInputElement) {
      const formatInput = () => {
        const digits = element.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '').padStart(3, '0')
        const integer = digits.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
        element.value = `${integer},${digits.slice(-2)}`
      }

      element.addEventListener('input', formatInput, { capture: true })
    }
  })
})
