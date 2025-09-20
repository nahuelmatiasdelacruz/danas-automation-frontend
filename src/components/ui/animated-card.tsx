import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface AnimatedCardProps {
  className?: string;
  delay?: number;
  children: ReactNode;
}

export function AnimatedCard({ className, delay = 0, children, ...props }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay,
        ease: [0.4, 0, 0.2, 1]
      }}
    >
      <Card 
        className={cn(
          "transition-all duration-200 hover:shadow-lg hover:-translate-y-1",
          className
        )} 
        {...props}
      >
        {children}
      </Card>
    </motion.div>
  );
}