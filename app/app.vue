<template>
  <NuxtPwaManifest />
  <NuxtLayout name="default">
    <NuxtRouteAnnouncer />
  </NuxtLayout>
  <ClientOnly>
    <div v-if="$pwa?.needRefresh" class="fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-lg items-center justify-between gap-3 rounded-lg bg-base-200 p-4 shadow-xl" role="status">
      <span>Uma nova versão do Incomeizi está disponível.</span>
      <button type="button" class="btn btn-primary btn-sm" @click="$pwa.updateServiceWorker()">Atualizar</button>
    </div>
  </ClientOnly>
</template>
