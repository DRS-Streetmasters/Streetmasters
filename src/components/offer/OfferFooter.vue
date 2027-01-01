<template>
  <footer class="w-full border-t border-white/5 bg-stone-950 px-6 py-10 md:px-8 md:py-12">
    <div class="mx-auto flex max-w-screen-2xl flex-col items-center justify-between gap-8 lg:flex-row">
      <span class="font-headline text-xl font-bold tracking-tighter text-white uppercase">Streetmasters</span>
      <p class="order-3 text-center font-body text-xs leading-relaxed text-stone-500 md:text-sm lg:order-2 lg:text-left">
        © 2024–{{ new Date().getFullYear() }} Streetmasters Performance Detailing. All Rights Reserved.
      </p>
      <p class="order-4 text-center font-body text-[10px] leading-relaxed tracking-wide text-stone-500 md:text-xs lg:order-2 lg:text-left">
        BTW: BE0753461752
      </p>
      <div class="order-2 flex flex-wrap justify-center gap-4 font-body text-xs md:gap-8 md:text-sm lg:order-3">
        <a class="text-stone-500 transition-colors hover:text-primary" href="#">Privacy Policy</a>
        <a class="text-stone-500 transition-colors hover:text-primary" href="#">Voorwaarden</a>
        <a class="text-stone-500 transition-colors hover:text-primary" href="#">Contact</a>
      </div>
    </div>
  </footer>
</template>
