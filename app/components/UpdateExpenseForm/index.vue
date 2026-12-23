<template>
    <dialog ref="updateExpenseDialog" id="updateExpenseDialog" class="modal">
        <div class="modal-box">
            <h3 class="text-lg m-0 font-bold">Atualização</h3>
            <p class="pb-4 mt-0 text-sm">Atualize as informações do item</p>

            <label v-show="expenseForm.type !== 'note'" class="mt-3 input w-full flex items-center gap-2 text-sm">
                Valor: <input v-model="expenseForm.amount" v-money="moneySettings" type="text" class="grow text-sm"
                    placeholder="Ex.: 1200,00" />
            </label>

            <p v-if="expenseForm.type !== 'note' && amountErrorMessage.length" class="m-0 text-red-500 text-sm">{{ amountErrorMessage }}</p>

            <VeeForm @submit="onSubmit" class="">
                <label class="input w-full flex items-center gap-2 text-sm mt-3">
                    Nome: <input type="text" @input="({ target }) => setFieldValue('name', target?.value ?? '')"
                        v-model="expenseForm.name" />
                </label>

                <p v-if="errors.name" class="m-0 text-red-500 text-sm">{{ errors.name }}</p>

                <label class="mt-3 input w-full flex items-center gap-2 text-sm">
                    Descrição: <input type="text" v-model="expenseForm.details" class="grow text-sm w-full"
                        @input="({ target }) => setFieldValue('details', target?.value ?? '')" />
                </label>

                <p v-if="errors.details" class="m-0 text-red-500 text-sm">{{ errors.details }}</p>

                <label v-show="expenseForm.type !== 'note'" class="flex flex-col w-full mt-3">
                    <div class="label m-0 p-0 mb-1">
                        <span class="label-text">Considerar no calculo?</span>
                    </div>

                    <VeeField @change="({ target }) => setFieldValue('calculate', target?.value)" as="select"
                        v-model="expenseForm.calculate" name="calculate" class="select select-bordered w-full text-sm">
                        <option value="y">Sim</option>
                        <option value="n">Não</option>
                    </VeeField>
                </label>

                <p v-if="expenseForm.type !== 'note' && errors.calculate" class="m-0 text-red-500 text-sm">{{ errors.calculate }}</p>

                <label class="flex flex-col w-full mt-3">
                    <div class="label m-0 p-0 mb-1">
                        <span class="label-text">Tipo de item</span>
                    </div>

                    <VeeField @change="({ target }) => setFieldValue('type', target?.value)" as="select"
                        v-model="expenseForm.type" name="type" class="select select-bordered w-full text-sm">
                        <option value="expense">Despesa</option>
                        <option value="income">Receita</option>
                        <option value="note">Anotação</option>
                    </VeeField>
                </label>

                <p v-if="errors.type" class="m-0 text-red-500 text-sm">{{ errors.type }}</p>

                <p v-if="selectedExpense === null" class="m-0 text-red-400">Desculpe, os dados não puderam ser
                    carregados</p>

                <button v-else type="submit" class="btn btn-primary w-full mt-3">Salvar</button>
            </VeeForm>

            <div class="modal-action">
                <form method="dialog">
                    <button type="submit" class="btn btn-ghost">Fechar</button>
                </form>
            </div>
        </div>
    </dialog>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
import { moneySettings } from '~/plugins/v-money'
import { useExpensesStore } from '~/stores/expenses'
import { toast } from '@steveyuowo/vue-hot-toast'
import { validationSchema } from '~/components/CreateExpenseForm/schema'
import { type Expense } from '~/types/Expense'
import { useForm } from 'vee-validate'
import { formatToMonetaryString, parseMonetaryString } from '~/helpers/parsers'

const props = defineProps({
    ulid: {
        type: String,
        required: true
    }
})

const dialog = useTemplateRef('updateExpenseDialog')
const expensesStore = useExpensesStore()
const expenseForm = reactive({
    name: '',
    details: '',
    amount: '0,00',
    calculate: '',
    type: '',
    id: ''
})
const amountErrorMessage = ref('')

const selectedExpense = computed(() => expensesStore.find(props.ulid))

const { handleSubmit, setValues, setFieldValue, errors } = useForm({
    validationSchema
})

watch(selectedExpense, (selected: Expense | null): void => {
    if (selected) {
        setValues({
            name: selected.name,
            details: selected.details,
            calculate: selected.calculate,
            type: selected.type
        })

        expenseForm.name = selected.name
        expenseForm.details = selected.details
        expenseForm.amount = formatToMonetaryString(selected.amount)
        expenseForm.calculate = selected.calculate
        expenseForm.type = selected?.type
        expenseForm.id = selected.id
        amountErrorMessage.value = ''
    }
})

function closeDialog(): void {
    if (dialog.value) {
        dialog.value.open = false
    }
}

const onSubmit = handleSubmit((formData: Expense) => {
    if (selectedExpense.value?.id) {
        const amount = parseMonetaryString(expenseForm.amount)
        if (formData.type !== 'note' && (!Number.isFinite(amount) || amount < 0 || !/^\d+(?:\.\d{3})*,\d{2}$/.test(expenseForm.amount))) {
            amountErrorMessage.value = 'Informe um valor válido'
            return
        }

        formData.amount = formData.type === 'note' ? 0 : amount
        if (formData.type === 'note') formData.calculate = 'n'
        expensesStore.update(selectedExpense.value.id, formData)
        toast.success('Item atualizado')
        closeDialog()
    }

})
</script>
