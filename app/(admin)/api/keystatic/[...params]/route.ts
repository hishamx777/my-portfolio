import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";
import { editorEnabled } from "../../../editor-enabled";

const handler = makeRouteHandler({ config });
const notFound = () => new Response("Not found", { status: 404 });

// On the live site the editor API only works once GitHub mode is set up.
export const GET = editorEnabled ? handler.GET : notFound;
export const POST = editorEnabled ? handler.POST : notFound;
