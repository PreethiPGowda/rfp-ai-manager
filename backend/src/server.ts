import { createApp } from './app';
import { config } from './common/config/env';

const app = createApp();
const { port } = config

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
