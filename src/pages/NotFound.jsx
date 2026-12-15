import DataField from "../components/DataField";

const NotFound = () => {
  return (
    <main className="relative flex min-h-[100svh] items-center">
      <DataField />
      <div className="shell relative z-10">
        <p className="text-muted">error 404</p>
        <h1 className="mt-4 text-[2.75rem] lowercase leading-none sm:text-[4.125rem]">
          señal perdida
          <span aria-hidden="true" className="ml-2 inline-block h-[0.72em] w-[0.42em] animate-caret bg-signal" />
        </h1>
        <p className="mt-6 max-w-[48ch] text-muted">
          Esta página no existe o se ha movido.
        </p>
        <a href="/" className="control control-signal mt-10">
          <span aria-hidden="true">&gt;</span> volver al inicio
        </a>
      </div>
    </main>
  );
};

export default NotFound;
