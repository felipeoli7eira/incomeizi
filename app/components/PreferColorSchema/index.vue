<template>
    <ClientOnly>
        <div id="colorMode-component">
            <button class="btn btn-primary diver-step-4--change-theme-button" type="button" onclick="preferColorScheaDialog.showModal()">
                <Icon name="lucide:paint-roller" class="icon" />
            </button>

            <dialog id="preferColorScheaDialog" class="modal">
                <div class="modal-box">
                    <h3 class="text-lg font-bold">Tema do aplicativo</h3>
                    <p class="mb-5">Selecione entre os temas disponíveis</p>

                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        <button class="btn" type="button" :class="{'btn-active': colorMode.preference === 'light'}" @click="setPreferColorSchema('light')">
                            <Icon name="lucide:sun" class="icon" /> Claro
                        </button>
                        <button class="btn" :class="{'btn-active': colorMode.preference === 'dark'}" type="button" @click="setPreferColorSchema('dark')">
                            <Icon name="lucide:moon" class="icon" /> Escuro
                        </button>
                        <button class="btn" :class="{'btn-active': colorMode.preference === 'system'}" type="button" @click="setPreferColorSchema('system')">
                            <Icon name="lucide:user" class="icon" /> Sistema
                        </button>
                        <button v-for="theme in themes" :key="theme" class="btn capitalize" :class="{ 'btn-active': colorMode.preference === theme }" type="button" @click="setPreferColorSchema(theme)">
                            {{ theme }}
                        </button>
                    </div>

                    <div class="modal-action">
                        <form method="dialog">
                            <button type="submit" class="btn btn-ghost">Fechar</button>
                        </form>
                    </div>
                </div>
            </dialog>
        </div>
    </ClientOnly>
</template>

<script lang="ts" setup>
    import { getData, setData } from 'nuxt-storage/local-storage'

    const LOCALSTORAGE_PREFER_COLOR_SCHEMA_KEY_APP = 'INCOMEIZI_COLOR_SCHEMA_PREFERENCE'
    const colorMode = useColorMode()
    const themes = [
        'cupcake', 'bumblebee', 'emerald', 'corporate', 'synthwave', 'retro',
        'cyberpunk', 'valentine', 'halloween', 'garden', 'forest', 'aqua',
        'lofi', 'pastel', 'fantasy', 'wireframe', 'black', 'luxury', 'dracula',
        'cmyk', 'autumn', 'business', 'acid', 'lemonade', 'night', 'coffee',
        'winter', 'dim', 'nord', 'sunset', 'caramellatte', 'abyss', 'silk',
    ]

    function onMountedHandler(): void {
        let storedPreference = getData(LOCALSTORAGE_PREFER_COLOR_SCHEMA_KEY_APP)

        if (storedPreference === null) {
            storedPreference = 'system'
        }

        setPreferColorSchema(storedPreference)
    }

    function setPreferColorSchema(preference: string): void {
        colorMode.preference = preference

        setData(LOCALSTORAGE_PREFER_COLOR_SCHEMA_KEY_APP, preference, 325 * 2, 'd')
    }

    function updateBrowserThemeColor(): void {
        const color = getComputedStyle(document.documentElement).getPropertyValue('--color-base-100').trim()
        const context = document.createElement('canvas').getContext('2d')
        const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
        if (!color || !context || !meta) return

        context.fillStyle = color
        context.fillRect(0, 0, 1, 1)
        const [red, green, blue] = context.getImageData(0, 0, 1, 1).data
        meta.content = `rgb(${red}, ${green}, ${blue})`
    }

    watchEffect(() => {
        if (import.meta.client) {
            document.documentElement.dataset.theme = colorMode.preference === 'system' ? colorMode.value : colorMode.preference
            requestAnimationFrame(updateBrowserThemeColor)
        }
    })

    onMounted(onMountedHandler)
</script>
