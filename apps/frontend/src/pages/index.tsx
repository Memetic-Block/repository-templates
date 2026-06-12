import { h } from '../jsx/jsx-runtime';
import { Layout } from '../layout';

export default () => (
  <Layout title="Home">
    <h1 class="text-2xl font-bold">Repository template</h1>
    <p class="mt-2">NestJS + HTMX on Bun. The button below fetches a fragment from the backend.</p>
    <button
      class="mt-4 cursor-pointer rounded border border-gray-300 px-4 py-2 hover:bg-gray-100"
      hx-get="/api/hello"
      hx-target="#greeting"
      hx-swap="innerHTML"
    >
      Greet
    </button>
    <div id="greeting" class="mt-4"></div>
  </Layout>
);
