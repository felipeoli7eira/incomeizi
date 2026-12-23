<template>
    <div class="h-screen max-h-screen w-screen overflow-y-auto">
        <Toaster />
        <div class="max-w-[1536px] mx-auto p-4">
            <Header />

            <NuxtPage />

            <div class="mt-10 flex justify-center">
                <nav>
                    <a href="https://github.com/felipeoli7eira" target="_blank">
                        <Icon name="lucide:github" class="icon" />
                    </a>
                </nav>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { Toaster } from '@steveyuowo/vue-hot-toast'
import '@steveyuowo/vue-hot-toast/vue-hot-toast.css'

import "driver.js/dist/driver.css"

import { useIncomeStore } from "~/stores/income";

const incomeStore = useIncomeStore();
void incomeStore.load();
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

html {
    font-family: "Inter", system-ui, -apple-system, sans-serif;
}

.icon {
    font-size: 1.1rem;
}
</style>
