import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NetworkError = () => {
  return (
    <div className="page-shell min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="container max-w-md mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
              <Loader2 className="h-10 w-10 animate-spin" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Loading page...</h2>
              <p className="mt-2 text-muted-foreground">Please wait while we fetch the content.</p>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NetworkError;
