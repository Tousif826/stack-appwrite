import { env } from "@/app/env";

import { Avatars,Storage,Databases, Client,Users } from "node-appwrite";

let client = new Client();

client
    .setEndpoint(env.appwriteEndpoint)
    .setProject(env.appwriteProjectId)
    .setKey(env.appwriteApiKey)
    .setSelfSigned(true)
;

const users = new Users(client);
const avatars = new Avatars(client);
const storage = new Storage(client);
const databases = new Databases(client);
export { client, users, avatars, storage, databases };