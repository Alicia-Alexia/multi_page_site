export default function Footer() {
  return (
    <footer className="bg-slate-800 text-slate-400 p-4 text-center mt-auto">
      <p className="text-sm">
        &copy; {new Date().getFullYear()} Desafio React Router. Todos os direitos reservados.
      </p>
    </footer>
  );
}