

import { getVideos } from "@/lib/getVideos";
import TayartawClient from "./TayartawClient";


export default async function Page() {
  const allVideos = await getVideos();
  return <TayartawClient videos={allVideos} />;
}

