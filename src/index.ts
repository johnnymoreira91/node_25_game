import { server } from "./infra/server.ts";

const port = 3001


server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
