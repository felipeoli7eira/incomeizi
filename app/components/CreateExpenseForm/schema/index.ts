export const validationSchema = {
  name(value: unknown) {
    if (typeof value !== 'string') return 'Este campo deve ser um texto.'
    if (value.length < 3) return 'Este campo deve ter no mínimo 3 letras.'
    if (value.length > 20) return 'Este campo deve ter no máximo 20 letras.'
    return true
  },
  calculate(value: unknown, context: { form: { type?: string } }) {
    if (context.form.type === 'note') return true
    return value === 'y' || value === 'n' || 'Escolha entre as opções disponíveis'
  },
  type(value: unknown) {
    return value === 'expense' || value === 'income' || value === 'note' || 'Escolha entre as opções disponíveis'
  },
}
