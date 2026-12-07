import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, Search, } from "lucide-react";

const NotFound = () => {
    return (
        <main className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
            <div className="w-full max-w-2xl text-center">

                {/* Illustration */}
                <div className="relative mx-auto mb-8 flex h-48 w-48 items-center justify-center rounded-full bg-primary/5">
                    <div className="absolute inset-4 rounded-full border border-dashed border-primary/20" />

                    <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-primary/10 shadow-inner">
                        <Search className="h-16 w-16 text-primary" />
                    </div>

                    <span className="absolute right-5 top-5 h-4 w-4 rounded-full bg-destructive" />
                    <span className="absolute bottom-7 left-2 h-3 w-3 rounded-full bg-primary" />
                </div>

                {/* ERROR CODE */}
                <h1 className="text-8xl font-extrabold tracking-tighter text-primary sm:text-9xl">
                    404
                </h1>

                {/* TITLE */}
                {/* Content */}
                <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                    Oops! Page Not Found
                </h2>

                {/* DESCRIPTION */}
                <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
                    The page you're looking for doesn't exist or may have been moved.
                    Don't worry, you can find your way back.
                </p>

                {/* ACTIONS */}
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">

                    {/* GO HOME */}
                    <Button asChild size="lg" className="w-full sm:w-auto h-12 sm:h-10 cursor-pointer">
                        <Link to="/">
                            <Home className="mr-1 h-4 w-4" />
                            Back to Home
                        </Link>
                    </Button>

                    {/* GO BACK */}
                    <Button
                        variant="outline"
                        size="lg"
                        className="w-full sm:w-auto h-12 sm:h-10 cursor-pointer"
                        onClick={() => window.history.back()}
                    >
                        <ArrowLeft className="mr-1 h-4 w-4" />
                        Go Back
                    </Button>
                </div>
            </div>
        </main>
    );
};

export default NotFound;
