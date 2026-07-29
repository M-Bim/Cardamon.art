<template>
  <div class="max-lg:collapse bg-base-200 lg:mb-48 shadow-sm w-full rounded-md">
  <input id="navbar-1-toggle" class="peer hidden" type="checkbox" />
  <label for="navbar-1-toggle" class="fixed inset-0 hidden max-lg:peer-checked:block"></label>
  <div class="collapse-title navbar">
    <div class="navbar-start">
      <label for="navbar-1-toggle" class="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
      </label>
      <button class="btn btn-ghost text-xl">
        <NuxtLink to="/" class="btn btn-ghost text-xl">Cardamon.Art</NuxtLink>
      </button>
    </div>
    <div class="navbar-center hidden lg:flex">
      <ul class="menu menu-horizontal px-1">
        <li><NuxtLink to="/">Home</NuxtLink></li>
        <li><NuxtLink to="/art">Art</NuxtLink></li>
        <li><NuxtLink to="/comics">Comics</NuxtLink></li>
        <li><NuxtLink to="/animations">Animations</NuxtLink></li>
        <li><NuxtLink to="/characters">Characters</NuxtLink></li>
        <li><NuxtLink to="/blog">Blog</NuxtLink></li>
        <li><NuxtLink to="/about">About</NuxtLink></li>
        <li><NuxtLink to="/contact">Contact</NuxtLink></li>
      </ul>
    </div>
    
  </div>

  <div class="collapse-content lg:hidden z-1">
    <ul class="menu">
      <ul class="menu menu-horizontal px-1">
        <li><NuxtLink to="/art">Art</NuxtLink></li>
        <li><NuxtLink to="/comics">Comics</NuxtLink></li>
        <li><NuxtLink to="/animations">Animations</NuxtLink></li>
        <li><NuxtLink to="/characters">Characters</NuxtLink></li>
        <li><NuxtLink to="/blog">Blog</NuxtLink></li>
        <li><NuxtLink to="/about">About</NuxtLink></li>
        <li><NuxtLink to="/contact">Contact</NuxtLink></li>
      </ul>
    </ul>
  </div>
</div>
</template>