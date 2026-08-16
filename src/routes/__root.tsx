import { Outlet, createRootRoute } from '@tanstack/react-router'

import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'

import { TanStackDevtools } from '@tanstack/react-devtools'

// import '../styles.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'


import { CartProvider } from '#/context/CartContext'




const queryClient = new QueryClient()


export const Route = createRootRoute({
  component: RootComponent,
})


function RootComponent() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <Outlet />
        <TanStackDevtools
          config={{ position: 'bottom-right' }}
          plugins={[
            {
              name: 'TanStack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
      </CartProvider>
    </QueryClientProvider>
  )
}
