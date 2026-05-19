
<template>
    <h1>Hello App!</h1>
    <p>
      <strong>Current route path:</strong> {{ $route.fullPath }}
    </p>
    <nav>
      //наши компоненты роказывают по какому адрему будет переход to="/" to="/about"
      <RouterLink to="/">Go to Home</RouterLink>
      <RouterLink to="/about">Go to About</RouterLink>
      <RouterLink to="/contact">Go to Contact</RouterLink>
    <RouterLink to="/contact/inside">Go to Inside</RouterLink>
    </nav>
    <main>
      // в данном компоненте буду отображаться sfc, который будет настроен
      //  и по определенному маршруту  отображать необходмый компонент
      <RouterView />
    </main>
  </template>


