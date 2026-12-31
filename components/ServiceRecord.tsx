import Timeline from './Timeline';

export default function ServiceRecord() {
  return (
    <section id="record" className="shell flex flex-col gap-12 py-24">
      <h2 className="section-title">Service record</h2>
      <Timeline />
      <div className="grid gap-x-14 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        <article className="flex flex-col gap-3.5">
          <div>
            <h3 className="record-title">Software Engineer, eHealth</h3>
            <p>E-commerce team, January 2022 to January 2023</p>
          </div>
          <ul className="flex list-disc flex-col gap-2 pl-[18px]">
            <li>
              Reusable UI components and widgets in Vue.js and Tailwind CSS,
              across several company web apps
            </li>
            <li>Frontend features with Vue.js and GraphQL</li>
            <li>
              A/B tests in Adobe Target, measured on engagement and enrollment
            </li>
            <li>Shared component architecture for consistent, reusable UI</li>
          </ul>
        </article>
        <article className="flex flex-col gap-3.5">
          <div>
            <h3 className="record-title">College Math &amp; CS Tutor</h3>
            <p>October 2023 to present</p>
          </div>
          <p>
            Mathematics and programming, taught through structured lessons and
            hands-on exercises. I help students debug their code and solve
            problems on their own.
          </p>
        </article>
        <article className="flex flex-col gap-3.5">
          <h3 className="record-title">San Jose State University</h3>
          <p>
            <strong>MS, Software Engineering</strong>
            <br />
            January 2020 to December 2021, GPA 3.7
          </p>
          <p>
            <strong>BS, Computer Engineering</strong>
            <br />
            September 2015 to December 2019, GPA 3.6
          </p>
        </article>
      </div>
    </section>
  );
}
