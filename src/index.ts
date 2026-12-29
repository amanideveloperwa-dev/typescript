import type { User } from "@/models/user.js";
import { addUser, getUsers} from "./services/UserService.js";
import { formatName } from "./utils/formatName.js";

const user: User = {
    id: 1,
    name: formatName("name"),
    email: "ali@example.com"
};

addUser(user);

console.log(getUsers());