import { getMenuData } from "./queries"

export type MenuDataType = Awaited<ReturnType<typeof getMenuData>>
