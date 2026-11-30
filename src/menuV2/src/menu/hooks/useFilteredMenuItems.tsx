import { useEffect, useState } from "react";
import { MenuItem } from "../types/menuItem";
import useMenuItems from "./useMenuItems";
import { CountConf } from "../types/countConf";

const useFilteredMenuItems = (countConf?: CountConf) => {
  const items = useMenuItems(countConf);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    const roles = countConf?.authorities ?? [];
    const rolePermissions = {
      ROLE_ADMINISTRATOR: ["conversations", "training", "analytics", "services", "knowledge-center", "settings"],
      ROLE_SERVICE_MANAGER: ["training", "services"],
      ROLE_CUSTOMER_SUPPORT_AGENT: ["conversations"],
      ROLE_CHATBOT_TRAINER: ["training"],
      ROLE_ANALYST: ["analytics"],
    };

    let permissions = new Set();

    roles.forEach((role) => {
      if (rolePermissions[role]) {
        rolePermissions[role].forEach((permission: any) => permissions.add(permission));
      }
    });

    const filteredItems = items.filter((item: any) => {
      return permissions.has(item.id);
    });

    setMenuItems(filteredItems ?? []);
  }, [items, countConf?.authorities]);

  return menuItems;
}

export default useFilteredMenuItems;
