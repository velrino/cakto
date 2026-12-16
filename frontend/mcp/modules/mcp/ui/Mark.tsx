import { basePath } from "@/lib/basePath";
import Image from "next/image";
import type { Client } from "../configs/clients";
export default function Mark({ client }: { client: Client }) {
  return (
    <Image
      src={basePath + "/" + client.icon + ".svg"}
      className="size-7"
      width={28}
      height={28}
      alt=""
    />
  );
}
