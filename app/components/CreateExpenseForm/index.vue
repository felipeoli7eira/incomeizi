<template>
    <div id="add-expense-form-component">
        <button type="button" class="btn btn-primary diver-step-2--register-expense-button" @click="openFormDialog">
            <Icon name="lucide:list-plus" class="icon" />
        </button>

        <dialog ref="formDialog" id="createExpenseDialog" class="modal">
            <div class="modal-box">
                <h3 class="text-lg font-bold">Cadastro</h3>
                <p class="pb-4">Cadastre uma despesa, receita ou anotação</p>

                <label v-show="itemType !== 'note'" class="mt-3 input w-full flex items-center gap-2 text-sm">
                    Valor: <input v-model="amountModelInput" v-money="moneySettings" type="text" name="amount" class="grow text-sm" placeholder="Ex.: 1200,00" />
                </label>
                <span v-if="amountErrorMessage.length" role="alert" class="text-red-500 text-sm mb-3">
                    {{ amountErrorMessage }}
                </span>

                <VeeForm class="mt-3" @submit="create" :validation-schema="validationSchema" :initial-values="{ calculate: 'y' }">
                    <label class="input w-full flex items-center gap-2 text-sm">
                        Nome: <VeeField name="name" type="text" class="grow text-sm" />
                    </label>

                    <VeeErrorMessage name="name" class="m-0 text-red-500 text-sm" />

                    <label class="mt-3 input w-full flex items-center gap-2 text-sm">
                        Descrição: <VeeField name="details" type="text" class="grow text-sm w-full" />
                    </label>

                    <VeeErrorMessage name="details" class="m-0 text-red-500 text-sm" />

                    <label v-show="itemType !== 'note'" class="mt-4 flex items-center justify-between gap-3 text-sm cursor-pointer">
                        <span>Considerar no cálculo</span>
                        <VeeField name="calculate" type="checkbox" value="y" unchecked-value="n" role="switch" class="toggle toggle-primary" />
                    </label>

                    <VeeErrorMessage v-if="itemType !== 'note'" name="calculate" class="m-0 text-red-500 text-sm" />

                    <VeeField v-model="itemType" as="select" name="type" aria-label="Tipo de item" class="mt-3 select select-bordered w-full text-sm">
                        <option disabled selected value="">Tipo de item</option>
                        <option value="expense">Despesa</option>
                        <option value="income">Receita</option>
                        <option value="note">Anotação</option>
                    </VeeField>
                    <VeeErrorMessage name="type" class="m-0 text-red-500 text-sm" />


                    <button type="submit" class="btn btn-primary w-full mt-3">Salvar</button>
                </VeeForm>

                <div class="modal-action">
                    <form method="dialog" class="space-x-1">
                        <button type="submit" class="btn btn-ghost">Fechar</button>
                    </form>
                </div>
            </div>
        </dialog>
    </div>
</template>

<script setup lang="ts">
    import { moneySettings } from '~/plugins/v-money'
    import { validationSchema } from "./schema";
    import useCreateExpenseForm from "./useCreateExpenseForm";

    const {
        amountModelInput,
        formDialog,
        create,
        openFormDialog,
        closeFormDialog,
        amountErrorMessage,
        itemType,
    } = useCreateExpenseForm();
</script>
