# VySweets — Landing page

Landing page responsiva da VySweets (pudins artesanais), feita em Angular (standalone + SCSS).

## Estrutura

```
src/
├── styles/                    # variáveis e mixins de breakpoint (SCSS)
└── app/
    ├── app.routes.ts          # rotas pai (lazy loading com loadChildren)
    ├── core/                  # singletons usados pelo app inteiro
    │   ├── auth/              # AuthService, modelos e guards (authGuard, permissionGuard)
    │   ├── layout/            # header e footer
    │   └── products/          # modelo e serviço de produtos
    ├── shared/components/     # componentes reutilizáveis (section-header, product-card)
    └── features/              # uma pasta por página pai
        ├── home/              # /  e  /sobre
        ├── menu/              # /cardapio  e  /cardapio/:slug
        ├── partners/          # /parceiros (mapa de parceiros + vire parceiro)
        ├── contact/           # /contato
        ├── auth/              # páginas /admin/login  e  /admin/sem-permissao
        ├── admin/             # /admin/painel  e  /admin/produtos (protegido)
        └── not-found/         # 404
```

## Rotas e lazy loading

- Cada página pai é carregada com `loadChildren` (`features/<pai>/<pai>.routes.ts`).
- Cada página filha é carregada com `loadComponent`, então só é baixada ao ser acessada.
- Para criar uma nova página pai: crie `features/<nome>/<nome>.routes.ts`, as páginas em `pages/` e registre em `app.routes.ts`.

## Permissões (guards)

- `authGuard`: exige usuário logado; senão redireciona para `/admin/login?returnUrl=...`.
- `permissionGuard`: lê `data.permissions` da rota e exige todas; senão redireciona para `/admin/sem-permissao`.
- Use `canMatch` na rota pai (o chunk nem é baixado sem permissão) e `canActivate` nas filhas.

```ts
{
  path: 'admin',
  children: [
    { path: 'login', canActivate: [guestGuard], loadComponent: ... },
    { path: 'sem-permissao', loadComponent: ... },
    {
      path: '',
      canMatch: [authGuard, permissionGuard],
      data: { permissions: ['admin:access'] },
      loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
    },
  ],
}
```

Enquanto não há backend, o login (e-mail + senha) é validado pelo endpoint mock `POST /auth/login`
(`core/api/mocks/data/users.mock.ts`):

| E-mail | Senha | Abas do painel |
| --- | --- | --- |
| `admin@vysweets.com` | `admin123` | todas |
| `equipe@vysweets.com` | `equipe123` | Visão geral, Encomendas, Mensagens |

## Painel administrativo (`/admin`)

O painel não tem link no site público: acesse digitando `/admin` na URL. Sem login, você vai para
`/admin/login`; já logado, `/admin/login` leva direto ao painel.

| Aba | Rota | Permissão |
| --- | --- | --- |
| Visão geral | `/admin/painel` | `admin:access` |
| Encomendas (lista, filtro e status) | `/admin/encomendas` | `orders:manage` |
| Produtos (criar, editar, excluir) | `/admin/produtos` | `products:manage` |
| Mensagens do contato | `/admin/mensagens` | `messages:manage` |
| Parceiros (cadastro com localização no mapa) | `/admin/parceiros` | `partners:manage` |
| Conteúdo do site (textos, contatos e seções da página inicial) | `/admin/conteudo` | `content:manage` |

O painel tem layout próprio (sem header/footer do site). As abas sem permissão ficam ocultas e também
são bloqueadas pelo `permissionGuard`.

## Camada de API (mock)

Ainda não há backend: as requisições passam pelo `HttpClient` normalmente e um interceptor responde com dados estáticos.

```
src/environments/environment.ts      # baseUrl, useMocks e atraso simulado
src/app/core/api/
├── provide-api.ts                   # provideApi(): HttpClient + interceptors (equivalente a um "ApiModule")
├── api-client.ts                    # get/post/put/delete com o baseUrl
├── api-error.ts                     # formato único de erro (ApiError)
├── interceptors/
│   ├── auth-token.interceptor.ts    # envia o token da sessão; 401 faz logout
│   ├── http-error.interceptor.ts    # converte qualquer erro HTTP em ApiError
│   └── mock-api.interceptor.ts      # responde com os mocks quando useMocks = true
└── mocks/
    ├── data/                        # dados iniciais (produtos, usuários, conteúdo do site)
    ├── mock-database.ts             # "banco" mock salvo no localStorage (vysweets.mock-db)
    ├── routes/                      # endpoints falsos por domínio (auth, products, orders...)
    └── mock-routes.ts               # junta todas as rotas mock
```

- Services por domínio usam o `ApiClient`: `ProductService`, `OrderService`, `ContactService`.
- `CartStore` (`BehaviorSubject`) compartilha a encomenda entre cardápio, header e checkout.
- `toLoadState()` (`shared/rxjs`) transforma uma requisição em `loading | success | error` para o template.
- **Quando a API existir:** ajuste `baseUrl` e coloque `useMocks: false` em `environment.ts`. Nada nas telas muda.
- Encomendas, mensagens, produtos e conteúdo editados no painel ficam salvos no `localStorage` do navegador. Para voltar aos dados iniciais, apague a chave `vysweets.mock-db`.
- Para criar um endpoint fake novo, adicione uma entrada no arquivo do domínio em `mocks/routes/`.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Mapa de parceiros

O mapa usa [Leaflet](https://leafletjs.com) com os tiles do OpenStreetMap, sem chave de API. O componente fica em `shared/components/partner-map`. Para cadastrar um parceiro, abra `/admin/parceiros`, clique em "Novo parceiro" e marque a localização clicando no mapa.

O botão do WhatsApp em `/parceiros` usa o telefone cadastrado em "Conteúdo do site". Se o site tiver muito tráfego, troque os tiles por um provedor dedicado (MapTiler, Stadia etc.), conforme a política de uso do OpenStreetMap.

## Seções da página inicial

Em `/admin/conteudo`, a área "Seções da página inicial" liga ou desliga as seções Cardápio, Sobre, Parceiros e Contato, que aparecem na tela Início abaixo do topo. A lista e a ordem ficam em `HOME_SECTIONS` (`core/site-content/site-content.model.ts`). Cada seção é um componente em `features/home/components/` e é carregada com `@defer (on viewport)`. Assim, o mapa (Leaflet) só é baixado quando a seção Parceiros está ligada e aparece na tela.
