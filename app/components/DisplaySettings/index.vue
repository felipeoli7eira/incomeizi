<template>
    <div>
        <button type="button" class="btn btn-primary" aria-label="Configurações de exibição" title="Configurações de exibição" @click="settingsDialog?.showModal()">
            <Icon name="lucide:settings" class="icon" />
        </button>

        <dialog ref="settingsDialog" class="modal">
            <div class="modal-box">
                <h3 class="text-lg font-bold">Configurações de exibição</h3>
                <div class="mt-5 space-y-4">
                    <label class="flex cursor-pointer items-center justify-between gap-4 text-sm">
                        <span>Exibir o saldo restante</span>
                        <input v-model="displayPreferences.showBalance" type="checkbox" role="switch" class="toggle toggle-primary" />
                    </label>
                    <label class="flex cursor-pointer items-center justify-between gap-4 text-sm">
                        <span>Exibir os valores da lista de itens</span>
                        <input v-model="displayPreferences.showItemValues" type="checkbox" role="switch" class="toggle toggle-primary" />
                    </label>
                </div>
                <div class="modal-action">
                    <form method="dialog"><button type="submit" class="btn btn-ghost">Fechar</button></form>
                </div>
            </div>
        </dialog>
    </div>
</template>

<script setup lang="ts">
import { useDisplayPreferencesStore } from '~/stores/displayPreferences'

const displayPreferences = useDisplayPreferencesStore()
const settingsDialog = ref<HTMLDialogElement | null>(null)
</script>
