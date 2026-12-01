const Home = () => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
      <h1 className="text-4xl font-semibold tracking-tight text-slate-900">Blogs app</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        An example app for{" "}
        <a className="font-medium text-indigo-600 underline-offset-4 hover:underline" href="https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-nextjs">
          Full Stack Open Next.js
        </a>
      </p>
      <p className="mt-6 text-sm text-slate-500">
        See{" "}
        <a className="text-indigo-600 underline-offset-4 hover:underline" href="https://github.com/fullstack-hy2020/nextjs-notes">
          https://github.com/fullstack-hy2020/nextjs-notes
        </a>{" "}
        for the source code
      </p>
    </div>
  )
}
export default Home
