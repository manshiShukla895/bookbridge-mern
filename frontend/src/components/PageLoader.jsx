function PageLoader({ message = "Loading..." }) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center gap-4 text-center">
      <div className="h-14 w-14 animate-spin rounded-full border-4 border-brand-100 border-t-brand-500" />
      <p className="text-sm font-medium text-slate-500">{message}</p>
    </div>
  );
}

export default PageLoader;
