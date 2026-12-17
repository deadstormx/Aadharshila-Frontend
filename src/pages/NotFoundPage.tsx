import ButtonLink from "../components/common/ButtonLink";

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1>
        This path has not
        <br />
        been built yet.
      </h1>
      <ButtonLink to="/">Return home</ButtonLink>
    </section>
  );
}
