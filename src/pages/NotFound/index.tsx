
import { Link } from "react-router-dom";
import { Home, ArrowLeft, Search, Compass } from "lucide-react";

const NotFound = () => {
    return (
        <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-white px-6 py-12 text-slate-900">

            {/* BACKGROUND DECORATION */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-500/5 blur-3xl" />

            <div className="relative z-10 w-full max-w-sm text-center">

                {/* ILLUSTRATION */}
                <div className="relative mx-auto mb-8 flex h-48 w-48 items-center justify-center">

                    <div className="absolute inset-0 rounded-full border border-dashed border-slate-200" />

                    <div className="absolute inset-4 rounded-full bg-blue-50" />

                    <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-blue-100 bg-white shadow-xl shadow-blue-100/50">
                        <Search className="h-12 w-12 text-blue-600" strokeWidth={1.5} />

                        <span className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-100 bg-white shadow-md">
                            <span className="text-sm font-bold text-blue-600">?</span>
                        </span>
                    </div>

                    <span className="absolute right-5 top-8 h-3 w-3 rounded-full bg-blue-500" />
                    <span className="absolute bottom-8 left-5 h-2.5 w-2.5 rounded-full bg-indigo-400" />
                    <span className="absolute bottom-5 right-12 h-2 w-2 rounded-full bg-slate-300" />

                    <div className="absolute -left-2 top-12 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-100 bg-white shadow-sm">
                        <Compass className="h-4 w-4 text-slate-400" />
                    </div>
                </div>

                {/* ERROR CODE */}
                <div className="relative">
                    <h1 className="text-[100px] leading-none font-black tracking-tighter text-blue-600">
                        404
                    </h1>
                    <span className="absolute -right-1 top-2 rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold tracking-widest text-blue-600">
                        ERROR
                    </span>
                </div>

                {/* CONTENT */}
                <div className="mt-6 space-y-3">
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                        Page Not Found!
                    </h2>

                    <p className="mx-auto max-w-xs text-sm leading-6 text-slate-500">
                        Sorry, we couldn't find the page you're looking for. The link may be broken or the page may have been removed.
                    </p>
                </div>

                {/* ACTION BUTTONS */}
                <div className="mt-9 flex flex-col gap-3">

                    <Link
                        to="/"
                        className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-600/30 active:translate-y-0"
                    >
                        <Home className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
                        Back to Home
                    </Link>

                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Go Back
                    </button>

                </div>

                {/* FOOTER */}
                <div className="mt-12 flex items-center justify-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    <p className="text-xs font-medium tracking-wide text-slate-400">
                        PAGE DOESN'T EXIST
                    </p>
                </div>

            </div>
        </main>
    );
};

export default NotFound;
