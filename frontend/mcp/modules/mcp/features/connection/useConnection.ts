import { useState } from "react";
import type { Client } from "../../configs/clients";
export function useConnection() {
  const [selected, select] = useState<Client>();
  const [open, setOpen] = useState(false);
  function connect(client?: Client) {
    select(client);
    setOpen(true);
  }
  return { connect, dialog: { selected, select, open, setOpen } };
}
