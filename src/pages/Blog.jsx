import PageHero from '../components/PageHero.jsx';

export default function Blog() {
  return (
    <>
      <PageHero title="Blog" description="Technology articles and company updates." />
      <section className="container section">
        <h2>Latest articles</h2>
        <p>Articles will be added as the website develops.</p>
      </section>
    </>
  );
}
