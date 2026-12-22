
const routes = [
  {
    path: '/formulario-pre-checkin/:hotel/:reserva/:accion',
    component: () => import('pages/formularioPreCheckin.vue')
  },
  {
    path: '/formulario-pre-checkin-2/:hotel/:reserva/:accion/:nro_reserva',
    component: () => import('pages/formularioPreCheckin2.vue')
  },
  {
    path: '/formulario-enviado',
    component: () => import('pages/formularioEnviado.vue')
  },
  {
    path: '/login',
    component: () => import('pages/login.vue')
  },
  {
    path: '',
    component: () => import('layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '/', component: () => import('pages/Index.vue') },
      { path: '/INFOHoteles', component: () => import('pages/INFOHoteles.vue') },
      { path: '/ABMHoteles/:accion/:RegistroBuscado', component: () => import('pages/ABMHoteles.vue') },
      { path: '/INFOTiposDatos', component: () => import('pages/INFOTiposDatos.vue') },
      { path: '/ABMTiposDatos/:accion/:RegistroBuscado', component: () => import('pages/ABMTiposDatos.vue') },
      { path: '/INFOClavesValores', component: () => import('pages/INFOClavesValores.vue') },
      { path: '/ABMClavesValores/:accion/:RegistroBuscado', component: () => import('pages/ABMClavesValores.vue') },
      { path: '/INFOClasificaciones', component: () => import('pages/INFOClasificaciones.vue') },
      { path: '/ABMClasificaciones/:accion/:RegistroBuscado', component: () => import('pages/ABMClasificaciones.vue') }
    ]
  },
  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/Error404.vue')
  }
]

export default routes
