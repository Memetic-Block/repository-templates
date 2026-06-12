import { h } from '../jsx/jsx-runtime';
import { Layout } from '../layout';

export default () => (
  <Layout title="Home">
    <h1>Repository template</h1>
    <p>NestJS + HTMX on Bun. The button below fetches a fragment from the backend.</p>
    <button hx-get="/api/hello" hx-target="#greeting" hx-swap="innerHTML">
      Greet
    </button>
    <div id="greeting"></div>
  </Layout>
);
