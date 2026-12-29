<template>
  <div class="relative min-h-screen bg-black text-ink selection:bg-pink selection:text-black">
    <ClientOnly>
      <DoodleRain />
    </ClientOnly>
    <ClientOnly>
      <IntroCurtain />
    </ClientOnly>
    <NuxtPage />
  </div>
</template>
