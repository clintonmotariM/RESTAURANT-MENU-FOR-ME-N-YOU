import { createRouter } from "./middleware";
import { menuRouter } from "./routers/menu";
import { sessionRouter } from "./routers/session";
import { orderRouter } from "./routers/order";
import { waiterRouter } from "./routers/waiter";
import { kdsRouter } from "./routers/kds";
import { managerRouter } from "./routers/manager";

export const appRouter = createRouter({
  menu: menuRouter,
  session: sessionRouter,
  order: orderRouter,
  waiter: waiterRouter,
  kds: kdsRouter,
  manager: managerRouter,
});

export type AppRouter = typeof appRouter;
