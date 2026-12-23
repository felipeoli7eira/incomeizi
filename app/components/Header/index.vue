<template>
    <header class="flex flex-col md:flex-row justify-between items-end md:items-center gap-3">
        <Balance />

        <div class="flex gap-x-1">
            <CreateExpenseForm />
            <Settings />
            <PreferColorSchema />
            <DisplaySettings />
        </div>
    </header>
</template>
