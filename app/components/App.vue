<template>
    <div class="mt-5 rounded-md">

        <p v-if="!data.length" class="text-center text-sm">Nenhum item cadastrado.</p>

        <div v-if="data.length" class="desktop-list hidden md:block">
            <div class="overflow-x-auto">
                <table class="table expenses-table diver-step-5--list-expenses-table">
                    <thead>
                        <tr>
                            <th scope="col">Item</th>
                            <th scope="col" class="desktop-amount">Valor</th>
                            <th scope="col" class="desktop-actions-heading"><span class="sr-only">Ações</span></th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-for="expense in data" :key="expense.id.concat('md')" class="desktop-row" :class="{ 'desktop-row-excluded': expense.type !== 'note' && expense.calculate === 'n' }">
                            <td>
                                <div class="desktop-item">
                                    <span class="desktop-item-icon" :class="{ 'text-success': expense.type === 'income', 'text-error': expense.type === 'expense' }" aria-hidden="true">
                                        <Icon v-if="expense?.type === 'income'" name="lucide:arrow-up-to-line" class="icon" />
                                        <Icon v-else-if="expense?.type === 'expense'" name="lucide:arrow-down-to-line" class="icon" />
                                        <Icon v-else-if="expense?.type === 'note'" name="lucide:sticky-note" class="icon" />
                                        <Icon v-else name="lucide:asterisk" class="icon" />
                                    </span>
                                    <div class="desktop-item-text">
                                        <div class="tooltip tooltip-right" :data-tip="expense.details || 'Nenhuma descrição informada.'">
                                            <button type="button" class="desktop-item-name" @click="openDetailsDialog(expense)">{{ expense.name }}</button>
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td class="desktop-amount desktop-value">
                                <template v-if="expense.type !== 'note'">{{ displayItemAmount(expense.amount) }}</template>
                            </td>
                            <td class="desktop-actions">
                                <button type="button" class="btn btn-ghost btn-sm btn-square" :aria-label="`Editar ${expense.name}`" title="Editar" @click="openUpdateExpenseFormDialog(expense.id)">
                                    <Icon name="lucide:list-collapse" class="icon" />
                                </button>

                                <button type="button" class="btn btn-ghost btn-sm btn-square" :aria-label="`Excluir ${expense.name}`" title="Excluir" @click="openDeleteExpenseFormDialog(expense.id)">
                                    <Icon name="lucide:trash" class="icon" />
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div v-if="data.length" class="md:hidden space-y-2">
            <div v-for="expense in data" :key="expense.id.concat('sm')" class="card bg-base-200 w-full min-w-0 border border-base-content/20 shadow-xl">
                <div class="card-body p-3">
                    <div class="flex items-start justify-between gap-2">
                        <h2 class="min-w-0 break-words text-sm font-medium">{{ expense.name }}</h2>
                        <span v-if="expense.type !== 'note' && expense.calculate === 'n'" class="h-2.5 w-2.5 shrink-0 rounded-full bg-error" role="img" aria-label="Não calculado" title="Não calculado"></span>
                    </div>

                    <p v-if="expense?.details" class="break-words text-xs font-normal">{{ cutLongDetails(expense?.details) }}</p>

                    <footer class="flex flex-wrap gap-2 justify-between items-center">
                        <p class="min-w-0 break-all font-normal text-sm flex gap-2">
                            <Icon v-if="expense?.type === 'income'" name="lucide:arrow-up-to-line"
                                class="icon text-success" />
                            <Icon v-else-if="expense?.type === 'expense'" name="lucide:arrow-down-to-line"
                                class="icon text-error" />
                            <Icon v-else-if="expense?.type === 'note'" name="lucide:sticky-note" class="icon" />
                            <Icon v-else name="lucide:asterisk" class="icon text-gray-500" />

                            {{ expense.type === 'note' ? '' : displayItemAmount(expense.amount) }}
                        </p>

                        <div class="space-x-1">
                            <button class="btn btn-sm shadow-none" type="button"
                                @click="openUpdateExpenseFormDialog(expense.id)">
                                <Icon name="lucide:list-collapse" class="icon" />
                            </button>

                            <button class="btn btn-sm shadow-none" type="button"
                                @click="openDeleteExpenseFormDialog(expense.id)">
                                <Icon name="lucide:trash" class="icon" />
                            </button>
                        </div>
                    </footer>
                </div>
            </div>
        </div>

        <dialog ref="detailsDialog" class="modal" aria-labelledby="details-dialog-title">
            <div class="modal-box">
                <h3 id="details-dialog-title" class="text-lg font-bold">{{ selectedDetailsExpense?.name }}</h3>
                <p class="py-4 whitespace-pre-wrap break-words">{{ selectedDetailsExpense?.details || 'Nenhuma descrição informada.' }}</p>
                <div class="modal-action">
                    <form method="dialog"><button class="btn">Fechar</button></form>
                </div>
            </div>
            <form method="dialog" class="modal-backdrop"><button aria-label="Fechar descrição">Fechar</button></form>
        </dialog>

        <DeleteExpenseDialog :ulid="expenseToDeleteUlid" />
        <UpdateExpenseForm :ulid="expenseToUpdateUlid" />
    </div>
</template>

<script lang="ts" setup>
import { useExpensesStore } from '~/stores/expenses'
import { formatToMonetaryString, maskMonetaryString } from '~/helpers/parsers'
import { useDisplayPreferencesStore } from '~/stores/displayPreferences'
import useTour from '~/hooks/useTour'
import { type Expense } from '~/types/Expense'

const expensesStore = useExpensesStore()
const displayPreferences = useDisplayPreferencesStore()

function displayItemAmount(amount: number) {
    return displayPreferences.showItemValues ? formatToMonetaryString(amount) : maskMonetaryString(amount)
}

const detailsDialog = ref<HTMLDialogElement | null>(null)
const selectedDetailsExpense = ref<Expense | null>(null)

function openDetailsDialog(expense: Expense) {
    selectedDetailsExpense.value = expense
    detailsDialog.value?.showModal()
}

const expenseToUpdateUlid = ref('')
const expenseToDeleteUlid = ref('')

const data = computed(() => [...expensesStore.data].sort((a: Expense, b: Expense) => {
    const order = (item: Expense) => item.type === 'note' ? 2 : item.calculate === 'n' ? 1 : 0
    return order(a) - order(b)
}))

function openUpdateExpenseFormDialog(expenseUlid: string) {
    expenseToUpdateUlid.value = expenseUlid

    const dialog = document.querySelector('#updateExpenseDialog')

    if (dialog) {
        dialog.open = true
    }
}

function openDeleteExpenseFormDialog(expenseUlid: string) {
    expenseToDeleteUlid.value = expenseUlid

    const dialog = document.querySelector('#deleteExpenseDialog')

    if (dialog) {
        dialog.open = true
    }
}

function cutLongDetails(details?: string) {
    if (details && details.length > 50) {
        return details.slice(0, 50).concat('...')
    }

    return details
}

onMounted(useTour)
</script>

<style>
.desktop-list {
    overflow: hidden;
    border: 1px solid color-mix(in oklab, var(--color-base-content) 12%, transparent);
    border-radius: 0.875rem;
    background: var(--color-base-100);
    box-shadow: 0 8px 24px -16px color-mix(in oklab, var(--color-base-content) 25%, transparent);
}

.expenses-table {
    min-width: 480px;
    width: 100%;
}

.expenses-table thead th {
    padding: 0.625rem 0.875rem;
    background: var(--color-base-200);
    color: var(--color-base-content);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    opacity: 0.8;
}

.expenses-table tbody td {
    padding: 0.5rem 0.875rem;
    font-size: 0.875rem;
    line-height: 1.35;
    vertical-align: middle;
}

.expenses-table tbody tr {
    border-color: color-mix(in oklab, var(--color-base-content) 8%, transparent);
}

.desktop-row:hover {
    background: color-mix(in oklab, var(--color-base-content) 4%, var(--color-base-100));
}

.desktop-row-excluded,
.desktop-row-excluded:hover {
    background: color-mix(in oklab, var(--color-error) 14%, var(--color-base-100));
}

.desktop-item {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    min-width: 12rem;
}

.desktop-item-icon {
    display: grid;
    flex: none;
    width: 2rem;
    height: 2rem;
    place-items: center;
    border-radius: 0.75rem;
    background: var(--color-base-200);
}

.desktop-item-text {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 0.125rem;
}

.desktop-item-name { font-weight: 600; overflow-wrap: anywhere; text-align: left; text-decoration: underline; text-underline-offset: 0.2em; cursor: pointer; }
.desktop-amount { text-align: right; white-space: nowrap; }
.desktop-value { font-weight: 600; font-variant-numeric: tabular-nums; }
.desktop-actions-heading, .desktop-actions { text-align: right; white-space: nowrap; }

</style>
