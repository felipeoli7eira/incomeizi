<template>
    <ClientOnly>
        <div id="balance-component" class="w-full flex items-center gap-2">
            <h1 class="text-lg">
                {{ displayPreferences.showBalance ? formatToMonetaryString(expensesStore.balance) :
                    maskMonetaryString(expensesStore.balance) }}
            </h1>
        </div>
    </ClientOnly>
</template>

<script setup lang="ts">
import { useExpensesStore } from '~/stores/expenses'
import { formatToMonetaryString, maskMonetaryString } from '~/helpers/parsers'
import { useDisplayPreferencesStore } from '~/stores/displayPreferences'
const expensesStore = useExpensesStore()
const displayPreferences = useDisplayPreferencesStore()
</script>
