import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-warmWhite flex items-center justify-center px-4">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="text-8xl lg:text-9xl font-heading text-deepBrown/10 select-none">
            404
          </div>
          <div className="relative -mt-20 lg:-mt-24">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-softBeige/50 flex items-center justify-center">
              <span className="text-5xl">🧘</span>
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-2xl lg:text-3xl font-heading text-deepBrown mb-4"
        >
          Page Not Found
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-muted-foreground mb-8 max-w-md mx-auto font-body"
        >
          The page you're looking for seems to have wandered off into the Himalayas.
          Let's get you back to safety.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-3 bg-gold text-charcoal px-8 py-4 rounded-lg font-body font-semibold text-sm tracking-wide hover:bg-gold-light transition-all duration-300 shadow-gold-sm"
          >
            <Home size={18} />
            <span>Return Home</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
