<template>
  <!-- Server-rendered hand-drawn desk. Shown until the 3D canvas is ready,
       and as the fallback without WebGL. -->
  <svg
    viewBox="0 0 520 400"
    class="h-full w-full"
    fill="none"
    stroke-width="3"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <!-- desk mat -->
    <g stroke="#8fd8ff" opacity="0.85">
      <path d="M28 286 Q150 276 262 284 T492 282 L496 356 Q380 366 250 360 T24 358 Z" />
      <path d="M34 292 Q160 284 264 290 T488 288" opacity="0.4" />
    </g>

    <!-- plant -->
    <g stroke="#9bffd8">
      <path d="M62 302 L72 352 Q86 358 102 352 L112 302" />
      <path d="M64 302 Q87 294 110 302" />
      <path d="M87 300 Q82 268 64 250" />
      <path d="M87 300 Q90 262 108 238" />
      <path d="M87 298 Q88 252 86 218" />
      <path d="M86 220 Q70 236 64 250 Q78 256 86 242" />
      <path d="M88 220 Q104 232 108 240 Q96 250 88 238" />
      <path d="M86 222 Q72 210 62 214 Q68 228 84 232" />
    </g>

    <!-- laptop -->
    <g stroke="#ff9ecf">
      <path d="M152 258 L170 112 Q172 104 182 104 L330 104 Q340 104 341 113 L356 258" />
      <path d="M157 256 L175 118 Q177 112 184 112 L328 112 Q336 112 337 119 L351 256" opacity="0.4" />
      <path d="M126 258 Q200 250 250 256 T382 256 L394 274 Q260 284 116 274 Z" stroke="#9bffd8" />
    </g>
    <g stroke-width="2.6">
      <path d="M198 136 H280" stroke="#9bffd8" />
      <path d="M198 154 H316" stroke="#ffe58a" />
      <path d="M198 172 H254" stroke="#b9a4ff" />
      <path d="M198 190 H302" stroke="#ff9ecf" />
      <path d="M198 208 H238" stroke="#8fd8ff" />
      <path d="M198 226 H286" stroke="#9bffd8" />
    </g>
    <g stroke="#9bffd8" stroke-width="2.4" opacity="0.8">
      <path d="M170 264 L358 262" />
      <path d="M158 270 L368 269" />
    </g>

    <!-- mug + steam -->
    <g stroke="#b9a4ff">
      <path d="M392 282 Q392 322 414 326 Q436 322 436 282" />
      <path d="M392 284 Q414 276 436 284" />
      <path d="M436 290 Q452 292 450 306 Q448 318 434 316" />
      <path d="M405 270 Q398 258 406 246" stroke="#8fd8ff" stroke-width="2.6" />
      <path d="M420 268 Q427 256 419 242" stroke="#8fd8ff" stroke-width="2.6" />
    </g>

    <!-- notebook -->
    <g stroke="#ffe58a" transform="rotate(-9 452 338)">
      <path d="M412 292 Q450 282 492 288 L496 372 Q456 380 414 374 Z" />
      <path d="M420 300 Q452 292 486 296 L489 364 Q458 372 422 366 Z" opacity="0.45" />
      <path d="M430 316 H472" stroke="#ff9ecf" stroke-width="2.6" />
      <path d="M430 330 H462" stroke="#9bffd8" stroke-width="2.6" />
      <path d="M430 344 H470" stroke="#8fd8ff" stroke-width="2.6" />
      <path d="M448 290 L448 372" stroke="#ff9ecf" stroke-width="2.6" opacity="0.8" />
    </g>

    <!-- sparkles -->
    <g stroke="#ffe58a" stroke-width="2.6">
      <path d="M128 70 l0 16 M120 78 l16 0" />
      <path d="M398 62 l0 18 M389 71 l18 0" />
    </g>
    <g stroke="#b9a4ff" stroke-width="2.6">
      <path d="M466 132 l0 12 M460 138 l12 0" />
    </g>
    <path d="M246 388 Q262 380 280 386" stroke="#ff9ecf" stroke-width="3" />

    <text
      x="260"
      y="394"
      text-anchor="middle"
      class="font-hand"
      font-size="22"
      fill="#8fd8ff"
      stroke="none"
    >my desk, roughly</text>
  </svg>
</template>
